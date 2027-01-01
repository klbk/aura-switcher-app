// MARK: - Run as administrator
// Windows hides the keys of elevated windows from ordinary programs, so this mode runs AURA elevated:
// one UAC prompt copies the exe to Program Files and registers a logon task with the highest privileges;
// later starts go through that task without a prompt. The copy must live where only an administrator can
// write — a task pointing at a user-writable exe would hand admin rights to any program that replaces it.
// Not offered in the Store package (it would need the allowElevation capability and can't install a copy).
// Included by aura.cpp: it uses its settings, strings and instance mutex.

static const wchar_t* kTaskPrefix = L"AURA Switcher (";

static bool elevated() {
    HANDLE t; TOKEN_ELEVATION e = {}; DWORD n = 0;
    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &t)) return false;
    GetTokenInformation(t, TokenElevation, &e, sizeof(e), &n); CloseHandle(t);
    return e.TokenIsElevated != 0;
}
static wstring userSid() {
    HANDLE t; BYTE buf[256]; DWORD n = 0; wstring sid; LPWSTR s = nullptr;
    if (!OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &t)) return sid;
    if (GetTokenInformation(t, TokenUser, buf, sizeof(buf), &n) && ConvertSidToStringSidW(((TOKEN_USER*)buf)->User.Sid, &s)) { sid = s; LocalFree(s); }
    CloseHandle(t); return sid;
}
static wstring selfPath() { wchar_t p[MAX_PATH]; GetModuleFileNameW(nullptr, p, MAX_PATH); return p; }
static wstring adminDir() {
    PWSTR p = nullptr; wstring d;
    if (SUCCEEDED(SHGetKnownFolderPath(FOLDERID_ProgramFiles, 0, nullptr, &p))) d = wstring(p) + L"\\AURA Switcher";
    CoTaskMemFree(p); return d;
}
static wstring adminExe() { return adminDir() + L"\\AURA Switcher.exe"; }
static bool adminMode() { return elevated() && !_wcsicmp(selfPath().c_str(), adminExe().c_str()); }

// Task Scheduler over COM: the definition stays in memory, no temporary XML file anyone could swap.
struct Bstr { BSTR b; Bstr(const wstring& s) : b(SysAllocString(s.c_str())) {} ~Bstr() { SysFreeString(b); } operator BSTR() const { return b; } };
static VARIANT strVar(BSTR b) { VARIANT v; VariantInit(&v); if (b) { v.vt = VT_BSTR; v.bstrVal = b; } return v; }
static ITaskFolder* taskRoot() {
    ITaskService* s = nullptr; ITaskFolder* f = nullptr; VARIANT none; VariantInit(&none);
    if (FAILED(CoCreateInstance(__uuidof(TaskScheduler), nullptr, CLSCTX_INPROC_SERVER, __uuidof(ITaskService), (void**)&s))) return nullptr;
    if (SUCCEEDED(s->Connect(none, none, none, none))) s->GetFolder(Bstr(L"\\"), &f);
    s->Release(); return f;
}
static wstring taskName() { return kTaskPrefix + userSid() + L")"; }
static wstring xmlEsc(const wstring& s) {
    wstring r; for (wchar_t c : s) if (c == L'&') r += L"&amp;"; else if (c == L'<') r += L"&lt;"; else if (c == L'>') r += L"&gt;"; else r += c;
    return r;
}
// needs elevation; the user may read and start the task without it, but not change it
static bool registerTask(const wstring& exe, bool atLogin) {
    wstring sid = userSid();
    wstring xml = L"<Task version=\"1.2\" xmlns=\"http://schemas.microsoft.com/windows/2004/02/mit/task\">"
        L"<Triggers><LogonTrigger><Enabled>" + wstring(atLogin ? L"true" : L"false") + L"</Enabled><UserId>" + sid + L"</UserId></LogonTrigger></Triggers>"
        L"<Principals><Principal id=\"Author\"><UserId>" + sid + L"</UserId><LogonType>InteractiveToken</LogonType><RunLevel>HighestAvailable</RunLevel></Principal></Principals>"
        // the defaults would skip the start on battery, stop it after 3 days and lower its priority
        L"<Settings><MultipleInstancesPolicy>IgnoreNew</MultipleInstancesPolicy><DisallowStartIfOnBatteries>false</DisallowStartIfOnBatteries>"
        L"<StopIfGoingOnBatteries>false</StopIfGoingOnBatteries><ExecutionTimeLimit>PT0S</ExecutionTimeLimit><Priority>4</Priority></Settings>"
        L"<Actions Context=\"Author\"><Exec><Command>" + xmlEsc(exe) + L"</Command></Exec></Actions></Task>";
    ITaskFolder* f = taskRoot(); if (!f) return false;
    Bstr sddl(L"D:(A;;FA;;;BA)(A;;FA;;;SY)(A;;GRGX;;;" + sid + L")");
    VARIANT none; VariantInit(&none); IRegisteredTask* t = nullptr;
    bool ok = SUCCEEDED(f->RegisterTask(Bstr(taskName()), Bstr(xml), TASK_CREATE_OR_UPDATE, none, none, TASK_LOGON_INTERACTIVE_TOKEN, strVar(sddl), &t));
    if (t) t->Release(); f->Release(); return ok;
}
static bool runTask() {
    ITaskFolder* f = taskRoot(); if (!f) return false;
    IRegisteredTask* t = nullptr; IRunningTask* r = nullptr; VARIANT none; VariantInit(&none);
    bool ok = SUCCEEDED(f->GetTask(Bstr(taskName()), &t)) && SUCCEEDED(t->Run(none, &r));
    if (r) r->Release(); if (t) t->Release(); f->Release(); return ok;
}
// deletes this user's task; true when another user of the PC still has one (their copy must stay)
static bool deleteTask() {
    ITaskFolder* f = taskRoot(); if (!f) return true;
    f->DeleteTask(Bstr(taskName()), 0);
    bool others = false; IRegisteredTaskCollection* all = nullptr; LONG n = 0;
    if (SUCCEEDED(f->GetTasks(TASK_ENUM_HIDDEN, &all))) {
        all->get_Count(&n);
        for (LONG i = 1; i <= n && !others; i++) {
            VARIANT v; VariantInit(&v); v.vt = VT_I4; v.lVal = i; IRegisteredTask* t = nullptr; BSTR name = nullptr;
            if (SUCCEEDED(all->get_Item(v, &t))) { if (SUCCEEDED(t->get_Name(&name))) others = !wcsncmp(name, kTaskPrefix, wcslen(kTaskPrefix)); SysFreeString(name); t->Release(); }
        }
        all->Release();
    }
    f->Release(); return others;
}

// Starts a program with the desktop's ordinary rights: a browser or mail client opened from an elevated
// AURA must not run elevated.
static bool runUnelevated(wstring cmd) {
    DWORD pid = 0; GetWindowThreadProcessId(GetShellWindow(), &pid);
    HANDLE p = pid ? OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, FALSE, pid) : nullptr, t = nullptr, dup = nullptr;
    if (p && OpenProcessToken(p, TOKEN_DUPLICATE, &t)) DuplicateTokenEx(t, MAXIMUM_ALLOWED, nullptr, SecurityImpersonation, TokenPrimary, &dup);
    STARTUPINFOW si = {sizeof(si)}; PROCESS_INFORMATION pi = {};
    bool ok = dup && CreateProcessWithTokenW(dup, 0, nullptr, cmd.data(), 0, nullptr, nullptr, &si, &pi);
    if (ok) { CloseHandle(pi.hThread); CloseHandle(pi.hProcess); }
    if (dup) CloseHandle(dup); if (t) CloseHandle(t); if (p) CloseHandle(p);
    return ok;
}
static void copyText(const wstring& s) {
    if (!OpenClipboard(hwndMain)) return;
    EmptyClipboard();
    size_t n = (s.size() + 1) * sizeof(wchar_t);
    HGLOBAL g = GlobalAlloc(GMEM_MOVEABLE, n);
    if (g) { memcpy(GlobalLock(g), s.c_str(), n); GlobalUnlock(g); if (!SetClipboardData(CF_UNICODETEXT, g)) GlobalFree(g); }
    CloseClipboard();
}
// Windows couldn't open the link (no browser or mail program for it): show the address, so it can be copied
static void openLink(const wstring& url) {
    bool ok = elevated() ? runUnelevated(L"rundll32.exe url.dll,FileProtocolHandler " + url)
                         : (INT_PTR)ShellExecuteW(nullptr, L"open", url.c_str(), nullptr, nullptr, SW_SHOWNORMAL) > 32;
    if (ok) return;
    wstring a = url.rfind(L"mailto:", 0) == 0 ? url.substr(7, url.find(L'?') - 7) : url;   // the letter's address alone
    if (askButtons(wstring(L_(L"Couldn't open it. Here is the address:", L"Не вдалося відкрити. Ось адреса:")) + L"\n\n" + a,
                   {L_(L"Copy address", L"Скопіювати адресу"), L"OK"}) == 0) copyText(a);
}

// The elevated half of «turn on», a separate short-lived process: «--admin-on <user SID> <login 0|1>».
// The SID guards against another administrator's password typed into UAC: the task would be theirs.
static int adminSetup(const wchar_t* args) {
    wchar_t sid[200] = L""; int login = 0;
    if (swscanf(args, L"--admin-on %199ls %d", sid, &login) != 2 || !elevated() || userSid() != sid) return 1;
    wstring self = selfPath(), exe = adminExe();
    bool fresh = GetFileAttributesW(exe.c_str()) == INVALID_FILE_ATTRIBUTES;
    if (_wcsicmp(self.c_str(), exe.c_str())) {
        CreateDirectoryW(adminDir().c_str(), nullptr);
        if (!CopyFileW(self.c_str(), exe.c_str(), FALSE)) return 1;   // e.g. another user's copy is running
    }
    if (registerTask(exe, login != 0)) return 0;
    if (fresh) { DeleteFileW(exe.c_str()); RemoveDirectoryW(adminDir().c_str()); }   // no task: leave no copy behind
    return 1;
}
static std::string fileBytes(const wstring& path) {
    std::string d; HANDLE f = CreateFileW(path.c_str(), GENERIC_READ, FILE_SHARE_READ | FILE_SHARE_DELETE, nullptr, OPEN_EXISTING, 0, nullptr);
    if (f == INVALID_HANDLE_VALUE) return d;
    char buf[65536]; DWORD n; while (ReadFile(f, buf, sizeof(buf), &n, nullptr) && n) d.append(buf, n);
    CloseHandle(f); return d;
}
static wstring fileHash(const std::string& d) { std::string h = sha256hex(d); return wstring(h.begin(), h.end()); }
// «--admin-back <exe>», run with ordinary rights after turning the mode off: updates made while elevated went
// to the Program Files copy only, so put this newer exe back where the user's one was, then start that.
static int adminBack(wstring to) {
    if (to.size() > 1 && to.front() == L'"') to = to.substr(1, to.size() - 2);
    CopyFileW(selfPath().c_str(), to.c_str(), FALSE);   // a read-only place (Chocolatey's) updates itself
    STARTUPINFOW si = {sizeof(si)}; PROCESS_INFORMATION pi;
    if (!CreateProcessW(to.c_str(), nullptr, nullptr, nullptr, FALSE, 0, nullptr, nullptr, &si, &pi)) return 1;
    CloseHandle(pi.hThread); CloseHandle(pi.hProcess); return 0;
}
static void quitAndRelease() {
    if (instanceMutex) { CloseHandle(instanceMutex); instanceMutex = nullptr; }   // let the next copy start
    PostQuitMessage(0);
}
static void adminFailed() {
    askButtons(L_(L"Couldn't turn this on. Your Windows account needs administrator rights.",
                  L"Не вдалося увімкнути. Обліковому запису Windows потрібні права адміністратора."), {L"OK"});
}
static void adminOn() {
    bool login = loginEnabled();
    wstring self = selfPath(), args = L"--admin-on " + userSid() + (login ? L" 1" : L" 0");
    SHELLEXECUTEINFOW se = {sizeof(se)}; se.fMask = SEE_MASK_NOCLOSEPROCESS; se.hwnd = hwndMain;
    se.lpVerb = L"runas"; se.lpFile = self.c_str(); se.lpParameters = args.c_str(); se.nShow = SW_HIDE;
    if (!ShellExecuteExW(&se) || !se.hProcess) return;   // the UAC prompt was declined
    DWORD code = 1; WaitForSingleObject(se.hProcess, 30000); GetExitCodeProcess(se.hProcess, &code); CloseHandle(se.hProcess);
    if (code != 0) return adminFailed();
    regSet(L"adminFrom", self); regSet(L"adminFromHash", fileHash(fileBytes(self))); regSet(L"adminLogin", login ? L"1" : L"0"); regSet(L"adminVer", APP_VERSION);
    setLogin(false);   // the task starts it at login now
    if (instanceMutex) { CloseHandle(instanceMutex); instanceMutex = nullptr; }
    if (runTask()) return PostQuitMessage(0);
    instanceMutex = CreateMutexW(nullptr, TRUE, L"Local\\AURA-single-instance");
    adminFailed();
}
static void adminOff() {   // in the elevated copy, so no second prompt
    wstring from = regGet(L"adminFrom", L""), exe = adminExe();
    bool keep = deleteTask();
    regSet(L"adminVer", L"");
    if (from.empty() || !_wcsicmp(from.c_str(), exe.c_str()) || GetFileAttributesW(from.c_str()) == INVALID_FILE_ATTRIBUTES) { from = exe; keep = true; }   // the only copy left
    if (regGet(L"adminLogin", L"") == L"1") setLoginPath(from);
    std::string mine = fileBytes(exe), theirs = fileBytes(from);
    // only a file untouched since turning on: one the user replaced meanwhile stays as it is
    bool restore = _wcsicmp(from.c_str(), exe.c_str()) && theirs != mine && fileHash(theirs) == regGet(L"adminFromHash", L"");
    wstring helper = exe;
    if (!keep) {   // a running exe can be renamed; Windows deletes the renamed file at the next restart
        wstring gone = exe + L".off" + std::to_wstring(GetTickCount());
        if (MoveFileExW(exe.c_str(), gone.c_str(), 0)) { helper = gone; MoveFileExW(gone.c_str(), nullptr, MOVEFILE_DELAY_UNTIL_REBOOT); MoveFileExW(adminDir().c_str(), nullptr, MOVEFILE_DELAY_UNTIL_REBOOT); }
    }
    quitAndRelease();
    runUnelevated(restore ? L"\"" + helper + L"\" --admin-back \"" + from + L"\"" : L"\"" + from + L"\"");
}
static bool atLogin() { return adminMode() ? regGet(L"adminLogin", L"") == L"1" : loginEnabled(); }
static void toggleLogin() {
    if (!adminMode()) return setLogin(!loginEnabled());
    bool on = !atLogin();
    if (registerTask(adminExe(), on)) regSet(L"adminLogin", on ? L"1" : L"0");
}
// At start-up: true when the elevated copy takes over and this process should exit. A newer exe than the
// copy (downloaded by hand) keeps running itself, so that turning the item on again installs it.
static bool handOverToAdmin() {
    if (adminMode()) { regSet(L"adminVer", APP_VERSION); return false; }
    wstring v = regGet(L"adminVer", L"");
    if (v.empty() || newerVersion(std::string(std::begin(APP_VERSION), std::end(APP_VERSION) - 1), std::string(v.begin(), v.end())) && fileBytes(selfPath()) != fileBytes(adminExe())) return false;   // same bytes: Chocolatey updated both
    return runTask();
}

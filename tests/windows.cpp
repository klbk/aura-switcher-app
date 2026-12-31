// Windows auto-correction test: the same cases as tests/main.swift, on the real engine (windows/aura.cpp)
// with Windows keyboard layouts, spell checkers and the embedded language models — no app, no key events.
// Built and run by tests/run-windows.sh (on Windows, in CI):
//   aura-test.exe <repo>            — run, compare with tests/baseline-windows.txt
//   aura-test.exe <repo> --update   — accept the current results as the new baseline
#define AURA_TEST
#include "../windows/aura.cpp"
#include <algorithm>
#include <cstdio>
#include <fstream>
#include <sstream>

static std::string utf8(const wstring& w) {
    int n = WideCharToMultiByte(CP_UTF8, 0, w.c_str(), int(w.size()), nullptr, 0, nullptr, nullptr);
    std::string s(n, 0); WideCharToMultiByte(CP_UTF8, 0, w.c_str(), int(w.size()), &s[0], n, nullptr, nullptr); return s;
}
static wstring wide(const std::string& s) {
    int n = MultiByteToWideChar(CP_UTF8, 0, s.c_str(), int(s.size()), nullptr, 0);
    wstring w(n, 0); MultiByteToWideChar(CP_UTF8, 0, s.c_str(), int(s.size()), &w[0], n); return w;
}

static wstring root;
static std::map<wstring, Layout> cache;
// layouts the test loads stay in the user's session (and in AURA's double ⇧ cycle) — unload them on exit
static std::vector<HKL> loadedByTest;
static void unloadTestLayouts() { for (HKL h : loadedByTest) UnloadKeyboardLayout(h); }
static bool sessionHas(HKL h) {
    HKL list[64]; int n = GetKeyboardLayoutList(64, list);
    for (int i = 0; i < n; i++) if (list[i] == h) return true;
    return false;
}
static Layout& layout(const wchar_t* klid) {  // e.g. "00000422" = Ukrainian
    auto it = cache.find(klid); if (it != cache.end()) return it->second;
    HKL before[64]; int nb = GetKeyboardLayoutList(64, before);
    HKL h = LoadKeyboardLayoutW(klid, KLF_NOTELLSHELL);
    if (h && std::find(before, before + nb, h) == before + nb && sessionHas(h)) {
        if (loadedByTest.empty()) atexit(unloadTestLayouts);
        loadedByTest.push_back(h);
    }
    Layout L; if (!h || !buildLayout(h, L)) { printf("no layout %s\n", utf8(klid).c_str()); exit(2); }
    return cache[klid] = L;
}
static wstring lang(const Layout& l) { return l.locale.substr(0, 2); }

// keys that type `word` in layout `meant` (the layout the keys are pressed in doesn't matter: keys are scan codes)
static bool keysFor(const wstring& w, const Layout& meant, vector<Key>& out) {
    out.clear();
    for (wchar_t c : w) if (!meant.keysFor(c, out)) return false;
    return true;
}
// what auto-correction makes of `w` (meant in `meant`) typed while `typed` is active: fixed text, L"" = left alone, L"?" = can't type
static wstring run(const wstring& w, const Layout& meant, const Layout& typed) {
    vector<Key> k; if (!keysFor(w, meant, k) || !typed.maps(k)) return L"?";
    forcedLayout = typed.hkl;
    int j = autoFixTarget(k);
    return j < 0 ? L"" : layouts[j].text(k) + L"\x01";  // \x01: marks "changed", so a fix to the same text still differs from "left alone"
}

static vector<wstring> words(const Layout& l, size_t n) {
    wstring code = lang(l);
    std::ifstream f(utf8(root + L"\\lang\\" + code + L".txt"), std::ios::binary); std::string line;
    while (std::getline(f, line)) if (!line.empty() && line[0] != '#') break;
    vector<wstring> r; std::istringstream ss(line); std::string t;
    bool dict = dictionaryWorks(l.locale);
    while (r.size() < n && ss >> t) {
        wstring w = wide(t); bool letters = w.size() >= 2;
        for (wchar_t c : w) if (!IsCharAlphaW(c)) letters = false;
        // the lists come from film subtitles and have other languages' words: keep what the dictionary accepts
        if (letters && (!dict || isWord(w, l.locale))) r.push_back(w);
    }
    return r;
}

struct Result { std::string name; int ok, total; };
static vector<Result> results;
static vector<std::string> failures;
struct Case { wstring w; const Layout* meant; const Layout* typed; bool fix; };
static void check(const std::string& name, const vector<Case>& cases) {
    int ok = 0, total = 0;
    for (auto& c : cases) {
        wstring got = run(c.w, *c.meant, *c.typed);
        if (got == L"?") continue;
        vector<Key> k; keysFor(c.w, *c.meant, k);
        if (c.fix && c.typed->text(k) == c.w) continue;  // types the same in both layouts: nothing to fix
        total++;
        bool good = c.fix ? got == c.w + L"\x01" : got.empty();
        if (good) ok++;
        else if (failures.size() < 400) failures.push_back(name + ": " + utf8(c.w) + " -> " + (got.empty() ? "unchanged" : utf8(got.substr(0, got.size() - 1))));
    }
    results.push_back({name, ok, total});
}

// the "app" of the typing-during-replacement test (see wmain): a text field fed by our synthetic input
struct App {
    static void key(WORD vk, WORD scan, DWORD flags) {
        if (flags & KEYEVENTF_KEYUP) return;
        if (flags & KEYEVENTF_UNICODE) text += wchar_t(scan);
        else if (vk == VK_RIGHT) selected = 0;
        else if (vk == VK_LEFT) selected++;   // (only ⇧← is ever sent)
        else if (vk == VK_BACK) { if (!text.empty()) text.pop_back(); }
        else if (vk >= 'A' && vk <= 'Z') { text.resize(text.size() - std::min(selected, text.size())); selected = 0; text += wchar_t(vk - 'A' + 'a'); }
    }
    static bool hookPasses(WORD vk, bool up, ULONG_PTR extra) {
        KBDLLHOOKSTRUCT k{}; k.vkCode = vk; k.scanCode = MapVirtualKeyW(vk, MAPVK_VK_TO_VSC); k.dwExtraInfo = extra;
        return kbHook(HC_ACTION, up ? WM_KEYUP : WM_KEYDOWN, (LPARAM)&k) != 1;
    }
    static void userTypes(wchar_t c) {   // the user presses and releases a letter
        WORD vk = WORD(c - 'a' + 'A');
        for (bool up : {false, true}) if (hookPasses(vk, up, 0)) key(vk, 0, up ? KEYEVENTF_KEYUP : 0);
    }
    static void sink(const INPUT* in, UINT n) {
        for (UINT i = 0; i < n; i++) {
            const KEYBDINPUT& k = in[i].ki;
            if (k.dwExtraInfo == kReplay && !hookPasses(k.wVk, k.dwFlags & KEYEVENTF_KEYUP, kReplay)) continue;  // replayed keys go through the hook too
            key(k.wVk, k.wScan, k.dwFlags);
        }
        calls++;
        if (calls == 3) userTypes(L'n');    // during the Backspaces
        if (calls == 10) userTypes(L's');   // during the new text
    }
    static inline wstring text; static inline int calls = 0; static inline size_t selected = 0;   // characters selected at the end
};

// Tray icon: draws the tile at the sizes Windows asks for (16 px at 100% … 48 px at 300%), writes contact sheets
// (BMP, light and dark taskbar) for the eyes and checks how much of the tile the letters fill.
//   aura-test.exe <repo> --icons <dir>
static void writeBmp(const std::string& path, int w, int h, const std::vector<DWORD>& px) {
    std::ofstream f(path, std::ios::binary);
    unsigned hdr[13] = {54 + unsigned(w) * h * 4, 0, 54, 40, unsigned(w), unsigned(-h), 0x200001, 0, unsigned(w) * h * 4, 0, 0, 0, 0};
    f.write("BM", 2); f.write((const char*)hdr, 52);
    f.write((const char*)px.data(), px.size() * 4);
}
static int iconTest(const std::string& dir) {
    const int sizes[] = {16, 20, 24, 28, 32, 40, 48};   // 100, 125, 150, 175, 200, 250, 300 % of 16
    const wchar_t* codes[] = {L"UK", L"EN", L"RU", L"DE", L"PL", L"--"};
    const int nc = 6, ns = 7, cell = 112, scale[] = {6, 5, 4, 4, 3, 3, 2};
    int bad = 0;
    for (int mode = 0; mode < 3; mode++) {   // light taskbar, dark taskbar, high contrast (black)
        const bool dark = mode > 0, hc = mode == 2;
        const DWORD bg = dark ? (hc ? 0x000000 : 0x202020) : 0xf3f3f3;
        const int W = nc * cell, H = (ns + 1) * cell;
        std::vector<DWORD> sheet(size_t(W) * H, bg);
        for (int si = 0; si < ns; si++) for (int ci = 0; ci < nc; ci++) {
            int sz = sizes[si]; std::vector<DWORD> px; renderTrayIcon(codes[ci], true, false, sz, px, hc);
            for (int y = 0; y < sz; y++) for (int x = 0; x < sz; x++) {
                DWORD p = px[y * sz + x]; unsigned a = p >> 24;
                auto mix = [&](int sh) { return ((((p >> sh) & 255) * a + ((bg >> sh) & 255) * (255 - a)) / 255) << sh; };
                DWORD c = mix(16) | mix(8) | mix(0);
                for (int dy = 0; dy < scale[si]; dy++) for (int dx = 0; dx < scale[si]; dx++)  // enlarged, no smoothing
                    sheet[size_t(si * cell + 8 + y * scale[si] + dy) * W + ci * cell + 8 + x * scale[si] + dx] = c;
            }
        }
        // real size: each size in its own column group at the bottom (1:1)
        for (int ci = 0; ci < nc; ci++) {
            int ox = ci * cell + 4;
            for (int si = 0; si < ns; si++) {
                int sz = sizes[si]; std::vector<DWORD> px; renderTrayIcon(codes[ci], true, false, sz, px, hc);
                int oy = ns * cell + 8 + (si >= 3 ? 56 : 0);
                if (si == 3) ox = ci * cell + 4;
                for (int y = 0; y < sz; y++) for (int x = 0; x < sz; x++) {
                    DWORD p = px[y * sz + x]; unsigned a = p >> 24;
                    auto mix = [&](int sh) { return ((((p >> sh) & 255) * a + ((bg >> sh) & 255) * (255 - a)) / 255) << sh; };
                    sheet[size_t(oy + y) * W + ox + x] = mix(16) | mix(8) | mix(0);
                }
                ox += sz + 4;
            }
        }
        writeBmp(dir + (hc ? "/icons-contrast.bmp" : dark ? "/icons-dark.bmp" : "/icons-light.bmp"), W, H, sheet);
    }
    {   // the same tile in other fonts, one row each (24 px enlarged x5, then 16 px and 24 px at 1:1): which letters look least squeezed
        struct F { const wchar_t* name; int w; } fonts[] = {{L"Bahnschrift SemiBold Condensed", FW_NORMAL}, {L"Bahnschrift SemiBold SemiCondensed", FW_NORMAL},
            {L"Bahnschrift SemiBold", FW_NORMAL}, {L"Bahnschrift", FW_BOLD}, {L"Segoe UI", FW_BOLD}, {L"Segoe UI Semibold", FW_NORMAL}, {L"Segoe UI", FW_HEAVY}};
        const int nf = 7, ncs = 4, rowH = 24 * 5 + 16, W2 = ncs * (24 * 5 + 16) + 120;
        std::vector<DWORD> sheet(size_t(W2) * nf * rowH, 0x202020);
        for (int fi = 0; fi < nf; fi++) for (int ci = 0; ci < ncs; ci++) {
            trayFaceForce = fonts[fi].name; trayWeightForce = fonts[fi].w;
            for (int pass = 0; pass < 3; pass++) {
                int sz = pass == 0 ? 24 : pass == 1 ? 16 : 24, sc = pass == 0 ? 5 : 1;
                std::vector<DWORD> px; renderTrayIcon(codes[ci], true, false, sz, px, false);
                int ox = ci * (24 * 5 + 16) + 8, oy = fi * rowH + 8;
                if (pass == 1) { ox += 24 * 5 - 40; oy += 24 * 5 - sz; } if (pass == 2) { ox += 24 * 5 - 20; oy += 24 * 5 - sz; }
                for (int y = 0; y < sz; y++) for (int x = 0; x < sz; x++) {
                    DWORD p = px[y * sz + x]; unsigned a = p >> 24;
                    auto mix = [&](int sh) { return ((((p >> sh) & 255) * a + (0x20u) * (255 - a)) / 255) << sh; };
                    DWORD c = mix(16) | mix(8) | mix(0);
                    for (int dy = 0; dy < sc; dy++) for (int dx = 0; dx < sc; dx++) sheet[size_t(oy + y * sc + dy) * W2 + ox + x * sc + dx] = c;
                }
            }
            printf("face %d: %ls %d (%ls)\n", fi, fonts[fi].name, fonts[fi].w, trayFaceUsed.c_str());
        }
        trayFaceForce = nullptr;
        writeBmp(dir + "/icons-fonts.bmp", W2, nf * rowH, sheet);
    }
    // the user's own icons: found by language (ua.ico for Ukrainian too), letters otherwise
    {
        CreateDirectoryW(L"build\\own-icons", nullptr);
        CopyFileW(L"windows\\aura.ico", L"build\\own-icons\\en.ico", FALSE);
        CopyFileW(L"windows\\aura.ico", L"build\\own-icons\\ua.ico", FALSE);
        auto found = [](const wchar_t* locale) { HICON h = customTrayIcon(L"build\\own-icons", locale, 32); if (h) DestroyIcon(h); return h != nullptr; };
        bool ok = found(L"en-US") && found(L"uk-UA") && !found(L"pl-PL");
        printf("own tray icons: %s\n", ok ? "ok" : "FAILED");
        if (!ok) bad++;
    }
    // the update dot on a flag and on the AURA mark: red in the top-right corner, the opposite corner untouched
    {
        bool ok = true;
        for (int sz : {16, 20, 24, 32, 48}) for (bool flag : {true, false}) {
            auto load = [&] { return flag ? flagIcon(L"uk-UA", sz) : (HICON)LoadImageW(nullptr, L"windows\\aura.ico", IMAGE_ICON, sz, sz, LR_LOADFROMFILE); };
            auto pixels = [&](HICON h) {
                std::vector<DWORD> px(size_t(sz) * sz); ICONINFO ii = {};
                BITMAPINFO bi = {}; bi.bmiHeader = {sizeof(BITMAPINFOHEADER), sz, -sz, 1, 32, BI_RGB};
                if (h && GetIconInfo(h, &ii)) {
                    HDC dc = CreateCompatibleDC(nullptr); GetDIBits(dc, ii.hbmColor, 0, sz, px.data(), &bi, DIB_RGB_COLORS);
                    DeleteDC(dc); DeleteObject(ii.hbmColor); DeleteObject(ii.hbmMask);
                }
                if (h) DestroyIcon(h);
                return px;
            };
            auto before = pixels(load()), after = pixels(withDot(load(), sz));
            size_t centre = size_t(sz * 0.22) * sz + size_t(sz * 0.78);
            if (after[centre] != 0xffff3b30 || before[centre] == after[centre]) ok = false;
            for (int y = sz / 2; y < sz; y++) for (int x = 0; x < sz; x++) if (before[size_t(y) * sz + x] != after[size_t(y) * sz + x]) ok = false;
        }
        printf("update dot on flag and icon: %s\n", ok ? "ok" : "FAILED");
        if (!ok) bad++;
    }
    // built-in flags: every language but Tatar has one at the tray sizes
    {
        int missing = 0;
        for (const wchar_t* c : UI_LANGS) {
            HICON h = flagIcon(c, 16);
            if (h) DestroyIcon(h); else if (wcscmp(c, L"tt")) { printf("no flag: %ls\n", c); missing++; }
        }
        if (HICON h = flagIcon(L"ru-RU", 32)) DestroyIcon(h); else missing++;
        printf("tray flags: %s\n", missing ? "FAILED" : "ok");
        if (missing) bad++;
    }
    // letters against the tile: WCAG contrast of the two colours (on and off), at least 4.5
    auto lum = [](unsigned c) { double v[3]; for (int i = 0; i < 3; i++) { double q = ((c >> (16 - 8 * i)) & 255) / 255.0; v[i] = q <= 0.03928 ? q / 12.92 : pow((q + 0.055) / 1.055, 2.4); } return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    for (int on = 0; on < 2; on++) {
        std::vector<DWORD> px; renderTrayIcon(L"UK", on, false, 48, px, false);
        unsigned bgc = px[24 * 48] & 0xffffff  /* tile colour: left edge, middle */, fgc = on ? 0xffd500 : 0xffffff;
        double a = lum(bgc), b = lum(fgc), cr = (std::max(a, b) + 0.05) / (std::min(a, b) + 0.05);
        printf("icon contrast %s: %.1f:1\n", on ? "on" : "off", cr);
        if (cr < 4.5) { printf("  ^ LETTERS HARD TO READ\n"); bad++; }
    }
    // how much of the tile the yellow letters cover (bounding box), and how far from the centre
    for (int sz : sizes) for (int ci = 0; ci < nc; ci++) {
        std::vector<DWORD> px; renderTrayIcon(codes[ci], true, false, sz, px, false);
        int x0 = sz, y0 = sz, x1 = -1, y1 = -1;
        for (int y = 0; y < sz; y++) for (int x = 0; x < sz; x++) {
            DWORD p = px[y * sz + x]; if (((p >> 16) & 255) > 150 && ((p >> 8) & 255) > 130) { x0 = std::min(x0, x); y0 = std::min(y0, y); x1 = std::max(x1, x); y1 = std::max(y1, y); }
        }
        if (x1 < 0) { printf("icon %2d %ls: no letters\n", sz, codes[ci]); bad++; continue; }
        double w = double(x1 - x0 + 1) / sz, h = double(y1 - y0 + 1) / sz;
        double dx = (x0 + x1 + 1) / 2.0 - sz / 2.0, dy = (y0 + y1 + 1) / 2.0 - sz / 2.0;
        printf("icon %2d %ls (%ls): letters %3.0f%% wide, %3.0f%% tall, off centre %+.1f,%+.1f px\n", sz, codes[ci], trayFaceUsed.c_str(), w * 100, h * 100, dx, dy);
        // a code of letters must fill the tile (it was ~44% tall) and sit in the middle; the dashes of «--» are only a mark
        if (wstring(codes[ci]) != L"--" && (h < 0.60 || w > 0.93 || h > 0.90 || fabs(dx) > 1.0 || fabs(dy) > 1.0)) { printf("  ^ TOO SMALL, TOO BIG OR OFF CENTRE\n"); bad++; }
    }
    return bad ? 1 : 0;
}

// «Run as administrator»: the task definition must be accepted by Task Scheduler. CI runs elevated.
static int adminTest() {
    CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    if (!elevated()) { printf("admin task: skipped, not elevated\n"); return 0; }
    bool reg = registerTask(L"C:\\Windows\\System32\\whoami.exe", true), run = reg && runTask();
    bool others = deleteTask(), gone = !runTask();
    printf("admin task: registered %d, started %d, deleted %d\n", reg, run, !others && gone);
    return reg && run && !others && gone ? 0 : 1;
}

int wmain(int argc, wchar_t** argv) {
    if (argc < 2) { printf("usage: aura-test <repo> [--update] [-v]\n"); return 2; }
    root = argv[1];
    for (int i = 2; i + 1 < argc; i++) if (wstring(argv[i]) == L"--icons") return iconTest(utf8(argv[i + 1]));
    for (int i = 2; i < argc; i++) if (wstring(argv[i]) == L"--admin") return adminTest();
    bool update = false, verbose = false;  // -v: print every result line (by default only what got worse)
    for (int i = 2; i < argc; i++) { update |= wstring(argv[i]) == L"--update"; verbose |= wstring(argv[i]) == L"-v"; }
    CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    CoCreateInstance(__uuidof(SpellCheckerFactory), nullptr, CLSCTX_INPROC_SERVER, __uuidof(ISpellCheckerFactory), (void**)&factory);

    const wchar_t* US = L"00000409";
    struct Setup { const char* name; vector<const wchar_t*> ids; };
    vector<Setup> setups = {
        {"uk+en", {US, L"00000422"}}, {"uk+ru+en", {US, L"00000422", L"00000419"}}, {"ru+en", {US, L"00000419"}},
        {"de+en", {US, L"00000407"}}, {"el+en", {US, L"00000408"}}, {"bg+en", {US, L"00030402"}},
        {"he+en", {US, L"0000040D"}}, {"ar+en", {US, L"00000401"}},
    };
    const size_t N = 300;
    for (auto& s : setups) {
        layouts.clear(); for (auto id : s.ids) layouts.push_back(layout(id));
        reliable.clear();
        const Layout& en = layouts[0];
        vector<wstring> enWords = words(en, N);
        for (size_t i = 1; i < layouts.size(); i++) {
            const Layout& l = layouts[i]; std::string p = std::string(s.name) + " " + utf8(lang(l));
            vector<wstring> own = words(l, N);
            vector<Case> a, b, c;
            for (auto& w : own) { a.push_back({w, &l, &en, true}); b.push_back({w, &l, &l, false}); }
            for (auto& w : enWords) c.push_back({w, &en, &l, true});
            check(p + " typed in en: fixed", a);
            check(p + " typed right: kept", b);
            check(std::string(s.name) + " en typed in " + utf8(lang(l)) + ": fixed", c);
        }
        vector<Case> k; for (auto& w : enWords) k.push_back({w, &en, &en, false});
        check(std::string(s.name) + " en typed right: kept", k);
    }

    // hand-picked cases that must always work
    layouts = {layout(US), layout(L"00000422")}; reliable.clear();
    struct Must { int meant, typed; const wchar_t* w; bool fix; };
    vector<Must> must = {
        {1, 0, L"привіт", true}, {0, 1, L"hello", true},
        {0, 1, L"console.log(total);", true}, {0, 1, L"fetchUser(id);", true},
        {0, 0, L"test1", false}, {0, 0, L"h2o", false}, {0, 0, L"github", false},
    };
    // which spell checkers this Windows has (the rest goes through the language models)
    std::string dicts;
    for (auto id : {US, L"00000422", L"00000419", L"00000407", L"00000408", L"00030402", L"0000040D", L"00000401"}) {
        layouts.push_back(layout(id)); dicts += " " + utf8(lang(layout(id))) + (dictionaryWorks(layout(id).locale) ? "+" : "-");
    }
    layouts.resize(2); reliable.clear();
    printf("spell checkers (+ works, - model only):%s\n", dicts.c_str());
    // code typed in the wrong layout is recognized by its English parts: needs the English spell checker
    bool enDict = dictionaryWorks(layouts[0].locale);
    int mustFail = 0;
    {   // «My words» are stored lowercased: a capitalized Cyrillic word must still match (_wcsicmp knew only a–z)
        auto keep = S.words; S.words = { L"скілі" };
        if (!S.isUserWord(L"Скілі") || !S.isUserWord(L"СКІЛІ") || S.isUserWord(L"скіл")) { mustFail++; printf("MUST FAIL: user word not matched case-insensitively\n"); }
        S.words = keep;
    }
    // menu hint with the chosen key's symbol: ends, keeps the text, in every menu language (0.11 regression: an endless loop in the replacement); the ⇧ of the translation is gone
    for (auto& row : UI_STR) if (!wcscmp(row[0], L"Double ⇧ — convert word/selection")) for (int i = 0; i < UI_N; i++)
        for (const wchar_t* sym : {L"Shift", L"Ctrl", L"Alt"}) {
            wstring h = hotkeyHint(row[i], sym);
            if (h.empty() || h.find(sym) == wstring::npos || h.find(L"⇧") != wstring::npos) { mustFail++; printf("MUST FAIL: menu hint %ls with %ls\n", UI_LANGS[i], sym); }
        }
    // a password field is never touched (0.10.2 regression: double Shift converted a password): a Win32 EDIT with ES_PASSWORD and a plain one
    {
        HWND top = CreateWindowExW(0, L"STATIC", L"aura-test", WS_POPUP | WS_VISIBLE, 0, 0, 300, 100, nullptr, nullptr, nullptr, nullptr);
        HWND pw = CreateWindowExW(0, L"EDIT", L"", WS_CHILD | WS_VISIBLE | ES_PASSWORD, 0, 0, 200, 24, top, nullptr, nullptr, nullptr);
        HWND plain = CreateWindowExW(0, L"EDIT", L"", WS_CHILD | WS_VISIBLE, 0, 40, 200, 24, top, nullptr, nullptr, nullptr);
        SetForegroundWindow(top); SetFocus(pw);
        if (focusWindow() != pw) printf("skipped (this session can't focus a window): password field check\n");
        else {
            if (!focusIsPassword()) { mustFail++; printf("MUST FAIL: ES_PASSWORD field not seen as a password\n"); }
            SetFocus(plain);
            if (focusWindow() == plain && focusIsPassword()) { mustFail++; printf("MUST FAIL: a plain EDIT seen as a password\n"); }
        }
        DestroyWindow(top);
    }
    // clipboard put back after the copy: text, rich text (a private format) and an image survive byte for byte
    {
        WNDCLASSW wc{}; wc.lpfnWndProc = DefWindowProcW; wc.lpszClassName = L"AuraTestClip"; RegisterClassW(&wc);
        hwndMain = CreateWindowExW(0, L"AuraTestClip", L"", 0, 0, 0, 10, 10, nullptr, nullptr, nullptr, nullptr);
        UINT html = RegisterClipboardFormatW(L"HTML Format");
        auto put = [&](UINT f, const void* d, size_t n) { HGLOBAL g = GlobalAlloc(GMEM_MOVEABLE, n); memcpy(GlobalLock(g), d, n); GlobalUnlock(g); if (!SetClipboardData(f, g)) GlobalFree(g); };
        const wchar_t txt[] = L"hello \u043f\u0440\u0438\u0432\u0456\u0442"; const char rich[] = "Version:0.9\r\n<b>x</b>"; BYTE dib[40 + 16] = {40, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 1, 0, 32, 0};
        if (!OpenClipboard(hwndMain)) printf("skipped (no clipboard in this session)\n");
        else {
            EmptyClipboard(); put(CF_UNICODETEXT, txt, sizeof txt); put(html, rich, sizeof rich); put(CF_DIB, dib, sizeof dib); CloseClipboard();
            auto saved = saveClipboard();
            if (OpenClipboard(hwndMain)) { EmptyClipboard(); const wchar_t other[] = L"copied"; put(CF_UNICODETEXT, other, sizeof other); CloseClipboard(); }
            restoreClipboard(saved);
            auto back = saveClipboard();
            auto find = [&](vector<ClipFormat>& v, UINT f) -> const ClipFormat* { for (auto& c : v) if (c.fmt == f) return &c; return nullptr; };
            auto same = [&](UINT f, const void* d, size_t n) { auto* c = find(back, f); return c && c->data.size() >= n && !memcmp(c->data.data(), d, n); };
            if (!same(CF_UNICODETEXT, txt, sizeof txt) || !same(html, rich, sizeof rich) || !find(back, CF_DIB)) { mustFail++; printf("MUST FAIL: clipboard not put back (text/rich/image)\n"); }
        }
        // a long or many-line converted selection is pasted, not typed (Enter would send a chat message): the app reads our text
        // on Ctrl+V, line breaks are \r\n, and afterwards the user's clipboard is back
        if (needsPaste(L"привіт, як справи?") || !needsPaste(L"привіт\nяк") || !needsPaste(wstring(kTypeLimit + 1, L'а'))) { mustFail++; printf("MUST FAIL: needsPaste\n"); }
        if (!OpenClipboard(hwndMain)) printf("skipped (no clipboard in this session): paste\n");
        else {
            EmptyClipboard(); put(CF_UNICODETEXT, txt, sizeof txt); CloseClipboard();
            static wstring pasted; pasted.clear();
            testSink = [](const INPUT* in, UINT n) { for (UINT i = 0; i < n; i++) if (in[i].ki.wVk == 'V' && !(in[i].ki.dwFlags & KEYEVENTF_KEYUP)) clipboardText(pasted); };
            bool ok = pasteText(L"привіт\nдруже");
            testSink = nullptr;
            wstring after; clipboardText(after);
            if (!ok || pasted != L"привіт\r\nдруже" || after != txt) { mustFail++; printf("MUST FAIL: paste gave «%s», clipboard after it «%s»\n", utf8(pasted).c_str(), utf8(after).c_str()); }
        }
        DestroyWindow(hwndMain); hwndMain = nullptr;
    }
    // update manifest: the published one is signed by us, a changed byte or a short/empty signature is refused; versions compare by number
    {
        auto readAll = [&](const wchar_t* name) { std::ifstream f(std::filesystem::path(root) / L"site" / name, std::ios::binary); return std::string(std::istreambuf_iterator<char>(f), {}); };
        std::string j = readAll(L"update.json"), sig = readAll(L"update.sig");
        j.erase(std::remove(j.begin(), j.end(), '\r'), j.end());   // a Windows checkout may turn LF into CRLF; the file is signed with LF
        while (!sig.empty() && (sig.back() == '\n' || sig.back() == '\r' || sig.back() == ' ')) sig.pop_back();
        std::string bad = j; if (!bad.empty()) bad[bad.size() / 2] ^= 1;
        if (j.empty() || !manifestSigned(j, sig)) { mustFail++; printf("MUST FAIL: update.json is not accepted with update.sig\n"); }
        if (manifestSigned(bad, sig) || manifestSigned(j, sig.substr(0, 100)) || manifestSigned(j, "") || manifestSigned("{}", sig)) { mustFail++; printf("MUST FAIL: a changed manifest or a bad signature was accepted\n"); }
        if (sha256hex("abc") != "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad") { mustFail++; printf("MUST FAIL: sha256\n"); }
        if (!newerVersion("0.11.10", "0.11.9") || newerVersion("0.11.3", "0.11.3") || newerVersion("0.9.9", "0.11.0") || !newerVersion("1.0.0", "0.99.9")) { mustFail++; printf("MUST FAIL: version compare\n"); }
    }
    for (auto& m : must) {
        if (!enDict && wcspbrk(m.w, L".(")) { printf("skipped (no English spell checker): %s\n", utf8(m.w).c_str()); continue; }
        wstring got = run(m.w, layouts[m.meant], layouts[m.typed]);
        bool good = m.fix ? got == wstring(m.w) + L"\x01" : got.empty();
        if (!good) { mustFail++; printf("MUST FAIL: %s -> %s\n", utf8(m.w).c_str(), got.empty() ? "unchanged" : utf8(got).c_str()); }
    }
    // the list order mustn't decide: with RU, UK, EN (Windows after switching the UI to Ukrainian)
    // «ghbdsn» is the Ukrainian «привіт», not the Russian look-alike «привыт»
    layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    {
        wstring got = run(L"привіт", layouts[1], layouts[2]);
        if (got != L"привіт\x01") { mustFail++; printf("MUST FAIL (RU,UK,EN order): привіт -> %s\n", got.empty() ? "unchanged" : utf8(got).c_str()); }
    }
    // signs next to a word (same cases as tests/main.swift): «ghbdsn,» is fixed to «привіт,», the signs stay as typed
    {
        layouts = {layout(US), layout(L"00000422")}; reliable.clear();
        const Layout& en = layouts[0]; const Layout& uk = layouts[1];
        struct Edge { const wchar_t* meant; const Layout* m; const Layout* t; const wchar_t* want; };  // want: nullptr = left alone
        for (auto e : {Edge{L"привітб", &uk, &en, L"привіт,"}, Edge{L"привітю", &uk, &en, L"привіт."}, Edge{L"Єпривіт", &uk, &en, L"\"привіт"},
                       Edge{L"Єпривітб", &uk, &en, L"\"привіт,"}, Edge{L"hello,", &en, &en, nullptr}, Edge{L"привіт,", &uk, &uk, nullptr},
                       // a sign that is a sign in both layouts goes with the word: «/compact» typed in Ukrainian is «.сщьзфсе»
                       Edge{L"/compact", &en, &uk, L"/compact"}, Edge{L"/help", &en, &uk, L"/help"}}) {
            vector<Key> k; if (!keysFor(e.meant, *e.m, k) || !e.t->maps(k)) { mustFail++; printf("MUST FAIL: no keys for %s\n", utf8(e.meant).c_str()); continue; }
            forcedLayout = e.t->hkl;
            int lead, tail; int j = autoFixEdges(k, lead, tail);
            wstring got = j < 0 ? L"" : textKeepingEdges(k, *e.t, layouts[j], lead, tail);
            if (got != (e.want ? e.want : L"")) { mustFail++; printf("MUST FAIL: signs %s -> %s\n", utf8(e.meant).c_str(), got.empty() ? "unchanged" : utf8(got).c_str()); }
        }
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }
    // selection target (same cases as tests/main.swift): the layout where the keys give real words, not the next one in the cycle
    {
        const wchar_t* RU = L"00000419"; const wchar_t* UK = L"00000422";
        struct Sel { vector<const wchar_t*> order; const wchar_t* text; const wchar_t* src; const wchar_t* want; };
        for (auto c : {Sel{{US, UK, RU}, L"ghbdsn", L"en", L"uk"}, Sel{{RU, UK, US}, L"ghbdsn", L"en", L"uk"}, Sel{{US, UK, RU}, L"ghbdsn xfc", L"en", L"uk"},
                       Sel{{RU, UK, US}, L"cj,frf, ghbdsn", L"en", L"uk"}, Sel{{US, UK, RU}, L"ghbdtn", L"en", L"ru"}, Sel{{US, UK, RU}, L"привіт", L"uk", L"ru"}, Sel{{US, UK, RU}, L"qqwwzz", L"en", L"uk"}}) {
            layouts.clear(); for (auto id : c.order) layouts.push_back(layout(id)); reliable.clear();
            int si = -1; for (size_t i = 0; i < layouts.size(); i++) if (lang(layouts[i]) == c.src) si = int(i);
            if (si < 0) continue;
            int l, t; int d = selectionTarget(c.text, si, l, t);
            if (lang(layouts[d]) != c.want) { mustFail++; printf("MUST FAIL: selection %s -> %s, expected %s\n", utf8(c.text).c_str(), utf8(lang(layouts[d])).c_str(), utf8(c.want).c_str()); }
        }
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }
    // a selection converted word by word: the signs at the edges of each word stay as typed (same cases as tests/main.swift)
    {
        layouts = {layout(US), layout(L"00000422"), layout(L"00000419")}; reliable.clear(); forcedLayout = layouts[0].hkl;
        struct T { const wchar_t* text; const wchar_t* want; };
        for (auto c : {T{L"ghbdsn,", L"привіт,"}, T{L";ghbdsn", L";привіт"}, T{L"\"ghbdsn\"", L"\"привіт\""}, T{L"ghbdsn, rjvg", L"привіт, комп"},
                       T{L"cj,frf, ghbdsn", L"собака, привіт"}, T{L"cj,frf", L"собака"}, T{L"[eksufy", L"хуліган"}}) {
            wstring got = selectionText(c.text, 0, 1);
            if (got != c.want) { mustFail++; printf("MUST FAIL: selection text %s -> %s, expected %s\n", utf8(c.text).c_str(), utf8(got).c_str(), utf8(c.want).c_str()); }
        }
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }
    // a selection typed in several layouts: every word on its own (same cases as tests/main.swift); one layout, or no word
    // changed — not mixed
    {
        layouts = {layout(US), layout(L"00000422"), layout(L"00000419")}; reliable.clear(); forcedLayout = layouts[0].hkl;
        struct M { const wchar_t* text; const wchar_t* want; const wchar_t* lang; };
        for (auto c : {M{L"ghbdsn рщц фку нщг", L"привіт how are you", L"en"}, M{L"Ghbdtn, Ощрт!", L"Привет, John!", L"en"},
                       M{L"Pfdnhf ьууештп d jabct", L"Завтра meeting в офисе", L"ru"}, M{L"ghbdsn xfc", nullptr, L""}, M{L"Hello мир", nullptr, L""}, M{L"Ьууештп цшер", nullptr, L""}}) {
            wstring out; int d = -1; bool m = mixedSelection(c.text, out, d);
            if (m != (c.want != nullptr) || (m && (out != c.want || lang(layouts[d]) != c.lang))) {
                mustFail++; printf("MUST FAIL: mixed selection %s -> %s\n", utf8(c.text).c_str(), m ? utf8(out + L" " + lang(layouts[d])).c_str() : "none");
            }
        }
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }
    // a Ukrainian name typed in the Russian layout, with no Ukrainian dictionary (Windows has none):
    // needs the Russian spell checker to say «вынницею» isn't Russian. Russian words stay.
    if (dictionaryWorks(layouts[0].locale)) {
        wstring got = run(L"вінницею", layouts[1], layouts[0]);
        if (got != L"вінницею\x01") { mustFail++; printf("MUST FAIL (RU,UK,EN): вінницею in RU -> %s\n", got.empty() ? "unchanged" : utf8(got).c_str()); }
        for (auto w : {L"привет", L"выписка", L"вынести"}) {
            wstring k = run(w, layouts[0], layouts[0]);
            if (!k.empty()) { mustFail++; printf("MUST FAIL (RU,UK,EN): %s in RU -> %s\n", utf8(w).c_str(), utf8(k).c_str()); }
        }
    } else printf("skipped (no Russian spell checker): вінницею in RU\n");
    // same keys give a frequent Russian word and a rare Ukrainian one («было» / «біло»): the frequent one wins
    for (auto w : {L"было", L"была", L"были"}) {
        wstring got = run(w, layouts[0], layouts[2]);
        if (got != wstring(w) + L"\x01") { mustFail++; printf("MUST FAIL (RU,UK,EN): %s typed in EN -> %s\n", utf8(w).c_str(), got.empty() ? "unchanged" : utf8(got).c_str()); }
    }

    // a comma stuck to the word doesn't break the layout check: «itqlthfv?» is «шейдерам,» (Russian layout, typed in EN)
    {
        wstring got = run(L"шейдерам,", layouts[0], layouts[2]);
        if (got != L"шейдерам,\x01") { mustFail++; printf("MUST FAIL (RU,UK,EN): шейдерам, typed in EN -> %s\n", got.empty() ? "unchanged" : utf8(got).c_str()); }
    }
    // «ns» is «ты» (ru) and «ті» (uk): with equal evidence the language of the last non-Latin word wins
    for (int want : {0, 1}) {
        recentLang = layouts[want].locale; recentAt = GetTickCount64();
        wstring got = run(want == 0 ? L"ты" : L"ті", layouts[want], layouts[2]);
        if (got != (want == 0 ? L"ты\x01" : L"ті\x01")) { mustFail++; printf("MUST FAIL (RU,UK,EN): ns after %s word -> %s\n", want ? "uk" : "ru", got.empty() ? "unchanged" : utf8(got).c_str()); }
    }
    // Ukrainian spelling options (apostrophe, ґ): dictionary only, never letter rules. Needs the Ukrainian dictionary
    if (dictionaryWorks(L"uk-UA")) {
        struct UkCase { const wchar_t* typed; bool ap, ge; const wchar_t* want; };   // want: nullptr = left alone
        const UkCase cs[] = {
            {L"мясо", true, false, L"м\u02bcясо"}, {L"память", true, false, L"пам\u02bcять"}, {L"компютер", true, false, L"комп\u02bcютер"},
            {L"Мясо", true, false, L"М\u02bcясо"}, {L"мясо", false, false, nullptr}, {L"мясо", false, true, nullptr},
            {L"рюкзак", true, false, nullptr}, {L"бюро", true, false, nullptr}, {L"пюре", true, false, nullptr}, {L"різдвяний", true, false, nullptr},
            {L"м'ясо", true, false, L"м\u02bcясо"}, {L"м\u2019ясо", true, false, L"м\u02bcясо"}, {L"м\u02bcясо", true, false, nullptr},
            {L"грунт", false, true, L"ґрунт"}, {L"грунт", true, false, nullptr}, {L"гуля", false, true, nullptr}, {L"привіт", true, true, nullptr}};
        for (auto& c : cs) {
            wstring got = ukSpelling(c.typed, c.ap, c.ge, L"uk-UA");
            if (got != (c.want ? c.want : L"")) { mustFail++; printf("MUST FAIL: uk spelling %s (apostrophe %d, g %d) -> %s\n", utf8(c.typed).c_str(), c.ap, c.ge, got.empty() ? "unchanged" : utf8(got).c_str()); }
        }
    } else printf("skipped (no Ukrainian dictionary): uk spelling options\n");
    recentLang.clear(); recentAt = 0;

    // Typing during a replacement (Win11 Notepad, ~60 ms per key: «ghbdtn ns » → «тпривет і»): the user's keys must not land
    // between our Backspaces and the new letters. The "app" here is a text field that takes our synthetic input from the
    // sink; a user's key reaches it only if the hook lets it through (returns 0), exactly as in Windows. Nothing is
    // lost or reordered: the whole replacement first, then the keys pressed meanwhile, in the order pressed.
    {
        HKL savedForced = forcedLayout;
        layouts = {layout(US), layout(L"00000422")}; reliable.clear(); forcedLayout = layouts[1].hkl;
        resetState(); holdingKeys = false; held.clear(); App::text = L"ghbdtn "; App::calls = 0; testSink = App::sink;
        replaceIn(7, L"привет ", layouts[1]);   // 7 Backspaces, then 7 characters: «ghbdtn » → «привет »
        releaseKeys();                           // what wndProc does at the end of the message
        testSink = nullptr;
        if (App::text != L"привет ns") { mustFail++; printf("MUST FAIL: typing during a replacement: «ghbdtn » + n, s -> «%s», expected «привет ns»\n", utf8(App::text).c_str()); }
        if (word.size() != 2) { mustFail++; printf("MUST FAIL: the keys held back didn't reach the hook again (word has %d keys, expected 2)\n", int(word.size())); }
        if (holdingKeys.load() || !held.empty()) { mustFail++; printf("MUST FAIL: the hold is not released after the replacement\n"); }
        if (!App::hookPasses('X', false, 0) || !App::hookPasses('X', true, 0)) { mustFail++; printf("MUST FAIL: a key typed after the replacement is still held back\n"); }
        resetState(); forcedLayout = savedForced;
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }

    // double ⇧ right after a fix that added a letter («vzcj » → «мʼясо »): all of it is erased, nothing of it stays before the word
    {
        HKL savedForced = forcedLayout;
        layouts = {layout(US), layout(L"00000422")}; reliable.clear(); forcedLayout = layouts[1].hkl;
        vector<Key> k; keysFor(L"мясо", layouts[1], k);
        for (bool added : {true, false}) {
            resetState(); holdingKeys = false; held.clear(); seq++;   // a new word: not «pressed again»
            App::text = added ? L"a м\u02bcясо " : L"a мясо "; App::calls = 100;   // 100: no user keys in between
            onScreenSeq = added ? seq.load() : ~0u; onScreenLen = 5;
            testSink = App::sink;
            Snapshot s{k, 1, seq.load(), {}}; onDoubleShift(&s); releaseKeys();
            testSink = nullptr;
            if (App::text != L"a vzcj ") { mustFail++; printf("MUST FAIL: double shift after %s -> «%s», expected «a vzcj »\n", added ? "an added apostrophe" : "a plain word", utf8(App::text).c_str()); }
        }
        resetState(); forcedLayout = savedForced;
        layouts = {layout(L"00000419"), layout(L"00000422"), layout(US)}; reliable.clear();
    }

    // the converted selection is not left selected: any key or click forgets where it is, the correction key doesn't
    for (WORD vk : {WORD('N'), WORD(VK_SPACE), WORD(VK_BACK), WORD(VK_LEFT), WORD(VK_LSHIFT), WORD(VK_LCONTROL)}) {
        resetState(); held.clear(); holdingKeys = false; selInPlace = (HWND)1;
        App::hookPasses(vk, false, 0); App::hookPasses(vk, true, 0);
        bool keeps = vk == VK_LSHIFT || vk == VK_LCONTROL;
        if ((selInPlace.load() != nullptr) != keeps) { mustFail++; printf("MUST FAIL: converted selection %s after key %d\n", keeps ? "forgotten" : "kept", int(vk)); }
        resetState(); selInPlace = nullptr;
    }
    // a key typed during the conversion is held and sent on afterwards: it forgets it too
    resetState(); held.clear(); holdKeys(); App::text = L"aaa"; App::calls = 100; App::selected = 0; testSink = App::sink;
    App::userTypes(L'n'); selInPlace = (HWND)1; releaseKeys(); testSink = nullptr;
    if (App::text != L"aaan" || selInPlace.load()) { mustFail++; printf("MUST FAIL: typed during a selection conversion\n"); }
    // selecting it again: every character, one by one and in portions
    for (size_t len : {size_t(12), size_t(300)}) {
        App::selected = 0; testSink = App::sink; reselect(wstring(len, L'a')); testSink = nullptr;
        if (App::selected != len) { mustFail++; printf("MUST FAIL: reselected %d of %d\n", int(App::selected), int(len)); }
    }
    resetState(); App::selected = 0;
    // a word typed with Caps Lock on stays in capitals
    for (bool on : {true, false}) {
        capsOn = on;
        KBDLLHOOKSTRUCT h{}; h.vkCode = 'G'; h.scanCode = 0x22;
        if (readKey(&h).caps != on) { mustFail++; printf("MUST FAIL: Caps Lock is not noticed\n"); }
        vector<Key> k; keysFor(L"привіт", layouts[1], k); for (auto& x : k) x.caps = on;
        forcedLayout = layouts[2].hkl; int lead, tail, j = autoFixEdges(k, lead, tail);
        if (j < 0 || layouts[j].text(k) != (on ? L"ПРИВІТ" : L"привіт")) { mustFail++; printf("MUST FAIL: привіт with Caps Lock %d\n", on); }
        capsOn = false;
    }
    // Caps Lock on: real keys, with Shift the other way round for letters and as usual for digits and signs
    for (auto& l : layouts) for (auto& kv : l.toChar) {
        SHORT v = capsKey(kv.second, l.hkl); if (v == -1) continue;
        BYTE state[256] = {}; state[VK_CAPITAL] = 1; if (HIBYTE(v)) state[VK_SHIFT] = 0x80;
        wchar_t b[4] = {}; ToUnicodeEx(LOBYTE(v), MapVirtualKeyExW(LOBYTE(v), MAPVK_VK_TO_VSC, l.hkl), state, b, 4, 4, l.hkl);
        if (b[0] != kv.second) { mustFail++; printf("MUST FAIL: Caps Lock key for %s\n", utf8(wstring(1, kv.second)).c_str()); }
    }
    for (auto& l : layouts) for (wchar_t c : wstring(PRIMARYLANGID(LOWORD((UINT_PTR)l.hkl)) == LANG_ENGLISH ? L"aZ1!" : L"аЯ1!")) {
        SHORT v = capsKey(c, l.hkl), plain = VkKeyScanExW(c, l.hkl);
        if (v == -1 || (IsCharAlphaW(c) ? HIBYTE(v) == HIBYTE(plain) : v != plain)) { mustFail++; printf("MUST FAIL: Caps Lock, %s\n", utf8(wstring(1, c)).c_str()); }
    }
    if (!isCodeEditor(L"Code.exe") || isCodeEditor(L"chrome.exe")) { mustFail++; printf("MUST FAIL: isCodeEditor\n"); }

    // the first word after a manual layout change stays as typed, only with the option on (off by default). Tests the
    // decision kbHook makes at the word's space (the hook itself needs the live keyboard: not run here)
    {
        S.skipFirst = false; noteManualSwitch();
        if (takeSkipNextWord()) { mustFail++; printf("MUST FAIL: skip with the option off\n"); }
        S.skipFirst = true; noteManualSwitch();
        if (!takeSkipNextWord()) { mustFail++; printf("MUST FAIL: first word after a manual switch not skipped\n"); }
        if (takeSkipNextWord()) { mustFail++; printf("MUST FAIL: the skip is used up by one word only\n"); }
        S.skipFirst = false;
    }

    std::string out;
    for (auto& r : results) {
        char line[256]; snprintf(line, sizeof line, "%s\t%.1f%%\t%d/%d\n", r.name.c_str(), 100.0 * r.ok / (r.total ? r.total : 1), r.ok, r.total);
        out += line;
    }
    if (verbose) fputs(out.c_str(), stdout);
    { std::ofstream f(utf8(root + L"\\tests\\failures.txt"), std::ios::binary); for (auto& l : failures) f << l << "\n"; }
    // results depend on which spell checkers Windows has: one baseline with all of them installed, one for
    // machines without (the CI runner has only some)
    bool allDicts = dicts.find('-') == std::string::npos;
    std::string baseFile = utf8(root + (allDicts ? L"\\tests\\baseline-windows-dicts.txt" : L"\\tests\\baseline-windows.txt"));
    if (update) { std::ofstream(baseFile, std::ios::binary) << out; printf("baseline updated\n"); return mustFail ? 1 : 0; }
    int worse = 0;
    std::ifstream bf(baseFile, std::ios::binary); std::string l;
    std::map<std::string, double> old;
    while (std::getline(bf, l)) { size_t t = l.find('\t'); if (t != std::string::npos) old[l.substr(0, t)] = atof(l.c_str() + t + 1); }
    for (auto& r : results) {
        double now = 100.0 * r.ok / (r.total ? r.total : 1);
        auto it = old.find(r.name);
        if (it != old.end() && now < it->second - 1.0) { worse++; printf("WORSE: %s %.1f%% (was %.1f%%)\n", r.name.c_str(), now, it->second); }
    }
    printf(mustFail == 0 && worse == 0 ? "OK\n" : "FAILED: %d must-pass, %d worse than baseline (details: tests/failures.txt)\n", mustFail, worse);
    return mustFail == 0 && worse == 0 ? 0 : 1;
}

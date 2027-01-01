#define AURA_TEST
#include "../windows/aura.cpp"
#include <cstdio>
static int step = 0;
static void shot(const char* name) {
    int w = GetSystemMetrics(SM_CXSCREEN), h = GetSystemMetrics(SM_CYSCREEN);
    HDC s = GetDC(nullptr), d = CreateCompatibleDC(s);
    BITMAPINFO bi = {{sizeof(BITMAPINFOHEADER), w, h, 1, 24, BI_RGB}}; void* px = nullptr;
    HBITMAP b = CreateDIBSection(s, &bi, DIB_RGB_COLORS, &px, nullptr, 0);
    SelectObject(d, b); BitBlt(d, 0, 0, w, h, s, 0, 0, SRCCOPY); GdiFlush();
    DWORD n = ((w * 3 + 3) & ~3) * h; BITMAPFILEHEADER f = {0x4d42, DWORD(54 + n), 0, 0, 54};
    FILE* o = fopen(name, "wb"); fwrite(&f, sizeof(f), 1, o); fwrite(&bi.bmiHeader, 40, 1, o); fwrite(px, 1, n, o); fclose(o);
    DeleteObject(b); DeleteDC(d); ReleaseDC(nullptr, s);
}
static DWORD WINAPI presser(LPVOID p) {   // press button id p of the dialog, after a picture
    HWND w = nullptr; for (int i = 0; i < 100 && !(w = FindWindowW(L"#32770", L"AURA Switcher")); i++) Sleep(100);
    if (!w) { printf("step %d: NO DIALOG\n", step); return 1; }
    Sleep(1500); char n[32]; snprintf(n, 32, "shot%d.bmp", step); shot(n);
    printf("step %d: dialog shown\n", step); PostMessageW(w, TDM_CLICK_BUTTON, (WPARAM)p, 0); return 0;
}
static void press(int id) { step++; CloseHandle(CreateThread(nullptr, 0, presser, (LPVOID)(INT_PTR)id, 0, nullptr)); }
static void clip() {
    if (!OpenClipboard(nullptr)) return;
    HANDLE h = GetClipboardData(CF_UNICODETEXT); wchar_t* t = h ? (wchar_t*)GlobalLock(h) : nullptr;
    printf("clipboard: %ls\n", t ? t : L"(empty)"); if (t) GlobalUnlock(h); EmptyClipboard(); CloseClipboard();
}
int wmain() {
    setvbuf(stdout, nullptr, _IONBF, 0); CoInitializeEx(nullptr, COINIT_APARTMENTTHREADED);
    printf("elevated: %d, shell window: %d\n", elevated(), GetShellWindow() != nullptr);
    press(101); updateFailed(); Sleep(500); clip();
    press(100); openLink(L"mailto:auraswitcher@gmail.com?body=" + wstring(40000, L'a')); Sleep(500); clip();
    press(101); updateFailed(); Sleep(500); clip();
    press(100); updateFailed();   // OK: opens the site
    Sleep(8000); shot("shot9.bmp");
    HWND f = GetForegroundWindow(); wchar_t t[256] = L""; GetWindowTextW(f, t, 256); printf("after OK, foreground: %ls\n", t);
    system("tasklist | findstr /i \"msedge chrome firefox iexplore rundll32 AURA\"");
    return 0;
}

import Cocoa
import Carbon
// typer v2: the person presses the keys of the language they mean (letters AND punctuation); the active layout decides
// what appears. Changing language they switch by hand with probability 1-pForget. Typos fixed with Backspace.
// args: article tokens.tsv baseDelayMs pForget seed
let engine = Engine()
func src(_ id: String) -> TISInputSource { (TISCreateInputSourceList([kTISPropertyInputSourceID: id] as CFDictionary, true)!.takeRetainedValue() as! [TISInputSource])[0] }
let ids = ["en": "com.apple.keylayout.ABC", "uk": "com.apple.keylayout.Ukrainian-PC", "ru": "com.apple.keylayout.RussianWin"]
var L: [String: Layout] = [:]; for (l, id) in ids { L[l] = Layout(lang: l, source: src(id))! }
func testWindowFront() -> Bool {  // the front window must be the test's `cat` window (not this Claude session's Terminal)
    let ws = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
    // by window number (run.sh passes the test window's id in AURA_TEST_WIN): titles need Screen Recording, numbers don't.
    // Invisible and tiny windows (Terminal's helper) are skipped
    guard let id = Int(ProcessInfo.processInfo.environment["AURA_TEST_WIN"] ?? ""),
          let w = ws.first(where: { ($0[kCGWindowLayer as String] as? Int) == 0 && ($0[kCGWindowAlpha as String] as? Double ?? 0) > 0
                                    && (($0[kCGWindowBounds as String] as? [String: Any])?["Height"] as? Double ?? 0) > 50 }) else { return false }
    return w[kCGWindowNumber as String] as? Int == id
}
func spin(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func curLang() -> String {
    spin(0.004)
    let id = Unmanaged<CFString>.fromOpaque(TISGetInputSourceProperty(TISCopyCurrentKeyboardInputSource().takeRetainedValue(), kTISPropertyInputSourceID)).takeUnretainedValue() as String
    activeNow = ids.first { $0.value == id }?.key ?? "en"; return activeNow
}
let a = CommandLine.arguments
let base = Double(a[3])!, pForget = Double(a[4])!
var seed = UInt64(a[5])!
func rnd() -> Double { seed = seed &* 6364136223846793005 &+ 1442695040888963407; return Double(seed >> 11) / Double(1 << 53) }
let freeCode: CGKeyCode = [52, 93, 94].map { CGKeyCode($0) }.first { !engine.allCodes.contains(UInt16($0)) } ?? 52
func locked() -> Bool { (CGSessionCopyCurrentDictionary() as? [String: Any])?["CGSSessionScreenIsLocked"] as? Bool == true }
var activeNow = "en"
func press(_ code: CGKeyCode, shift: Bool = false, uni: String? = nil) {
    _ = curLang()
    if locked() { print("screen locked — stop"); exit(2) }
    guard testWindowFront() else { print("focus lost — stop"); exit(3) }
    for d in [true, false] {
        let e = CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: d)!
        e.flags = shift ? .maskShift : []
        // the character the active layout gives for this key, as a real keyboard event carries it
        // (left to itself, an event made by this process carries the letter of a stale layout)
        let ch = uni ?? (CommandLine.arguments.count > 6 ? L[activeNow]?.toChar[Key(code: UInt16(code), shift: shift, ch: nil)].map(String.init) : nil)
        if var u = ch.map({ Array($0.utf16) }) { e.keyboardSetUnicodeString(stringLength: u.count, unicodeString: &u) }
        e.post(tap: .cghidEventTap); usleep(10000)
    }
    usleep(UInt32((base * 0.6 + rnd() * base) * 1000))
}
func select(_ l: String) { TISSelectInputSource(src(ids[l]!)); spin(0.25) }
func wordLang(_ w: String, _ tag: String) -> String {
    if w.unicodeScalars.contains(where: { (0x400...0x4FF).contains($0.value) }) {
        if w.lowercased().contains(where: { "іїєґ".contains($0) }) { return "uk" }
        if w.lowercased().contains(where: { "ыэёъ".contains($0) }) { return "ru" }
        return tag == "en" ? "uk" : tag
    }
    return "en"
}
func typeChar(_ c: Character, meant: String) {
    if c == " " { press(49); return }
    if let ks = L[meant]!.keys(for: c) { for k in ks { press(k.code, shift: k.shift) }; return }
    // not on the meant layout: the person switches to English for it (if it's there), else pastes it
    if let ks = L["en"]!.keys(for: c) { if curLang() != "en" { select("en") }; for k in ks { press(k.code, shift: k.shift) }; return }
    press(freeCode, uni: String(c))
}
let lines = try! String(contentsOfFile: a[1], encoding: .utf8).split(separator: "\n")
var log = ""
for (ln, line) in lines.enumerated() {
    let tag = String(line.prefix(2)), text = Array(line.dropFirst(3))
    var i = 0, meant = tag
    while i < text.count {
        if text[i].isLetter {
            var j = i
            while j < text.count && (text[j].isLetter || (("'ʼ".contains(text[j])) && j > i && j + 1 < text.count && text[j + 1].isLetter)) { j += 1 }
            let w = String(text[i..<j]); meant = wordLang(w, tag)
            var active = curLang()
            if active != meant && rnd() >= pForget { select(meant); active = meant }
            // typo: an extra key in the middle, noticed and erased
            let typoAt = w.count >= 4 && rnd() < 0.05 ? Int(rnd() * Double(w.count - 1)) + 1 : -1
            for (k, ch) in w.enumerated() {
                if k == typoAt { press(L[meant]!.keys(for: w[w.index(w.startIndex, offsetBy: k - 1)])!.first!.code); press(51) }
                typeChar(ch, meant: meant)
            }
            log += "\(ln)\t\(w)\t\(meant)\t\(active)\n"
            i = j
        } else { typeChar(text[i], meant: meant); i += 1 }
    }
    press(36); spin(0.3)
}
for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 2, keyDown: d)!; e.flags = .maskControl; e.post(tap: .cghidEventTap) }
try! log.write(toFile: a[2], atomically: true, encoding: .utf8)

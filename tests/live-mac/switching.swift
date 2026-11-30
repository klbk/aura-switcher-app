import Cocoa
import Carbon
// Three languages, language changes every 1, 3 or 5 words. Plain key events, no Shift in words.
// mode "none": only AURA switches. mode "mixed": before each run the person picks a way:
//   none — rely on AURA; sys — system switch (Ctrl+Space / Ctrl+Option+Space, like the 🌐 key) until the right layout;
//   dsBefore — double ⇧ until the right layout, before typing; dsAfter — type the first word in the wrong layout, fix it with double ⇧
// args: repoRoot outWords.tsv seed nWords delayMs mode
let engine = Engine()
langDir = URL(fileURLWithPath: CommandLine.arguments[1]).appendingPathComponent("lang")
func src(_ id: String) -> TISInputSource { (TISCreateInputSourceList([kTISPropertyInputSourceID: id] as CFDictionary, true)!.takeRetainedValue() as! [TISInputSource])[0] }
let ids = ["en": "com.apple.keylayout.ABC", "uk": "com.apple.keylayout.Ukrainian-PC", "ru": "com.apple.keylayout.RussianWin"]
var L: [String: Layout] = [:]; for (l, id) in ids { L[l] = Layout(lang: l, source: src(id))! }
var seed = UInt64(CommandLine.arguments[3])!
func testWindowFront() -> Bool {  // the front window must be the test's `cat` window (not this Claude session's Terminal)
    let ws = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
    // by window number (run.sh passes the test window's id in AURA_TEST_WIN): titles need Screen Recording, numbers don't.
    // Invisible and tiny windows (Terminal's helper) are skipped
    guard let id = Int(ProcessInfo.processInfo.environment["AURA_TEST_WIN"] ?? ""),
          let w = ws.first(where: { ($0[kCGWindowLayer as String] as? Int) == 0 && ($0[kCGWindowAlpha as String] as? Double ?? 0) > 0
                                    && (($0[kCGWindowBounds as String] as? [String: Any])?["Height"] as? Double ?? 0) > 50 }) else { return false }
    return w[kCGWindowNumber as String] as? Int == id
}
func rnd() -> Double { seed = seed &* 6364136223846793005 &+ 1442695040888963407; return Double(seed >> 11) / Double(1 << 53) }
func spin(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func cur() -> String { spin(0.01); let id = Unmanaged<CFString>.fromOpaque(TISGetInputSourceProperty(TISCopyCurrentKeyboardInputSource().takeRetainedValue(), kTISPropertyInputSourceID)).takeUnretainedValue() as String; return ids.first { $0.value == id }?.key ?? "?" }
var pool: [String: [String]] = [:]
for l in ["uk", "ru", "en"] {
    let line = try! String(contentsOf: langDir!.appendingPathComponent(l + ".txt"), encoding: .utf8).split(separator: "\n").first { !$0.hasPrefix("#") }!
    pool[l] = line.split(separator: " ").prefix(1500).map(String.init).filter { w in
        w.count >= 2 && w.allSatisfy(\.isLetter) && w == w.lowercased() && w.allSatisfy { L[l]!.keys(for: $0)?.allSatisfy { !$0.shift } == true } && engine.isWord(w, l)
    }
}
let n = Int(CommandLine.arguments[4])!, delay = Double(CommandLine.arguments[5])!, mode = CommandLine.arguments[6]
func locked() -> Bool { (CGSessionCopyCurrentDictionary() as? [String: Any])?["CGSSessionScreenIsLocked"] as? Bool == true }
func guardFocus() { if locked() { print("screen locked — stop"); exit(2) }; if !testWindowFront() { print("focus lost — stop"); exit(3) } }
func press(_ code: CGKeyCode, flags: CGEventFlags = []) {
    guardFocus()
    for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: d)!; e.flags = flags; e.post(tap: .cghidEventTap); usleep(10000) }
    usleep(UInt32((delay * 0.6 + rnd() * delay) * 1000))
}
func shift() { guardFocus(); for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 56, keyDown: d)!; e.type = .flagsChanged; e.flags = d ? .maskShift : []; e.post(tap: .cghidEventTap); usleep(40000) } }
func doubleShift() { shift(); usleep(80000); shift(); spin(0.45) }
func sysSwitch(_ target: String) {
    for _ in 0..<4 where cur() != target { press(49, flags: [.maskControl, .maskAlternate]); spin(0.35)
        if cur() != target { press(49, flags: .maskControl); spin(0.35) } }
}
TISSelectInputSource(src(ids["en"]!)); spin(0.8)
var out = "", lang = "uk", count = 0
while count < n {
    let others = ["uk", "ru", "en"].filter { $0 != lang }; lang = others[Int(rnd() * 2)]
    let run = [1, 3, 5][Int(rnd() * 3)]
    let way = mode == "none" ? "none" : ["none", "sys", "dsBefore", "dsAfter"][Int(rnd() * 4)]
    if way == "sys" { sysSwitch(lang) }
    if way == "dsBefore" { for _ in 0..<4 where cur() != lang { doubleShift() } }
    for k in 0..<run where count < n {
        let p = pool[lang]!, w = p[Int(rnd() * Double(p.count))]
        for c in w { press(L[lang]!.keys(for: c)![0].code) }
        if way == "dsAfter" && k == 0 { for _ in 0..<4 where cur() != lang { doubleShift() } }
        press(49)
        count += 1
        if count % 12 == 0 { spin(0.3); press(36) }
        out += "\(w)\t\(lang)\t\(k == 0 ? way : "-")\n"
    }
}
press(36)
for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 2, keyDown: d)!; e.flags = .maskControl; e.post(tap: .cghidEventTap) }
try! out.write(toFile: CommandLine.arguments[2], atomically: true, encoding: .utf8)

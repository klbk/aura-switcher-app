import Cocoa
import Carbon
// Edge test. Each item = one line in `cat`; expected text is computed from the layouts, AURA must leave it exactly so.
//  gib  — a made-up «word» (3–8 random letters of the active layout, sometimes a capital) + space
//  back — a real word typed in the wrong layout + space (AURA fixes it), Backspace, more random letters, space:
//         expected = fixed word + the letters as typed (the word is the user's after Backspace)
//  mix  — 2–4 letters, Ctrl+Space (system switch) in the middle, 2–4 letters, space: kept as typed
//  arrow— not used: `cat` echoes arrows as «[D[C» (check arrows in a real text view)
//  own  — Return, Backspace on the empty line (the next word is «the user's own»), a real word in the wrong layout,
//         double ⇧, space: expected = the word (double ⇧ converts the user's own word too — fixed 07.11.2026)
// args: repoRoot out.tsv seed n delayMs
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
func pick<T>(_ a: [T]) -> T { a[Int(rnd() * Double(a.count))] }
func spin(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func cur() -> String { spin(0.01); let id = Unmanaged<CFString>.fromOpaque(TISGetInputSourceProperty(TISCopyCurrentKeyboardInputSource().takeRetainedValue(), kTISPropertyInputSourceID)).takeUnretainedValue() as String; return ids.first { $0.value == id }?.key ?? "?" }
let delay = Double(CommandLine.arguments[5])!
func guardF() { if (CGSessionCopyCurrentDictionary() as? [String: Any])?["CGSSessionScreenIsLocked"] as? Bool == true { print("locked — stop"); exit(2) }
    if !testWindowFront() { print("focus lost — stop"); exit(3) } }
func press(_ code: UInt16, shift: Bool = false, flags: CGEventFlags = []) {
    guardF()
    for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: CGKeyCode(code), keyDown: d)!; e.flags = shift ? flags.union(.maskShift) : flags; e.post(tap: .cghidEventTap); usleep(10000) }
    usleep(UInt32((delay * 0.6 + rnd() * delay) * 1000))
}
func shiftTap() { guardF(); for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 56, keyDown: d)!; e.type = .flagsChanged; e.flags = d ? .maskShift : []; e.post(tap: .cghidEventTap); usleep(40000) } }
func doubleShift() { shiftTap(); usleep(80000); shiftTap(); spin(0.45) }
/// a word of `meant` that looks different when typed in the active layout (уk «твоя» typed in ru is still «твоя»)
func wrongWord(_ meant: String) -> String {
    let a = L[cur()]!, m = L[meant]!
    while true { let w = pick(pool[meant]!); if String(w.compactMap { a.toChar[m.keys(for: $0)![0]] }) != w { return w } }
}
// letter keys only (codes that give a letter in all three layouts)
let letterCodes = L["en"]!.toChar.keys.filter { k in !k.shift && ["en", "uk", "ru"].allSatisfy { L[$0]!.toChar[k]?.isLetter == true } }.map(\.code).sorted()
func typeRandom(_ n: Int) -> String {  // returns what the active layout prints
    let lay = L[cur()]!; var s = ""
    for i in 0..<n { let c = pick(letterCodes), sh = i == 0 && rnd() < 0.2 || rnd() < 0.1
        s.append(lay.toChar[Key(code: c, shift: sh)]!); press(c, shift: sh) }
    return s
}
var pool: [String: [String]] = [:]
for l in ["uk", "ru", "en"] {
    let line = try! String(contentsOf: langDir!.appendingPathComponent(l + ".txt"), encoding: .utf8).split(separator: "\n").first { !$0.hasPrefix("#") }!
    pool[l] = line.split(separator: " ").prefix(800).map(String.init).filter { w in w.count >= 4 && w.allSatisfy(\.isLetter) && w == w.lowercased() && w.allSatisfy { L[l]!.keys(for: $0)?.allSatisfy { !$0.shift } == true } && engine.isWord(w, l) }
}
let n = Int(CommandLine.arguments[4])!
var out = ""
TISSelectInputSource(src(ids["en"]!)); spin(0.8)
for i in 0..<n {
    let kind = i < n / 4 ? "gib" : pick(["back", "mix", "own"])
    if rnd() < 0.5 { TISSelectInputSource(src(ids[pick(["en", "uk", "ru"])]!)); spin(0.3) }  // the person switches sometimes
    var expect = ""
    switch kind {
    case "gib": expect = typeRandom(3 + Int(rnd() * 6))
    case "back":
        let meant = pick(["uk", "ru", "en"].filter { $0 != cur() }), w = wrongWord(meant)
        for c in w { press(L[meant]!.keys(for: c)![0].code) }
        press(49); spin(0.6); press(51); spin(0.2)
        expect = w + typeRandom(2 + Int(rnd() * 3))
    case "own":
        let meant = pick(["uk", "ru", "en"].filter { $0 != cur() }), w = wrongWord(meant)
        press(36); spin(0.2); press(51); spin(0.2)
        for c in w { press(L[meant]!.keys(for: c)![0].code) }
        doubleShift(); expect = w
    case "mix":
        expect = typeRandom(2 + Int(rnd() * 3))
        press(49, flags: .maskControl); spin(0.4)
        expect += typeRandom(2 + Int(rnd() * 3))
    default:
        expect = typeRandom(3 + Int(rnd() * 3)); press(123); press(124); expect += typeRandom(2)
    }
    press(49)
    if i % 10 == 9 { spin(0.3); press(36) }
    out += "\(kind)\t\(expect)\n"
}
press(36)
for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 2, keyDown: d)!; e.flags = .maskControl; e.post(tap: .cghidEventTap) }
try! out.write(toFile: CommandLine.arguments[2], atomically: true, encoding: .utf8)

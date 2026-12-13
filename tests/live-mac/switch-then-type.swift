import Cocoa
import Carbon
// Issue 15: switch the layout with TISSelectInputSource, then type a Ukrainian phrase by key codes right away.
// Each line: delay after the switch; the phrase is typed with a trailing space, then Return after a pause.
// args: repoRoot outTokens.tsv [en] — «en»: stay in ABC and type the same keys one word at a time («vzcj », issue 15)
let engine = Engine()
langDir = URL(fileURLWithPath: CommandLine.arguments[1]).appendingPathComponent("lang")
func src(_ id: String) -> TISInputSource { (TISCreateInputSourceList([kTISPropertyInputSourceID: id] as CFDictionary, true)!.takeRetainedValue() as! [TISInputSource])[0] }
let abc = src("com.apple.keylayout.ABC"), ukSrc = src("com.apple.keylayout.Ukrainian-PC")
let uk = Layout(lang: "uk", source: ukSrc)!
func testWindowFront() -> Bool {
    let ws = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
    guard let id = Int(ProcessInfo.processInfo.environment["AURA_TEST_WIN"] ?? ""),
          let w = ws.first(where: { ($0[kCGWindowLayer as String] as? Int) == 0 && ($0[kCGWindowAlpha as String] as? Double ?? 0) > 0
                                    && (($0[kCGWindowBounds as String] as? [String: Any])?["Height"] as? Double ?? 0) > 50 }) else { return false }
    return w[kCGWindowNumber as String] as? Int == id
}
func spin(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func guardFocus() { if !testWindowFront() { print("test window lost focus — stop"); exit(2) } }
func key(_ code: CGKeyCode) { guardFocus(); for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: d)!; e.post(tap: .cghidEventTap); usleep(10000) }; spin(0.06) }
let enMode = CommandLine.arguments.count > 3 && CommandLine.arguments[3] == "en"
var out = ""
for (i, delay) in [0.0, 0.0, 0.05, 0.05, 0.3, 0.3, 1.0, 1.0].enumerated() {
    let phrase = enMode ? ["мясо ", "грунт ", "память ", "мясо "][i % 4] : "мясо грунт память "
    TISSelectInputSource(abc); spin(1.5)
    if !enMode { TISSelectInputSource(ukSrc) }; spin(delay)
    for c in phrase { if c == " " { key(49) } else { for k in uk.keys(for: c)! { key(k.code) } } }
    spin(1.5); key(36); spin(0.5)
    out += "\(delay)\n"
}
try! out.write(toFile: CommandLine.arguments[2], atomically: true, encoding: .utf8)

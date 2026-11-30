import Cocoa
import Carbon
// Focus-change test: the first words typed right after switching to a new tab / new window / another tab / another window.
// Targets are Terminal tabs running `cat > out<k>.txt`. Per visit: 2 words typed in a wrong layout; word 1 fixed either by AURA
// (space) or by double ⇧; word 2 by AURA. Expected text = the word in its own layout.
// args: repoRoot R(dir for out files) seed nVisits delayMs
let engine = Engine()
langDir = URL(fileURLWithPath: CommandLine.arguments[1]).appendingPathComponent("lang")
let R = CommandLine.arguments[2]
func src(_ id: String) -> TISInputSource { (TISCreateInputSourceList([kTISPropertyInputSourceID: id] as CFDictionary, true)!.takeRetainedValue() as! [TISInputSource])[0] }
let ids = ["en": "com.apple.keylayout.ABC", "uk": "com.apple.keylayout.Ukrainian-PC", "ru": "com.apple.keylayout.RussianWin"]
var L: [String: Layout] = [:]; for (l, id) in ids { L[l] = Layout(lang: l, source: src(id))! }
var seed = UInt64(CommandLine.arguments[3])!
let nVisits = Int(CommandLine.arguments[4])!, delay = Double(CommandLine.arguments[5])!
func rnd() -> Double { seed = seed &* 6364136223846793005 &+ 1442695040888963407; return Double(seed >> 11) / Double(1 << 53) }
func pick<T>(_ a: [T]) -> T { a[Int(rnd() * Double(a.count))] }
func spin(_ s: Double) { RunLoop.main.run(until: Date().addingTimeInterval(s)) }
func cur() -> String { spin(0.01); let id = Unmanaged<CFString>.fromOpaque(TISGetInputSourceProperty(TISCopyCurrentKeyboardInputSource().takeRetainedValue(), kTISPropertyInputSourceID)).takeUnretainedValue() as String; return ids.first { $0.value == id }?.key ?? "?" }
func osa(_ s: String) -> String {
    let p = Process(); p.executableURL = URL(fileURLWithPath: "/usr/bin/osascript"); p.arguments = ["-e", s]
    let o = Pipe(); p.standardOutput = o; p.standardError = FileHandle.nullDevice; try? p.run(); p.waitUntilExit()
    return String(data: o.fileHandleForReading.readDataToEndOfFile(), encoding: .utf8)?.trimmingCharacters(in: .whitespacesAndNewlines) ?? ""
}
struct Target { let win: Int; let tab: Int; let file: String }
var targets: [Target] = [], winIds: [Int] = [], at = -1
func frontOK() -> Bool {  // the front window is one of the test windows (tab switches keep the window id)
    let ws = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []
    guard let w = ws.first(where: { ($0[kCGWindowLayer as String] as? Int) == 0 && ($0[kCGWindowAlpha as String] as? Double ?? 0) > 0
                                    && (($0[kCGWindowBounds as String] as? [String: Any])?["Height"] as? Double ?? 0) > 50 }) else { return false }
    return winIds.contains(w[kCGWindowNumber as String] as? Int ?? -1)
}
func frontInfo() -> String { let ws = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] ?? []; return ws.filter { ($0[kCGWindowLayer as String] as? Int) == 0 }.prefix(4).map { "\($0[kCGWindowOwnerName as String] ?? "?")#\($0[kCGWindowNumber as String] ?? 0) L\($0[kCGWindowLayer as String] ?? 0) h\((($0[kCGWindowBounds as String] as? [String: Any])?["Height"] as? Double) ?? 0)" }.joined(separator: " | ") }
func guardF() { if (CGSessionCopyCurrentDictionary() as? [String: Any])?["CGSSessionScreenIsLocked"] as? Bool == true { print("locked — stop"); exit(2) }
    if !frontOK() { print("focus lost — stop, wins \(winIds), at \(at), targets \(targets.count), front: \(frontInfo())"); exit(3) } }
func press(_ code: UInt16, flags: CGEventFlags = []) {
    guardF()
    for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: CGKeyCode(code), keyDown: d)!; e.flags = flags; e.post(tap: .cghidEventTap); usleep(10000) }
    usleep(UInt32((delay * 0.6 + rnd() * delay) * 1000))
}
func shiftTap() { guardF(); for d in [true, false] { let e = CGEvent(keyboardEventSource: nil, virtualKey: 56, keyDown: d)!; e.type = .flagsChanged; e.flags = d ? .maskShift : []; e.post(tap: .cghidEventTap); usleep(40000) } }
func doubleShift() { shiftTap(); usleep(80000); shiftTap(); spin(0.45) }
func wrongWord(_ meant: String) -> String {
    let a = L[cur()]!, m = L[meant]!
    while true { let w = pick(pool[meant]!); if String(w.compactMap { a.toChar[m.keys(for: $0)![0]] }) != w { return w } }
}
var pool: [String: [String]] = [:]
for l in ["uk", "ru", "en"] {
    let line = try! String(contentsOf: langDir!.appendingPathComponent(l + ".txt"), encoding: .utf8).split(separator: "\n").first { !$0.hasPrefix("#") }!
    pool[l] = line.split(separator: " ").prefix(800).map(String.init).filter { w in w.count >= 4 && w.allSatisfy(\.isLetter) && w == w.lowercased() && w.allSatisfy { L[l]!.keys(for: $0)?.allSatisfy { !$0.shift } == true } && engine.isWord(w, l) }
}
func newTarget(newWindow: Bool) {
    let f = "\(R)/out\(targets.count).txt", cmd = "clear; cat > \(f); exit"
    if newWindow {
        let id = Int(osa("tell application \"Terminal\"\n set t to do script \"\(cmd)\"\n repeat with w in windows\n if selected tab of w is t then\n set index of w to 1\n activate\n return id of w\n end if\n end repeat\n end tell")) ?? -1
        guard id > 0 else { print("no new window"); exit(4) }
        winIds.append(id); targets.append(Target(win: id, tab: 1, file: f))
    } else {
        let w = targets[at].win
        _ = osa("tell application \"Terminal\" to set index of window id \(w) to 1\ntell application \"Terminal\" to activate"); spin(0.5)
        press(17, flags: .maskCommand); spin(1.0)  // Cmd+T: a real new tab, like the person would do
        // Cmd+T gives a tab, or a window when Terminal is set to open tabs in windows (then the id changes)
        let r = osa("tell application \"Terminal\"\n set fw to front window\n do script \"\(cmd)\" in selected tab of fw\n return (id of fw as text) & \" \" & (count of tabs of fw as text)\n end tell").split(separator: " ").compactMap { Int($0) }
        guard r.count == 2 else { print("no new tab"); exit(4) }
        if !winIds.contains(r[0]) { winIds.append(r[0]) }
        targets.append(Target(win: r[0], tab: r[1], file: f))
    }
    at = targets.count - 1; spin(1.3)  // the shell starts `cat`
}
func switchTo(_ i: Int) {
    let t = targets[i]
    _ = osa("tell application \"Terminal\"\n set selected tab of window id \(t.win) to tab \(t.tab) of window id \(t.win)\n set index of window id \(t.win) to 1\n activate\n end tell")
    at = i
}
TISSelectInputSource(src(ids["en"]!)); spin(0.8)
var out = ""
for v in 0..<nVisits {
    var kind: String
    if targets.count < 2 { kind = "newwin" } else if targets.count < 3 { kind = "newtab" }
    else { kind = pick(["newwin", "newtab", "tab", "win", "tab", "win"]) }
    if targets.count >= 6, kind.hasPrefix("new") { kind = "win" }
    switch kind {
    case "newwin": newTarget(newWindow: true)
    case "newtab": newTarget(newWindow: false)
    default:
        var j = Int(rnd() * Double(targets.count)); if j == at { j = (j + 1) % targets.count }
        kind = targets[j].win == targets[at].win ? "tab" : "win"; switchTo(j)
    }
    spin(0.25 + rnd() * 0.35)  // a person looks at the screen, then starts typing
    if cur() != "en" || rnd() < 0.4 { TISSelectInputSource(src(ids[pick(["en", "uk", "ru"])]!)); spin(0.3) }
    for k in 0..<2 {
        let meant = pick(["uk", "ru", "en"].filter { $0 != cur() }), w = wrongWord(meant)
        for c in w { press(L[meant]!.keys(for: c)![0].code) }
        var way = "auto"
        if k == 0 && rnd() < 0.5 { way = "ds"; doubleShift() }
        press(49); spin(0.6); press(36); spin(0.15)
        out += "\(w)\t\(kind)\t\(k)\t\(way)\t\(targets[at].file)\n"
    }
}
try! out.write(toFile: "\(R)/tokens.tsv", atomically: true, encoding: .utf8)
try! winIds.map(String.init).joined(separator: "\n").write(toFile: "\(R)/wins.txt", atomically: true, encoding: .utf8)

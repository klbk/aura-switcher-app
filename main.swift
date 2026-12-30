import Cocoa
import Carbon
import ServiceManagement
import ApplicationServices
import IOKit

// single instance: a second copy would double every correction. Two copies started at the same moment
// (login item + manual launch) see each other — the earliest launched (then the lowest pid) stays.
let me = NSRunningApplication.current
func launchedBefore(_ a: NSRunningApplication, _ b: NSRunningApplication) -> Bool {
    let da = a.launchDate ?? .distantFuture, db = b.launchDate ?? .distantFuture
    return da != db ? da < db : a.processIdentifier < b.processIdentifier
}
if NSRunningApplication.runningApplications(withBundleIdentifier: Bundle.main.bundleIdentifier ?? "")
    .contains(where: { $0 != me && launchedBefore($0, me) }) { exit(0) }

let engine = Engine()

// MARK: - App / menu

final class AppDelegate: NSObject, NSApplicationDelegate, NSMenuDelegate {
    var item: NSStatusItem!
    let menu = NSMenu()
    var s: Settings { engine.settings }

    func applicationDidFinishLaunching(_ n: Notification) {
        item = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        menu.delegate = self
        item.menu = menu
        updateTitle()

        if UserDefaults.standard.object(forKey: "loginSet") == nil {
            try? SMAppService.mainApp.register()
            UserDefaults.standard.set(true, forKey: "loginSet")
            UserDefaults.standard.set(true, forKey: "welcome")  // shown once, when AURA first gets access
        }
        engine.onSuggestWord = { [weak self] w in self?.suggestWord(w) }

        DistributedNotificationCenter.default().addObserver(forName: NSNotification.Name(kTISNotifySelectedKeyboardInputSourceChanged as String),
                                                            object: nil, queue: .main) { _ in
            let now = currentLang()
            if now != engine.ownLang {  // the user switched: key events carry the right letters again
                engine.ownLang = nil
                engine.noteManualSwitch()
                // …in the middle of a word: they're mixing layouts on purpose («RghРак») — it's their word
                // (macOS sometimes repeats or delays the notice: only a real change from the word's layout counts)
                if !engine.word.isEmpty, now != engine.wordStartLang { engine.reset(); engine.handsOff = true }
            }
            auraLog.notice("layout now: \(now ?? "?", privacy: .public) in \(engine.frontBundle, privacy: .public)")
            self.updateTitle()
        }
        DistributedNotificationCenter.default().addObserver(forName: NSNotification.Name(kTISNotifyEnabledKeyboardInputSourcesChanged as String),
                                                            object: nil, queue: .main) { _ in engine.layouts = loadLayouts(); engine.codes = engine.allCodes; engine.lastSelOut = nil; engine.warmUpDictionaries() }
        NSWorkspace.shared.notificationCenter.addObserver(forName: NSWorkspace.didActivateApplicationNotification,
                                                          object: nil, queue: .main) { note in
            guard let app = note.userInfo?[NSWorkspace.applicationUserInfoKey] as? NSRunningApplication,
                  let id = app.bundleIdentifier, id != Bundle.main.bundleIdentifier else { return }
            engine.frontBundle = id
            engine.frontIsGame = isGame(app)
            engine.recent = Array(([id] + engine.recent.filter { $0 != id }).prefix(6))
            engine.reset()
            if engine.settings.enabled, let lang = engine.settings.bindings[id], let l = engine.layout(lang) { engine.select(l) }
        }

        let opts = [kAXTrustedCheckOptionPrompt.takeUnretainedValue(): true] as CFDictionary
        AXIsProcessTrustedWithOptions(opts)
        engine.onTapLost = { [weak self] in self?.showWarning(); DispatchQueue.main.asyncAfter(deadline: .now() + 1) { self?.startTap() } }
        startTap()
        // the selection-changed notification is sometimes missed — re-check the indicator twice a second
        Timer.scheduledTimer(withTimeInterval: 0.25, repeats: true) { _ in
            if engine.tap != nil, !AXIsProcessTrusted() { engine.dropTap(); return }
            self.updateTitle()
        }
        if !Updater.newer(s.updateFound, than: Updater.current) { s.updateFound = "" }   // updated since
        Timer.scheduledTimer(withTimeInterval: 2, repeats: true) { _ in self.checkSecureInput() }
        Timer.scheduledTimer(withTimeInterval: 600, repeats: true) { _ in Updater.checkWeekly() }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1) { engine.warmUpDictionaries() }
    }

    var retrying = false
    func startTap() {
        guard engine.tap == nil else { return }
        NSLog("AURA trusted=\(AXIsProcessTrusted()) listen=\(CGPreflightListenEventAccess()) layouts=\(engine.layouts.map(\.lang)) spell=\(NSSpellChecker.shared.availableLanguages) cur=\(currentLang() ?? "nil")")
        // listen-only taps are created even without access but then receive nothing
        if AXIsProcessTrusted(), engine.start() { retrying = false; NSLog("AURA tap ok"); updateTitle(); welcome(); return }
        showWarning()
        if retrying { return }
        retrying = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 2) { self.retrying = false; self.startTap() }
    }

    /// first launch: where the icon is and what the double tap does
    func welcome() {
        guard UserDefaults.standard.bool(forKey: "welcome") else { return }
        UserDefaults.standard.removeObject(forKey: "welcome")
        RunLoop.main.perform {   // not a main-queue block: the alert's loop would hold the queue, and auto-correction with it
            let a = NSAlert()
            a.messageText = "AURA Switcher"
            a.informativeText = L("firstRunMac") + "\n\n" + L("hint")
            NSApp.activate(ignoringOtherApps: true)
            a.runModal()
        }
    }

    /// a small button under the menu-bar item: never correct this word again. Goes away by itself. A panel that cannot
    /// become key: an NSPopover took the keyboard, and the word being taken back never reached the text
    var suggestion: NSPanel?
    func suggestWord(_ w: String) {
        guard let anchor = item.button?.window else { return }
        let b = NSButton(title: L("neverFix").replacingOccurrences(of: "{w}", with: w), target: self, action: #selector(neverFix(_:)))
        b.identifier = NSUserInterfaceItemIdentifier(w)
        b.sizeToFit()
        let size = NSSize(width: b.frame.width + 24, height: b.frame.height + 20)
        var x = anchor.frame.midX - size.width / 2
        if let area = anchor.screen?.visibleFrame { x = min(max(x, area.minX + 4), area.maxX - size.width - 4) }
        let p = NSPanel(contentRect: NSRect(origin: NSPoint(x: x, y: anchor.frame.minY - size.height - 4), size: size),
                        styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        p.isReleasedWhenClosed = false
        p.level = .popUpMenu
        p.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        p.isOpaque = false; p.backgroundColor = .clear
        let v = NSVisualEffectView(frame: NSRect(origin: .zero, size: size))
        v.material = .popover; v.state = .active
        v.wantsLayer = true; v.layer?.cornerRadius = 10
        b.setFrameOrigin(NSPoint(x: 12, y: 10))
        v.addSubview(b)
        p.contentView = v
        suggestion?.close()
        suggestion = p
        p.orderFrontRegardless()
        DispatchQueue.main.asyncAfter(deadline: .now() + 10) { p.close() }
    }
    @objc func neverFix(_ b: NSButton) {
        if let w = b.identifier?.rawValue, !s.words.contains(w) { s.words.append(w) }
        suggestion?.close()
    }

    /// Secure Input (password fields, «Secure Keyboard Entry» in a terminal, sometimes left on by an app): macOS shows the
    /// typing to nobody else, so AURA is silent. After a few seconds of it the icon looks as when paused, and the menu says why.
    var secureTicks = 0
    var secureInput: Bool { secureTicks >= 3 }
    func checkSecureInput() { secureTicks = IsSecureEventInputEnabled() ? min(secureTicks + 1, 3) : 0 }
    /// the app that turned it on, as the window server reports it
    func secureInputApp() -> String? {
        let root = IORegistryGetRootEntry(kIOMainPortDefault)
        defer { IOObjectRelease(root) }
        guard let users = IORegistryEntryCreateCFProperty(root, "IOConsoleUsers" as CFString, nil, 0)?.takeRetainedValue() as? [[String: Any]],
              let pid = users.first(where: { $0["kCGSSessionOnConsoleKey"] as? Bool == true })?["kCGSSessionSecureInputPID"] as? Int
        else { return nil }
        return NSRunningApplication(processIdentifier: pid_t(pid))?.localizedName
    }

    func updateTitle() {
        guard engine.tap != nil else { return }
        let lang = currentLang(), off = !engine.active || secureInput, style = s.indicator
        // the user's own picture for this language wins over every style (not while AURA is off)
        let own = off ? nil : lang.flatMap { ownIconFile(lang: $0) }
        var flag: String? = nil
        if style == "flag" { let src = currentSourceInfo(); flag = layoutFlag(sourceID: src.id, lang: src.lang) }
        let key = own?.path ?? (style == "icon" ? "icon \(off)" : flag.map { "\($0) \(off)" } ?? "")
        if key != imageKey {   // redraw only on a change: this runs four times a second
            imageKey = key
            item.button?.image = own.flatMap(ownImage) ?? (style == "icon" ? markImage(off: off) : flag.map { flagImage($0, off: off) })
        }
        let l = displayCode(lang)
        let letters = item.button?.image == nil ? (off ? l.lowercased() : l) : ""   // also when there is no flag or picture
        let title = letters + (updateDue() ? "•" : "")
        let position: NSControl.ImagePosition = item.button?.image == nil ? .noImage : title.isEmpty ? .imageOnly : .imageLeft
        // setting even the same position redraws the item on every display: 8 % of a CPU at four times a second
        if item.button?.imagePosition != position { item.button?.imagePosition = position }
        if item.button?.title != title { item.button?.title = title }
        // a flag or picture has no text: VoiceOver would read only "status menu" (issue 15)
        let label = "AURA Switcher, " + l
        if item.button?.accessibilityLabel() != label { item.button?.setAccessibilityLabel(label) }
    }

    var imageKey = ""
    func showWarning() { imageKey = ""; item.button?.image = nil; item.button?.imagePosition = .noImage; item.button?.title = "⚠︎" }

    func add(_ m: NSMenu, _ title: String, _ on: Bool? = nil, enabled: Bool = true, _ action: (() -> Void)? = nil) {
        let i = ClosureItem(title: title, action: action)
        if let on { i.state = on ? .on : .off }
        i.isEnabled = enabled && action != nil
        m.addItem(i)
    }

    /// checkbox pictures for the on/off switches, drawn once; template images follow the light/dark theme and the highlight
    static let boxOn = checkbox(on: true), boxOff = checkbox(on: false)
    static func checkbox(on: Bool) -> NSImage {
        let img = NSImage(size: NSSize(width: 14, height: 14), flipped: false) { _ in
            let r = NSRect(x: 1.5, y: 1.5, width: 11, height: 11)
            let box = NSBezierPath(roundedRect: r, xRadius: 3, yRadius: 3)
            NSColor.black.setStroke(); NSColor.black.setFill()
            if on {
                box.fill()   // filled square, the tick is cut out of it
                let tick = NSBezierPath()
                tick.move(to: NSPoint(x: 4.0, y: 7.2)); tick.line(to: NSPoint(x: 6.2, y: 4.9)); tick.line(to: NSPoint(x: 10.2, y: 9.6))
                tick.lineWidth = 1.5; tick.lineCapStyle = .round; tick.lineJoinStyle = .round
                NSGraphicsContext.current?.compositingOperation = .clear
                tick.stroke()
            } else {
                box.lineWidth = 1.2; box.stroke()
            }
            return true
        }
        img.isTemplate = true
        return img
    }

    /// an on/off switch of the menu: a drawn checkbox picture (on or off), not the native check mark
    func toggle(_ m: NSMenu, _ title: String, _ on: Bool, enabled: Bool = true, _ action: @escaping () -> Void) {
        let i = ClosureItem(title: title, action: action)
        // the pictures go to the state column (same alignment as the other items); an item image is not drawn in this menu
        i.onStateImage = AppDelegate.boxOn; i.offStateImage = AppDelegate.boxOff
        i.state = on ? .on : .off
        i.isEnabled = enabled
        m.addItem(i)
    }

    func appName(_ id: String) -> String {
        guard let url = NSWorkspace.shared.urlForApplication(withBundleIdentifier: id) else { return id }
        return FileManager.default.displayName(atPath: url.path).replacingOccurrences(of: ".app", with: "")
    }

    /// Opens an email to the developer with version, macOS and layouts already filled in.
    func reportProblem() {
        let ver = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? "?"
        let os = ProcessInfo.processInfo.operatingSystemVersionString
        let body = "\(L("reportBody"))\n\n\n---\nAURA Switcher \(ver) · macOS \(os) · \(engine.layouts.map { displayCode($0.lang) }.joined(separator: ", "))"
        var c = URLComponents(); c.scheme = "mailto"; c.path = "auraswitcher@gmail.com"
        c.queryItems = [URLQueryItem(name: "subject", value: "AURA Switcher \(ver) — macOS"), URLQueryItem(name: "body", value: body)]
        if let url = c.url { NSWorkspace.shared.open(url) }
    }

    lazy var wordsWindow = WordsWindow()
    func editWords() { wordsWindow.show() }

    func menuNeedsUpdate(_ m: NSMenu) {
        m.removeAllItems()
        if IsSecureEventInputEnabled() {
            add(m, L("secure") + (secureInputApp().map { ": " + $0 } ?? ""))
            m.addItem(.separator())
        }
        toggle(m, L("enabled"), s.enabled) { self.s.enabled.toggle(); self.updateTitle() }
        toggle(m, L("auto"), s.auto, enabled: s.enabled) { self.s.auto.toggle() }
        let hk = s.hotkey
        let hkSym = ["shift": "⇧", "ctrl": "⌃", "alt": "⌥"][hk]
        let hkNames = [("shift", "⇧⇧ Shift"), ("ctrl", "⌃⌃ Ctrl"), ("alt", "⌥⌥ Option")]
        let hkMenu = NSMenu()
        add(hkMenu, L("hotkey"))   // title of the submenu (not clickable)
        hkMenu.addItem(.separator())
        for (k, n) in hkNames { add(hkMenu, n, hk == k) { self.s.hotkey = k } }
        add(hkMenu, L("off"), hk == "off") { self.s.hotkey = "off" }
        // one line: the hint with the chosen key's symbol in place of the translated ⇧; «Correction key: off» when it is off
        let hkTitle = hkSym.map { L("hint").replacingOccurrences(of: "⇧", with: $0) } ?? L("hotkey") + ": " + L("off").lowercased()
        let hi = NSMenuItem(title: hkTitle, action: nil, keyEquivalent: ""); hi.submenu = hkMenu
        m.addItem(hi)
        if engine.tap == nil { add(m, L("access"), enabled: true) {
            let pane = AXIsProcessTrusted() ? "Privacy_ListenEvent" : "Privacy_Accessibility"   // the one that is missing
            NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?" + pane)!) } }
        if let w = engine.offerWord, !s.words.contains(w) {
            add(m, "＋ «\(w)» → " + L("words").replacingOccurrences(of: "…", with: "")) { self.s.words.append(w) }
        }
        m.addItem(.separator())

        let id = engine.frontBundle
        if engine.frontIsGame { add(m, L("game")) }
        let ex = s.excluded.contains(id)
        toggle(m, L("exclude") + ": " + appName(id), ex) {
            self.s.excluded = ex ? self.s.excluded.filter { $0 != id } : self.s.excluded + [id]
        }
        let langMenu = NSMenu()
        add(langMenu, L("noBinding"), s.bindings[id] == nil) { self.s.bindings[id] = nil }
        for l in engine.layouts {
            add(langMenu, langName(l.lang), s.bindings[id] == l.lang) { self.s.bindings[id] = l.lang; engine.select(l) }
        }
        let li = NSMenuItem(title: L("appLang"), action: nil, keyEquivalent: "")
        li.submenu = langMenu
        m.addItem(li)
        m.addItem(.separator())

        let setMenu = NSMenu()
        toggle(setMenu, L("sound"), s.sound, enabled: s.enabled) { self.s.sound.toggle(); if self.s.sound { Sounds.play(Sounds.auto) } }
        toggle(setMenu, L("skipAfterSwitch"), s.skipFirstAfterSwitch, enabled: s.enabled && s.auto) { self.s.skipFirstAfterSwitch.toggle() }
        if engine.layouts.contains(where: { $0.lang == "uk" }) {   // Ukrainian spelling: only with a Ukrainian layout
            toggle(setMenu, L("ukApostrophe"), s.ukApostrophe, enabled: s.enabled && s.auto) { self.s.ukApostrophe.toggle() }
            toggle(setMenu, L("ukG"), s.ukG, enabled: s.enabled && s.auto) { self.s.ukG.toggle() }
        }
        let login = SMAppService.mainApp.status == .enabled
        toggle(setMenu, L("login"), login) {
            if login { try? SMAppService.mainApp.unregister() } else { try? SMAppService.mainApp.register() }
        }
        toggle(setMenu, L("weekly"), s.weeklyCheck) { self.s.weeklyCheck.toggle(); Updater.checkWeekly() }
        let indMenu = NSMenu()
        for (k, t) in [("letters", "indLetters"), ("flag", "indFlag"), ("icon", "indIcon")] {
            add(indMenu, L(t), s.indicator == k) { self.s.indicator = k; self.updateTitle() }
        }
        let ii = NSMenuItem(title: L("indicator"), action: nil, keyEquivalent: ""); ii.submenu = indMenu; setMenu.addItem(ii)
        setMenu.addItem(.separator())
        let exMenu = NSMenu()
        if s.excluded.isEmpty { add(exMenu, emptyHint("exclude")) }
        for e in s.excluded { add(exMenu, "✕ \(appName(e))") { self.s.excluded = self.s.excluded.filter { $0 != e } } }

        exMenu.addItem(.separator())
        if engine.recent.isEmpty { add(exMenu, L("empty")) }
        for r in engine.recent {
            let on = s.excluded.contains(r)
            add(exMenu, appName(r), on) { self.s.excluded = on ? self.s.excluded.filter { $0 != r } : self.s.excluded + [r] }
        }

        let ei = NSMenuItem(title: L("exclusions"), action: nil, keyEquivalent: ""); ei.submenu = exMenu; setMenu.addItem(ei)
        let bMenu = NSMenu()
        if s.bindings.isEmpty { add(bMenu, emptyHint("appLang")) }
        for (b, l) in s.bindings.sorted(by: { $0.key < $1.key }) {
            add(bMenu, "✕ \(appName(b)) → \(displayCode(l))") { self.s.bindings[b] = nil }
        }

        let bi = NSMenuItem(title: L("bindings"), action: nil, keyEquivalent: ""); bi.submenu = bMenu; setMenu.addItem(bi)
        add(setMenu, L("words")) { self.editWords() }
        let uiMenu = NSMenu()
        add(uiMenu, L("system"), s.uiLang == nil) { self.s.uiLang = nil }
        let nameOf = Dictionary(uniqueKeysWithValues: zip(uiLangs, uiLangNames))
        func addUI(_ menu: NSMenu, _ c: String) { add(menu, nameOf[c] ?? c, s.uiLang == c) { self.s.uiLang = c } }
        uiMenu.addItem(.separator())
        for c in uiTopLangs(current: uiCode(), layoutLangs: engine.layouts.map(\.lang)) { addUI(uiMenu, c) }
        uiMenu.addItem(.separator())
        let allMenu = NSMenu()   // every language, by region, so the list stays short when there are many
        for (i, (key, _)) in uiRegions.enumerated() {
            let codes = uiLangs.filter { uiRegionIndex($0) == i }
            if codes.isEmpty { continue }
            let rm = NSMenu(); for c in codes { addUI(rm, c) }
            let ri = NSMenuItem(title: L(key), action: nil, keyEquivalent: ""); ri.submenu = rm; allMenu.addItem(ri)
        }
        let ai = NSMenuItem(title: L("allLangs"), action: nil, keyEquivalent: ""); ai.submenu = allMenu; uiMenu.addItem(ai)
        let ui = NSMenuItem(title: L("uiLang"), action: nil, keyEquivalent: ""); ui.submenu = uiMenu; setMenu.addItem(ui)
        let si = NSMenuItem(title: L("settings"), action: nil, keyEquivalent: ""); si.submenu = setMenu; m.addItem(si)
        m.addItem(.separator())
        let ver = Bundle.main.infoDictionary?["CFBundleShortVersionString"] as? String ?? ""
        let found = s.updateFound
        add(m, !found.isEmpty ? "⬆︎ " + L("updNew").replacingOccurrences(of: "{v}", with: found) : updateDue() ? L("updateDue") : L("update") + " (\(ver) beta)") {
            self.s.updateCheckedAt = Date().timeIntervalSince1970
            self.s.updateFound = ""
            self.updateTitle()
            Updater.check()
        }
        add(m, L("report")) { self.reportProblem() }
        add(m, L("donate")) { NSWorkspace.shared.open(URL(string: "https://donatello.to/aura-switcher")!) }
        add(m, L("quit")) { NSApp.terminate(nil) }
    }
}

/// «My words»: one word per row, added and removed one by one; every change is saved at once.
final class WordsWindow: NSObject, NSTableViewDataSource, NSTableViewDelegate {
    let window = NSWindow(contentRect: NSRect(x: 0, y: 0, width: 340, height: 420), styleMask: [.titled, .closable], backing: .buffered, defer: true)
    let table = NSTableView()
    let field = NSTextField()
    let info = NSTextField(wrappingLabelWithString: "")
    var words: [String] { engine.settings.words }

    override init() {
        super.init()
        window.isReleasedWhenClosed = false
        let column = NSTableColumn(identifier: NSUserInterfaceItemIdentifier("word"))
        column.width = 290
        table.addTableColumn(column)
        table.headerView = nil
        table.allowsMultipleSelection = true
        table.dataSource = self; table.delegate = self
        let scroll = NSScrollView()
        scroll.documentView = table; scroll.hasVerticalScroller = true; scroll.borderType = .bezelBorder
                field.target = self; field.action = #selector(addWords)
        let plus = NSButton(title: "＋", target: self, action: #selector(addWords))
        let minus = NSButton(title: "−", target: self, action: #selector(removeWords))
        minus.keyEquivalent = "\u{8}"
        let row = NSStackView(views: [field, plus, minus])
        let stack = NSStackView(views: [info, scroll, row])
        stack.orientation = .vertical
        stack.spacing = 10
        stack.edgeInsets = NSEdgeInsets(top: 14, left: 14, bottom: 14, right: 14)
        window.contentView = stack
        for v in [info, scroll, row] { v.widthAnchor.constraint(equalToConstant: 312).isActive = true }
        scroll.heightAnchor.constraint(equalToConstant: 280).isActive = true
    }

    func show() {
        window.title = L("wordsTitle")
        field.placeholderString = L("newWord")
        info.stringValue = L("wordsInfo")
        table.reloadData()
        window.center()
        NSApp.activate(ignoringOtherApps: true)
        window.makeKeyAndOrderFront(nil)
        window.makeFirstResponder(field)
    }

    @objc func addWords() {
        let new = parseWords(field.stringValue).filter { !words.contains($0) }
        engine.settings.words = new + words   // the newest on top, where they are seen
        field.stringValue = ""
        table.reloadData()
    }

    @objc func removeWords() {
        let gone = table.selectedRowIndexes
        engine.settings.words = words.enumerated().filter { !gone.contains($0.offset) }.map(\.element)
        table.reloadData()
    }

    func numberOfRows(in t: NSTableView) -> Int { words.count }
    func tableView(_ t: NSTableView, viewFor c: NSTableColumn?, row: Int) -> NSView? { NSTextField(labelWithString: words[row]) }
}

final class ClosureItem: NSMenuItem {
    var handler: (() -> Void)?
    init(title: String, action: (() -> Void)?) {
        handler = action
        super.init(title: title, action: #selector(run), keyEquivalent: "")
        target = self
    }
    required init(coder: NSCoder) { fatalError() }
    @objc func run() { handler?() }
}

let app = NSApplication.shared
let delegate = AppDelegate()
app.delegate = delegate
app.setActivationPolicy(.accessory)
app.run()

// Auto-correction test: words typed in the wrong layout must be fixed, words typed right must stay.
// Runs the real engine (engine.swift) on macOS layouts and spell checkers, without the app or key events.
//   tests/run.sh            — run, compare with tests/baseline-macos<version>.txt
//   tests/run.sh --update   — accept the current results as the new baseline
//   tests/run.sh -v         — print every result line (by default: only what got worse, and OK/FAILED)
import Cocoa
import Carbon

let engine = Engine()
let root = URL(fileURLWithPath: CommandLine.arguments[1])
langDir = root.appendingPathComponent("lang")

func source(_ id: String) -> TISInputSource? {
    let f = [kTISPropertyInputSourceID: id] as CFDictionary
    return (TISCreateInputSourceList(f, true)?.takeRetainedValue() as? [TISInputSource])?.first
}
var cache: [String: Layout] = [:]
func layout(_ id: String) -> Layout {
    if let l = cache[id] { return l }
    guard let s = source(id), let lang = sourceLang(s), let l = Layout(lang: lang, source: s) else { fatalError("no layout \(id)") }
    cache[id] = l; return l
}

/// keys that type `word` in layout `target`, as they'd arrive while layout `typed` is active
func keys(_ word: String, in target: Layout, typedIn typed: Layout) -> [Key]? {
    var r: [Key] = []
    for c in word {
        guard let ks = target.keys(for: c) else { return nil }
        for k in ks { guard let ch = typed.toChar[k] else { return nil }; r.append(Key(code: k.code, shift: k.shift, ch: ch)) }
    }
    return r
}

/// what auto-correction makes of `word` (meant in `meant`) typed while `typed` is active: the fixed text, or nil = left alone
func run(_ word: String, meant: Layout, typed: Layout) -> String? {
    guard let k = keys(word, in: meant, typedIn: typed) else { return "?" }
    forcedLang = typed.lang
    return engine.autoFix(k)?.text(k)
}

let US = "com.apple.keylayout.US"
// system setups to test: the user's layouts in order
let setups: [(String, [String])] = [
    ("uk+en", [US, "com.apple.keylayout.Ukrainian-PC"]),
    ("uk+ru+en", [US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"]),
    ("ru+en", [US, "com.apple.keylayout.RussianWin"]),
    ("de+en", [US, "com.apple.keylayout.German"]),
    ("el+en", [US, "com.apple.keylayout.Greek"]),
    ("bg+en", [US, "com.apple.keylayout.Bulgarian"]),
    ("he+en", [US, "com.apple.keylayout.Hebrew"]),
    ("ar+en", [US, "com.apple.keylayout.Arabic"]),
    ("pl+en", [US, "com.apple.keylayout.Polish"]),
    ("sr+en", [US, "com.apple.keylayout.Serbian"]),
    ("mk+en", [US, "com.apple.keylayout.Macedonian"]),
    ("sk+en", [US, "com.apple.keylayout.Slovak"]),
    ("hr+en", [US, "com.apple.keylayout.Croatian"]),
    ("sl+en", [US, "com.apple.keylayout.Slovenian"]),
    ("lt+en", [US, "com.apple.keylayout.Lithuanian"]),
    ("lv+en", [US, "com.apple.keylayout.Latvian"]),
    ("et+en", [US, "com.apple.keylayout.Estonian"]),
    ("nl+en", [US, "com.apple.keylayout.Dutch"]),
    ("da+en", [US, "com.apple.keylayout.Danish"]),
    ("nb+en", [US, "com.apple.keylayout.Norwegian"]),
    ("is+en", [US, "com.apple.keylayout.Icelandic"]),
    ("sq+en", [US, "com.apple.keylayout.Albanian"]),
    ("ka+en", [US, "com.apple.keylayout.Georgian-QWERTY"]),
    ("fa+en", [US, "com.apple.keylayout.Persian"]),
    ("vi+en", [US, "com.apple.keylayout.Vietnamese"]),
    ("ko+en", [US, "com.apple.keylayout.2SetHangul"]),
    ("kk+en", [US, "com.apple.keylayout.Kazakh"]),
    ("ky+en", [US, "com.apple.keylayout.Kyrgyz-Cyrillic"]),
    ("tg+en", [US, "com.apple.keylayout.Tajik-Cyrillic"]),
    ("mn+en", [US, "com.apple.keylayout.Mongolian-Cyrillic"]),
    ("hy+en", [US, "com.apple.keylayout.Armenian-HMQWERTY"]),
    ("az+en", [US, "com.apple.keylayout.Azeri"]),
    ("mt+en", [US, "com.apple.keylayout.Maltese"]),
    ("ga+en", [US, "com.apple.keylayout.IrishExtended"]),
    ("cy+en", [US, "com.apple.keylayout.Welsh"]),
    ("hi+en", [US, "com.apple.keylayout.Devanagari"]),
    ("be+en", [US, "com.apple.keylayout.Byelorussian"]),
    ("cs+en", [US, "com.apple.keylayout.Czech"]),
    ("fi+en", [US, "com.apple.keylayout.Finnish"]),
    ("ro+en", [US, "com.apple.keylayout.Romanian"]),
    ("hu+en", [US, "com.apple.keylayout.Hungarian"]),
    ("es+en", [US, "com.apple.keylayout.Spanish"]),
    ("fr+en", [US, "com.apple.keylayout.French"]),
    ("it+en", [US, "com.apple.keylayout.Italian"]),
    ("pt+en", [US, "com.apple.keylayout.Portuguese"]),
    ("tr+en", [US, "com.apple.keylayout.Turkish"]),
    ("sv+en", [US, "com.apple.keylayout.Swedish"]),
    ("uk+pl+en", [US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.Polish"]),
    ("kk+ru+en", [US, "com.apple.keylayout.Kazakh", "com.apple.keylayout.RussianWin"]),
]

func words(_ lang: String, _ n: Int) -> [String] {
    guard let s = try? String(contentsOf: langDir!.appendingPathComponent(lang + ".txt"), encoding: .utf8),
          let line = s.split(separator: "\n").first(where: { !$0.hasPrefix("#") }) else { return [] }
    // the lists come from film subtitles and have other languages' words (Russian in Ukrainian):
    // keep only what the language's own dictionary accepts, when it has one
    let dict = engine.dictionaryWorks(lang)
    return line.split(separator: " ").map(String.init)
        .filter { $0.count >= 2 && $0.allSatisfy(\.isLetter) && (!dict || engine.isWord($0, lang)) }.prefix(n).map { $0 }
}

var results: [(String, Int, Int)] = []   // name, ok, total
var failures: [String] = []
func check(_ name: String, _ cases: [(String, Layout, Layout, String?)]) {
    var ok = 0, total = 0
    for (w, meant, typed, want) in cases {
        let got = run(w, meant: meant, typed: typed)
        // nothing to fix: the word types the same in both layouts (most German ↔ English letters)
        if got == "?" || (want != nil && keys(w, in: meant, typedIn: typed).map(typed.text) == w) { continue }
        total += 1
        if got == want { ok += 1 } else if failures.count < 400 { failures.append("\(name): \(w) → \(got ?? "unchanged")") }
    }
    results.append((name, ok, total))
}

let N = 300
func isCyr(_ l: String) -> Bool { ["uk", "ru", "be", "bg", "kk"].contains(l) }
for (name, ids) in setups {
    let ls = ids.map(layout)
    engine.layouts = ls
    engine.reliable = [:]
    let en = ls[0]
    let enWords = words("en", N)
    for l in ls.dropFirst() {
        let own = words(l.lang, N)
        // meant in l, typed in English layout → fixed to the word; typed in l → left alone
        check("\(name) \(l.lang) typed in en: fixed", own.map { ($0, l, en, $0) })
        check("\(name) \(l.lang) typed right: kept", own.map { ($0, l, l, nil) })
        // English meant, typed in l → fixed
        check("\(name) en typed in \(l.lang): fixed", enWords.map { ($0, en, l, $0) })
    }
    check("\(name) en typed right: kept", enWords.map { ($0, en, en, nil) })
    // Cyrillic pairs: one language typed in another's layout (only words that look different there)
    for a in ls.dropFirst() { for b in ls.dropFirst() where a !== b && isCyr(a.lang) && isCyr(b.lang) {
        let ws = words(a.lang, N).filter { w in keys(w, in: a, typedIn: b).map { b.text($0) != w } ?? false }
        check("\(name) \(a.lang) typed in \(b.lang): fixed", ws.map { ($0, a, b, $0) })
    } }
}

// hand-picked cases that must always work (meant layout, typed layout, word, expected result; "-" = left alone)
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC")]; engine.reliable = [:]
let must: [(String, String, String, String?)] = [
    ("uk", "en", "привіт", "привіт"), ("en", "uk", "hello", "hello"),
    ("en", "uk", "console.log(total);", "console.log(total);"), ("en", "uk", "fetchUser(id);", "fetchUser(id);"),
    ("en", "en", "test1", nil), ("en", "en", "h2o", nil), ("en", "en", "github", nil), ("uk", "uk", "гуглити", nil),
]
let byLang = Dictionary(uniqueKeysWithValues: engine.layouts.map { ($0.lang, $0) })
var mustFail = 0
for (m, t, w, want) in must {
    let got = run(w, meant: byLang[m]!, typed: byLang[t]!)
    if got != want { mustFail += 1; print("MUST FAIL: \(w) (\(m) typed in \(t)) → \(got ?? "unchanged"), expected \(want ?? "unchanged")") }
}

// signs next to a word: «ghbdsn,» (the comma key is «б» in Ukrainian) and «"ghbdsn» (the quote key is «Є») must still be fixed,
// the signs stay as typed; a real sign after a right word changes nothing. (meant word with the letters the sign keys give, typed in, expected)
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC")]; engine.reliable = [:]
let uk = engine.layouts[1], enL = engine.layouts[0], ruApple = layout("com.apple.keylayout.Russian")
engine.layouts.append(ruApple)
for (meant, m, t, want) in [("привітб", uk, enL, "привіт,"), ("привітю", uk, enL, "привіт."), ("Єпривіт", uk, enL, "\"привіт"),
                            ("Єпривітб", uk, enL, "\"привіт,"), ("hello,", enL, enL, nil), ("привіт,", uk, uk, nil),
                            // a sign that is a sign in both layouts goes with the word: «/compact» typed in Ukrainian is «.сщьзфсе»
                            ("/compact", enL, uk, "/compact"), ("/help", enL, uk, "/help"),
                            // Apple «Russian»: the comma is ⇧6, and ⇧/ types «?» — a right word with either sign is left alone
                            ("привет?", ruApple, ruApple, nil), ("привет,", ruApple, ruApple, nil)] as [(String, Layout, Layout, String?)] {
    guard let k = keys(meant, in: m, typedIn: t) else { mustFail += 1; print("MUST FAIL: no keys for \(meant)"); continue }
    forcedLang = t.lang
    let r = engine.autoFixEdges(k)
    let got = r.map { engine.textKeepingEdges(k, $0.layout, typed: t, lead: $0.lead, tail: $0.tail) }
    if got != want { mustFail += 1; print("MUST FAIL: signs \(meant) → \(got ?? "unchanged"), expected \(want ?? "unchanged")") }
}

// selection target: the layout where the keys give real words, not the next one in the cycle
for (order, text, srcLang, wantLang) in [
    ([US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"], "ghbdsn", "en", "uk"),
    (["com.apple.keylayout.RussianWin", "com.apple.keylayout.Ukrainian-PC", US], "ghbdsn", "en", "uk"),          // next in the cycle would be RU
    ([US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"], "ghbdsn xfc", "en", "uk"),     // 2 words
    (["com.apple.keylayout.RussianWin", "com.apple.keylayout.Ukrainian-PC", US], "cj,frf, ghbdsn", "en", "uk"),   // «собака» is UK and RU, «привіт» UK only: a 1:1 tie must not go to RU
    ([US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"], "ghbdtn", "en", "ru"),         // «привет» → RU
    ([US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"], "привіт", "uk", "ru"),                   // a real word where it is: nobody votes, next in the cycle
    ([US, "com.apple.keylayout.Ukrainian-PC", "com.apple.keylayout.RussianWin"], "qqwwzz", "en", "uk"),         // nothing found: next in the cycle
] as [([String], String, String, String)] {
    engine.layouts = order.map(layout); engine.reliable = [:]
    guard let si = engine.layouts.firstIndex(where: { $0.lang == srcLang }) else { continue }
    forcedLang = srcLang
    let got = engine.layouts[engine.selectionTarget(text, src: si).dst].lang
    if got != wantLang { mustFail += 1; print("MUST FAIL: selection «\(text)» (\(order.map { String($0.suffix(6)) })) → \(got), expected \(wantLang)") }
}

// a selection converted word by word: the signs at the edges of each word stay as typed
do {
    engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC"), layout("com.apple.keylayout.RussianWin")]; engine.reliable = [:]
    let e = engine.layouts[0], u = engine.layouts[1]
    forcedLang = "en"
    for (text, want) in [("ghbdsn,", "привіт,"), (";ghbdsn", ";привіт"), ("\"ghbdsn\"", "\"привіт\""), ("ghbdsn, rjvg", "привіт, комп"),
                         ("cj,frf, ghbdsn", "собака, привіт"), ("cj,frf", "собака"), ("[eksufy", "хуліган")] {
        let got = engine.selectionText(text, src: e, dst: u)
        if got != want { mustFail += 1; print("MUST FAIL: selection text «\(text)» → «\(got)», expected «\(want)»") }
    }
}

// a selection typed in several layouts: every word goes on its own, the layout after it is where the last converted word went.
// Words no dictionary knows stay (made-up names; one letter never counts). A selection in one
// layout, or one where no word changes, is not «mixed»: it goes one way as before (nil)
do {
    engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC"), layout("com.apple.keylayout.RussianWin")]; engine.reliable = [:]
    forcedLang = "en"
    for (text, want, wantLang) in [("Dxjhf Лумшт ghb][fd phfyre", "Вчора Kevin приїхав зранку", "uk"), ("Pfdnhf Фттф ghbktnftn bp Hbub", "Завтра Anna прилетает из Риги", "ru"),
                                   ("Ьууештп цшер Olga ещьщккщц", "Meeting with Olga tomorrow", "en"), ("Ghbdsn Йфкщтщм", "Привіт Йфкщтщм", "uk"),
                                   // three languages; one letter goes with the next word («f pfdnhf» → «а завтра», «d gjytltkmybr» → «в понедельник»);
                                   // Russian typed in the Ukrainian layout: «мі» → «мы», «єто» → «это»
                                   ("Сьогодні ьууештпб f pfdnhf мі ecgttv", "Сьогодні meeting, а завтра мы успеем", "ru"),
                                   ("Ifyjdyf Jktyf, мі ghbtltv d gjytltkmybr, ыщккн", "Шановна Олена, мы приедем в понедельник, sorry", "en"),
                                   ("Єто vjz ctcnhf Оля, ырщззштп", "Это моя сестра Оля, shopping", "en"), ("Pfdnhf Тарас ghb]lt d Rb]d", "Завтра Тарас приїде в Київ", "uk"),
                                   ("Pfdnhf ьууештп d jabct", "Завтра meeting в офисе", "ru"), ("ghbdsn рщц фку нщг", "привіт how are you", "en"),
                                   ("Ghbdtn, Ощрт!", "Привет, John!", "en"), ("Ьн туеищщл ghjgfd", "My netbook пропав", "uk"),
                                   ("Привіт ыщккн, ghbdsn", "Привіт sorry? привіт", "uk"),
                                   // addresses, file names, versions, code and signs stay; several lines and tabs stay where they are
                                   ("Надішли мені ашду README.md на anna@example.com", "Надішли мені file README.md на anna@example.com", "en"),
                                   ("Привіт, дивись https://example.com/docs і ghbdsn", "Привіт, дивись https://example.com/docs і привіт", "uk"),
                                   ("Kevin сказав: \"ghbdsn\"", "Kevin сказав: \"привіт\"", "uk"), ("2+2=4 ghbdsn привіт…", "2+2=4 привіт привіт…", "uk"),
                                   ("привіт\nghbdsn\thello", "привіт\nпривіт\thello", "uk"), ("ПРИВІТ GHBDSN HELLO", "ПРИВІТ ПРИВІТ HELLO", "uk"),
                                   ("😀 ghbdsn привіт 😀", "😀 привіт привіт 😀", "uk"), ("a b c а б в", nil, ""),
                                   ("ghbdsn xfc", nil, ""), ("Hello мир", nil, ""), ("Ьууештп цшер", nil, "")] as [(String, String?, String)] {
        // these need Ukrainian words (зранку, Київ, пропав) from the system spell checker; the language model alone doesn't have them
        if !engine.dictionaryWorks("uk"), ["Dxjhf Лумшт ghb][fd phfyre", "Pfdnhf Тарас ghb]lt d Rb]d", "Ьн туеищщл ghjgfd"].contains(text) {
            print("skipped (no Ukrainian spell checker): mixed selection «\(text)»"); continue
        }
        let m = engine.mixedSelection(text)
        if m?.out != want || (m != nil && engine.layouts[m!.dst].lang != wantLang) {
            mustFail += 1; print("MUST FAIL: mixed selection «\(text)» → \(m.map { "«\($0.out)» \(engine.layouts[$0.dst].lang)" } ?? "nil"), expected \(want.map { "«\($0)» \(wantLang)" } ?? "nil")")
        }
    }
}

// an inline completion (a selected rest after the typed word) is dropped before the word is replaced; a plain caret is not
for (len, letters, want) in [(Int?.some(27), 6, true), (Int?.some(0), 6, false), (nil, 6, false), (Int?.some(27), 0, false)] {
    if Engine.isInlineCompletion(selectedLength: len, typedLetters: letters) != want { mustFail += 1; print("MUST FAIL: isInlineCompletion(\(len.map(String.init) ?? "nil"), \(letters))") }
}

// after a converted selection is typed, a selected range behind the caret is the browser's completion: dropped before ⇧← reselects
for (len, n, want) in [(Int?.some(12), 6, true), (Int?.some(0), 6, false), (nil, 6, false), (Int?.some(12), 0, false)] {
    if Engine.reselectDropsCompletion(selectedLength: len, outCount: n) != want { mustFail += 1; print("MUST FAIL: reselectDropsCompletion(\(len.map(String.init) ?? "nil"), \(n))") }
}
// a selection of several lines goes in with ⌘V; double ⇧ again must select exactly that text: caret steps too far to the left
for (text, want) in [("привіт", false), ("привіт, як справи?", false), ("раз\nдва", true), ("раз\r\nдва", true)] {
    if Engine.needsPaste(text) != want { mustFail += 1; print("MUST FAIL: needsPaste(\(text.debugDescription))") }
}
for (sel, put, want) in [("раз\n\nдва", "раз\n\nдва", 0), ("раз\nдва", "раз\n\nдва", 0), ("а раз\n\nдва", "раз\n\nдва", 2), ("а\n\nраз\n\nдва", "раз\n\nдва", 2),
                         ("\n\nраз\n\nдва", "раз\n\nдва", 1), ("раз\n\nдв", "раз\n\nдва", nil), ("", "раз\nдва", nil)] as [(String, String, Int?)] {
    if Engine.extraSelected(sel, put: put) != want { mustFail += 1; print("MUST FAIL: extraSelected(\(sel.debugDescription))") }
}

// same keys give a frequent Russian word and a rare Ukrainian one («было» / «біло»): the frequent one wins
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC"), layout("com.apple.keylayout.RussianWin")]; engine.reliable = [:]
for w in ["было", "была", "были"] {
    let got = run(w, meant: engine.layouts[2], typed: engine.layouts[0])
    if got != w { mustFail += 1; print("MUST FAIL: \(w) (ru typed in en, uk+ru+en) → \(got ?? "unchanged")") }
}


// two-letter word before a fixed word: «ті как» typed in Ukrainian = «ты как» (ru) — both «ті» and «ты» are words, the next word decides
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC"), layout("com.apple.keylayout.RussianWin")]; engine.reliable = [:]
do {
    let enL = engine.layouts[0], ukL = engine.layouts[1], ruL = engine.layouts[2]
    forcedLang = "uk"
    for (b, w, wantFix) in [("ты", "как", true), ("ты", "думаешь", true), ("ти", "знаєш", false), ("не", "знаю", false), ("ты", "дом", true), ("ок", "всё", false)] {
        guard let bk = keys(b, in: ruL, typedIn: ukL), let wk = keys(w, in: ruL, typedIn: ukL) else { continue }
        let got = engine.fixesBefore(ruL, ukL, bk, typed: ukL.text(wk))  // the fix target is given: no spell checker needed (CI has fewer dictionaries)
        if got != wantFix { mustFail += 1; print("MUST FAIL: two-letter before: «\(b) \(w)» typed in uk → fix before \(got), expected \(wantFix)") }
    }
    _ = enL
}

// the converted selection is forgotten by the first key typed: the next double ⇧ must not select it again
func press(_ code: CGKeyCode) { engine.handleKey(CGEvent(keyboardEventSource: nil, virtualKey: code, keyDown: true)!) }
for code in [CGKeyCode(0), 49, 51, 123] {
    engine.selInPlace = "привіт"; press(code)
    if engine.selInPlace != nil { mustFail += 1; print("MUST FAIL: selInPlace kept after key \(code)") }
}

// handsOff: Backspace/Delete on an emptied field must not leave the next word unchecked (audit P1 №1)
for (name, code, empty, want) in [("backspace, field empty", CGKeyCode(51), Bool?.some(true), false),
                                  ("forward delete, field empty", 117, true, false),
                                  ("backspace, text left", 51, false, true),
                                  ("backspace, app doesn't say", 51, nil, true),
                                  ("arrow, field empty", 123, true, true)] {
    engine.reset(); engine.fieldEmpty = { empty }
    press(code); if code == 51 || code == 117 { engine.releaseIfEmptyNow() }
    if engine.handsOff != want { mustFail += 1; print("MUST FAIL: handsOff \(name): got \(engine.handsOff), want \(want)") }
}
engine.reset(); engine.fieldEmpty = { false }; press(0); press(49); press(51)  // «a⎵⌫»: back over the space — the word is the user's
engine.releaseIfEmptyNow()
if !engine.handsOff { mustFail += 1; print("MUST FAIL: handsOff after backspace over a space") }
engine.reset(); engine.fieldEmpty = { Engine.axFieldEmpty() }

// extra Backspaces after a typed word was deleted: nothing older in the field → the next word is checked (AX silent)
engine.reset(); engine.typedCount = 0; engine.typedUnknown = false; engine.fieldEmpty = { nil }
for c in [CGKeyCode(5), 4, 11, 2, 1, 45] { press(c) }; for _ in 0..<9 { press(51) }; engine.releaseIfEmptyNow()
if engine.handsOff { mustFail += 1; print("MUST FAIL: extra Backspaces on an emptied field keep handsOff") }
engine.reset(); engine.typedCount = 0; engine.typedUnknown = false; engine.fieldEmpty = { false }
press(51); engine.releaseIfEmptyNow()
if !engine.handsOff { mustFail += 1; print("MUST FAIL: Backspace with text left (AX says so) must be handsOff") }
engine.reset(); engine.typedCount = 0; engine.typedUnknown = false; engine.fieldEmpty = { nil }
for c in [CGKeyCode(5), 4, 49, 5, 4, 11] { press(c) }; for _ in 0..<4 { press(51) }
if !engine.handsOff { mustFail += 1; print("MUST FAIL: Backspace into an earlier word must be handsOff") }
engine.reset(); engine.fieldEmpty = { Engine.axFieldEmpty() }

// the user's own word (handsOff) is not checked, but double ⇧ right after its space must still convert it (it used to
// only switch the layout: the word was forgotten at the space)
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC")]; engine.reliable = [:]; engine.codes = engine.allCodes
engine.reset(); engine.typedCount = 0; engine.typedUnknown = false; engine.fieldEmpty = { false }
press(51); engine.releaseIfEmptyNow()  // Backspace with text left in the field → handsOff
if !engine.handsOff { mustFail += 1; print("MUST FAIL: handsOff test setup") }
engine.autoChecksQueued = 0
for c in [CGKeyCode(37), 14, 9, 14, 37] { press(c) }; press(49)  // «level» on the keys, then a space
if engine.lastWord.count != 5 || engine.trailing != 1 || engine.autoChecksQueued != 0 {
    mustFail += 1; print("MUST FAIL: handsOff word + space: lastWord \(engine.lastWord.count), trailing \(engine.trailing), checks \(engine.autoChecksQueued); want 5, 1, 0")
}
engine.reset(); engine.fieldEmpty = { Engine.axFieldEmpty() }

// the first word after a manual layout change stays as typed, only with the option on (off by default): the space that
// ends it doesn't queue autoCorrect; the next word is checked again. Off, both words are queued.
engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC")]; engine.reliable = [:]; engine.codes = engine.allCodes
let typedWord: [CGKeyCode] = [5, 4, 11, 2, 17, 45]  // «ghbdtn» on the keys: «привіт» in Ukrainian
for (on, want) in [(false, [1, 2]), (true, [0, 1])] {
    engine.skipOverride = on; engine.reset(); engine.fieldEmpty = { false }; engine.noteManualSwitch()
    engine.autoChecksQueued = 0
    var queued: [Int] = []
    for _ in 0..<2 { for c in typedWord { press(c) }; press(49); queued.append(engine.autoChecksQueued) }
    if queued != want { mustFail += 1; print("MUST FAIL: first word after a manual switch, option \(on ? "on" : "off"): queued \(queued), expected \(want)") }
}
engine.skipOverride = nil; engine.reset(); engine.fieldEmpty = { Engine.axFieldEmpty() }
// Ukrainian spelling options (apostrophe, ґ): dictionary only, never letter rules
uk: do {
    engine.layouts = [layout(US), layout("com.apple.keylayout.Ukrainian-PC"), layout("com.apple.keylayout.RussianWin")]; engine.reliable = [:]
    forcedLang = "uk"
    guard engine.dictionaryWorks("uk") else { print("skipped (no Ukrainian spell checker): uk spelling options"); break uk }
    let ap = "\u{02BC}"
    // (typed, apostrophe on, ґ on, expected; nil = left alone)
    let cases: [(String, Bool, Bool, String?)] = [
        ("мясо", true, false, "м" + ap + "ясо"), ("пямять", false, false, nil), ("памяять", true, false, nil),
        ("память", true, false, "пам" + ap + "ять"), ("компютер", true, false, "комп" + ap + "ютер"), ("Мясо", true, false, "М" + ap + "ясо"),
        ("мясо", false, false, nil), ("мясо", false, true, nil),                      // option off: untouched
        ("рюкзак", true, false, nil), ("бюро", true, false, nil), ("пюре", true, false, nil), ("різдвяний", true, false, nil),   // no letter rule
        ("м'ясо", true, false, "м" + ap + "ясо"), ("м’ясо", true, false, "м" + ap + "ясо"), ("м`ясо", true, false, "м" + ap + "ясо"),
        ("м" + ap + "ясо", true, false, nil),                                         // already the norm
        ("грунт", false, true, "ґрунт"), ("грунт", true, false, nil), ("гуля", false, true, nil), ("ґуля", false, true, nil),  // both right: untouched
        ("привіт", true, true, nil), ("ганок", false, true, nil)]
    for (t, a, g, want) in cases {
        let got = engine.ukSpelling(t, apostrophe: a, ge: g)
        if got != want { mustFail += 1; print("MUST FAIL: uk spelling «\(t)» (apostrophe \(a), ґ \(g)) → \(got ?? "unchanged"), expected \(want ?? "unchanged")") }
    }
    // from keys: «мясо» in the Ukrainian layout is also a Russian word, but with the option on it is Ukrainian
    let u = engine.layouts[1]
    engine.ukOverride = (true, true)
    for (t, want) in [("мясо", "м" + ap + "ясо"), ("грунт", "ґрунт"), ("привіт", nil), ("гуля", nil)] as [(String, String?)] {
        guard let k = keys(t, in: u, typedIn: u) else { mustFail += 1; print("MUST FAIL: no keys for \(t)"); continue }
        let got = engine.ukFix(k)
        if got != want { mustFail += 1; print("MUST FAIL: uk keys «\(t)» → \(got ?? "unchanged"), expected \(want ?? "unchanged")") }
    }
    // typed in the English layout (issue 15): «vzcj» becomes Ukrainian, with the apostrophe
    let saved = engine.layouts
    engine.layouts = [layout(US), u]; forcedLang = "en"   // uk+en, as in the report
    if let k = keys("мясо", in: u, typedIn: engine.layouts[0]) {
        let l = engine.autoFix(k)
        if l?.lang != "uk" || engine.ukSpelled(l!.text(k), "uk") != "м" + ap + "ясо" { mustFail += 1; print("MUST FAIL: «vzcj» → \(l?.lang ?? "unchanged"), expected uk мʼясо") }
    }
    // double ⇧ right after such a fix: all the letters on screen are erased, the added ʼ too («мʼясо » → «vzcj »); pressing again
    // comes back. A text field that takes AURA's replacements instead of the real one; the system's layout is not touched
    for (typedIn, want) in [("en", ["мʼясо ", "vzcj ", "мясо "]), ("uk", ["мʼясо ", "vzcj ", "мясо "])] {
        guard let src = engine.layout(typedIn), let k = keys("мясо", in: u, typedIn: src) else { continue }
        var field = "a " + src.text(k) + " ", steps: [String] = []
        engine.testSink = { n, t in field = String(field.dropLast(n)) + t }
        forcedLang = typedIn; engine.reset(); engine.lastWord = k; engine.trailing = 1
        if let t = engine.ukFix(k) { engine.applyFix(src, k, before: [], trailing: 1, replacement: t) }
        else if let l = engine.autoFix(k) { engine.applyFix(l, k, before: [], trailing: 1) }
        steps.append(field)
        for _ in 0..<2 { engine.cycleWord(k, trailing: 1); steps.append(field) }
        engine.testSink = nil; engine.reset(); engine.ownLang = nil
        if steps != want.map({ "a " + $0 }) { mustFail += 1; print("MUST FAIL: double ⇧ after the added apostrophe (typed in \(typedIn)): \(steps)") }
    }
    // the same fix taken back twice with double ⇧ is offered for «My words», once
    var offered: [String] = []
    engine.ukOverride = (false, false); engine.onSuggestWord = { offered.append($0) }; engine.reverts = [:]
    if let en = engine.layout("en"), let k = keys("привіт", in: u, typedIn: en) {
        for round in 1...3 {
            var field = en.text(k) + " "
            engine.testSink = { n, t in field = String(field.dropLast(n)) + t }
            forcedLang = "en"; engine.reset(); engine.lastWord = k; engine.trailing = 1
            engine.applyFix(u, k, before: [], trailing: 1)
            engine.cycleWord(k, trailing: 1)
            engine.testSink = nil; engine.reset(); engine.ownLang = nil
            if offered.count != (round < 2 ? 0 : 1) { mustFail += 1; print("MUST FAIL: taken back \(round) times, offered \(offered)") }
        }
        if offered != [en.text(k).lowercased()] { mustFail += 1; print("MUST FAIL: offered \(offered)") }
    }
    engine.onSuggestWord = nil
    engine.ukOverride = (false, false); forcedLang = "en"
    if let k = keys("мясо", in: u, typedIn: engine.layouts[0]), engine.autoFix(k) != nil { mustFail += 1; print("MUST FAIL: uk options off, «vzcj» changed") }
    engine.layouts = saved; forcedLang = "uk"
    if let k = keys("мясо", in: u, typedIn: u), engine.ukFix(k) != nil { mustFail += 1; print("MUST FAIL: uk options off, word changed") }
    engine.ukOverride = nil
}

// report and compare with the baseline
let out = results.map { String(format: "%@\t%.1f%%\t%d/%d", $0.0, 100 * Double($0.1) / Double(max($0.2, 1)), $0.1, $0.2) }
if CommandLine.arguments.contains("-v") { for l in out { print(l) } }
let failFile = root.appendingPathComponent("tests/failures.txt")
try? failures.joined(separator: "\n").write(to: failFile, atomically: true, encoding: .utf8)
// spell-check dictionaries differ between macOS versions: one baseline per version
let baseFile = root.appendingPathComponent("tests/baseline-macos\(ProcessInfo.processInfo.operatingSystemVersion.majorVersion).txt")
if CommandLine.arguments.contains("--update") {
    try! (out.joined(separator: "\n") + "\n").write(to: baseFile, atomically: true, encoding: .utf8)
    print("baseline updated"); exit(mustFail == 0 ? 0 : 1)
}
var worse = 0
if let base = try? String(contentsOf: baseFile, encoding: .utf8) {
    var old: [String: Double] = [:]
    for l in base.split(separator: "\n") { let p = l.split(separator: "\t"); if p.count >= 2 { old[String(p[0])] = Double(p[1].dropLast()) } }
    for (name, ok, total) in results {
        let now = 100 * Double(ok) / Double(max(total, 1))
        if let was = old[name], now < was - 1.0 { worse += 1; print(String(format: "WORSE: %@ %.1f%% (was %.1f%%)", name, now, was)) }
    }
}
print(mustFail == 0 && worse == 0 ? "OK" : "FAILED: \(mustFail) must-pass, \(worse) worse than baseline (details: tests/failures.txt)")
exit(mustFail == 0 && worse == 0 ? 0 : 1)

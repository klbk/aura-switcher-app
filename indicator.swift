import Cocoa

/// The menu-bar indicator styles besides the letters: a country flag or the AURA mark (main.swift picks one).

/// country of a keyboard layout: by its macOS name when the language is spoken in several countries
private let layoutCountries: [(String, String)] = [
    ("canadian", "CA"), ("british", "GB"), ("australian", "AU"), ("irish", "IE"), ("swiss", "CH"), ("austrian", "AT"),
    ("belgian", "BE"), ("brazilian", "BR"), ("usinternational", "US"), ("usextended", "US"), ("keylayout.us", "US"),
    ("keylayout.abc", "US"), ("dvorak", "US"), ("colemak", "US")]
/// languages with one obvious country; en, ar, ku and others are decided by the layout name or stay letters
private let languageCountries = ["uk": "UA", "ru": "RU", "be": "BY", "pl": "PL", "de": "DE", "fr": "FR", "it": "IT", "es": "ES",
    "pt": "PT", "nl": "NL", "cs": "CZ", "sk": "SK", "hu": "HU", "ro": "RO", "bg": "BG", "el": "GR", "tr": "TR", "sv": "SE",
    "nb": "NO", "da": "DK", "fi": "FI", "is": "IS", "et": "EE", "lv": "LV", "lt": "LT", "sl": "SI", "hr": "HR", "sr": "RS",
    "mk": "MK", "sq": "AL", "he": "IL", "fa": "IR", "ka": "GE", "hy": "AM", "az": "AZ", "kk": "KZ", "ky": "KG", "tg": "TJ",
    "uz": "UZ", "mn": "MN", "vi": "VN", "th": "TH", "ko": "KR", "ja": "JP", "id": "ID"]

/// Tatarstan has no flag emoji: this mark instead, flagImage draws it
let tatarstanFlag = "tt"
/// English, whatever the country of the layout: the US and British flags split diagonally, flagImage draws it
let englishFlag = "en"

/// flag emoji (or tatarstanFlag, englishFlag) for a layout, nil when there is no unambiguous one (the letters are shown then)
func layoutFlag(sourceID: String, lang: String) -> String? {
    let lang = String(lang.prefix { $0 != "-" })
    if lang == "tt" { return tatarstanFlag }
    if lang == "en" { return englishFlag }
    let id = sourceID.lowercased().replacingOccurrences(of: "-", with: "")
    if id.contains("latinamerican") || id.contains("afghan") { return nil }
    let byName = layoutCountries.first { id.hasSuffix($0.0) || (!$0.0.hasPrefix("keylayout") && id.contains($0.0)) }?.1
    guard let country = byName ?? languageCountries[lang] else { return nil }
    if country == "RU" { return "\u{1F3F3}\u{FE0F}" }   // a plain white flag, as in the Windows version
    return String(String.UnicodeScalarView(country.unicodeScalars.compactMap { UnicodeScalar(127397 + $0.value) }))
}

private let offAlpha: CGFloat = 0.35

/// the user's own pictures, as in the Windows version: <language>.png (pdf, icns, ico), e.g. uk.png (ua.png too)
let ownIconDir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
    .appendingPathComponent("AURA Switcher/icons", isDirectory: true)
func ownIconFile(lang: String, dir: URL = ownIconDir) -> URL? {
    for name in lang == "uk" ? [lang, "ua"] : [lang] {
        for ext in ["png", "pdf", "icns", "ico"] {
            let url = dir.appendingPathComponent("\(name).\(ext)")
            if FileManager.default.fileExists(atPath: url.path) { return url }
        }
    }
    return nil
}
/// the user's picture at menu-bar height, in its own colours; nil if the file is not a picture
func ownImage(_ url: URL) -> NSImage? {
    guard let img = NSImage(contentsOf: url), img.size.width > 0, img.size.height > 0 else { return nil }
    img.size = NSSize(width: 18 * img.size.width / img.size.height, height: 18)
    return img
}

/// the flag as a picture, so that «AURA is off» can fade it (a colour emoji in the title can't be faded)
func flagImage(_ flag: String, off: Bool) -> NSImage {
    let tatar = flag == tatarstanFlag, english = flag == englishFlag   // drawn to the size of the emoji flags
    let attributes: [NSAttributedString.Key: Any] = [.font: NSFont.systemFont(ofSize: 14)]
    let text = NSAttributedString(string: tatar ? "🇺🇦" : english ? "🇬🇧" : flag, attributes: attributes)
    let size = text.size()
    return NSImage(size: size, flipped: false) { _ in
        NSGraphicsContext.current?.cgContext.setAlpha(off ? offAlpha : 1)
        guard tatar else {
            text.draw(at: .zero)
            if english {   // top left: US, over the British flag
                let half = NSBezierPath()
                half.move(to: .zero); half.line(to: NSPoint(x: 0, y: size.height)); half.line(to: NSPoint(x: size.width, y: size.height)); half.close()
                half.addClip()
                NSAttributedString(string: "🇺🇸", attributes: attributes).draw(at: .zero)
            }
            return true
        }
        let r = NSRect(x: 1.5, y: (size.height - 11) / 2, width: size.width - 3, height: 11)
        NSBezierPath(roundedRect: r, xRadius: 1.5, yRadius: 1.5).addClip()
        let stripe: CGFloat = 1, half = (r.height - stripe) / 2
        for (color, y, h) in [(0xDA291C, r.minY, half), (0xFFFFFF, r.minY + half, stripe), (0x009639, r.minY + half + stripe, half)] {
            NSColor(srgbRed: CGFloat(color >> 16) / 255, green: CGFloat(color >> 8 & 255) / 255, blue: CGFloat(color & 255) / 255, alpha: 1).setFill()
            NSRect(x: r.minX, y: y, width: r.width, height: h).fill()
        }
        return true
    }
}

/// the AURA icon in one colour (Я R between two arrows), a template image: follows the light/dark menu bar
func markImage(off: Bool) -> NSImage {
    let img = NSImage(size: NSSize(width: 18, height: 18), flipped: false) { _ in
        let c = NSGraphicsContext.current!.cgContext
        c.setAlpha(off ? offAlpha : 1)
        NSColor.black.setFill(); NSColor.black.setStroke()
        let font = NSFont.systemFont(ofSize: 10, weight: .heavy)
        let attrs: [NSAttributedString.Key: Any] = [.font: font, .foregroundColor: NSColor.black]
        let y = 9 - font.capHeight / 2 + font.descender
        ("R" as NSString).draw(at: NSPoint(x: 9.6, y: y), withAttributes: attrs)
        c.saveGState()   // Я is the mirrored R, as in the app icon
        c.translateBy(x: 8.4, y: 0); c.scaleBy(x: -1, y: 1)
        ("R" as NSString).draw(at: NSPoint(x: 0, y: y), withAttributes: attrs)
        c.restoreGState()
        for (from, ctrl, to, head) in [
            (NSPoint(x: 3, y: 14.6), NSPoint(x: 8.5, y: 18), NSPoint(x: 13.6, y: 15.2),
             [NSPoint(x: 16.4, y: 13.6), NSPoint(x: 12.4, y: 13.4), NSPoint(x: 14.5, y: 17.1)]),
            (NSPoint(x: 15, y: 3.4), NSPoint(x: 9.5, y: 0), NSPoint(x: 4.4, y: 2.8),
             [NSPoint(x: 1.6, y: 4.4), NSPoint(x: 5.6, y: 4.6), NSPoint(x: 3.5, y: 0.9)])] {
            let arc = NSBezierPath()
            arc.move(to: from); arc.curve(to: to, controlPoint1: ctrl, controlPoint2: ctrl)
            arc.lineWidth = 1.5; arc.lineCapStyle = .round
            arc.stroke()
            let tip = NSBezierPath()
            tip.move(to: head[0]); tip.line(to: head[1]); tip.line(to: head[2]); tip.close()
            tip.fill()
        }
        return true
    }
    img.isTemplate = true
    return img
}

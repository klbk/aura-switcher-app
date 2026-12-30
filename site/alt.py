"""«Punto Switcher alternative» landing pages: static HTML per language (no JS), built by build.py.
Facts come from the comparison table on the main page (official pages of the products, December 2026) — change both together.
Add a language: one entry in PAGES (+ the three hreflang lines are generated from it)."""
import html, json, re

BASE = "https://klbk.github.io/aura-switcher/"
DL_MAC = "https://github.com/klbk/aura-switcher/releases/latest/download/AURA-Switcher-mac.zip"
STORE = "https://apps.microsoft.com/detail/9PP3MK8CFCJK"
GH = "https://github.com/klbk/aura-switcher-app"
DONATE = "https://donatello.to/aura-switcher"
# ✓ / ✕ / — markers in the table cells
Y, N, D = '<span class="yes">✓</span>', '<span class="no">✕</span>', '<span class="no">—</span>'

_PUNTO = {
  "uk": {
    "slug": "analog-punto-switcher", "name": "Українська", "home": "Головна",
    "title": "Аналог Punto Switcher для Mac і Windows — безкоштовно, з відкритим кодом | AURA Switcher",
    "desc": "Шукаєте аналог Punto Switcher? AURA Switcher виправляє текст, набраний не в тій розкладці, після пробілу. Безкоштовно, відкритий код, Mac і Windows, українська з апострофом і ґ.",
    "h1": "Аналог Punto Switcher для Mac і Windows",
    "lead": "AURA Switcher робить те саме, що Punto Switcher: набрали «ghbdsn» замість «привіт» — після пробілу слово виправиться, а розкладка перемкнеться. Безкоштовно, з відкритим кодом і без надсилання статистики.",
    "badge": "Безкоштовно · відкритий код · без реєстрації",
    "dlMac": "Завантажити для Mac", "dlWin": "Для Windows · Microsoft Store", "exe": "Без Store:",
    "whyH": "Чим AURA схожа на Punto Switcher",
    "why": [("Автовиправлення після пробілу", "Слово, набране не тією розкладкою, стає правильним, а розкладка перемикається сама."),
            ("Виправлення клавішею", "Двічі натисніть Shift — і останнє слово чи виділений текст перекладеться в іншу розкладку."),
            ("Винятки для програм", "У терміналі чи грі AURA можна вимкнути, а для окремої програми задати свою мову.")],
    "diffH": "Чим AURA відрізняється",
    "diff": [("Відкритий код", "Код під GPL-3.0 на GitHub: кожен може перевірити, що робить програма. У Punto Switcher код закритий."),
             ("Нічого не надсилає", "AURA виходить в інтернет лише коли ви самі натиснули «Перевірити оновлення» або ввімкнули перевірку раз на тиждень (типово вимкнено). Punto Switcher, за його сторінкою, надсилає статистику використання."),
             ("Українська як слід", "Автовиправлення української, апостроф («мясо» → «мʼясо») і літера ґ («грунт» → «ґрунт») — за вашим вибором у налаштуваннях. Punto Switcher працює з англійською та російською."),
             ("49 мов", "Усі розкладки вашої системи, а не лише англійська і російська."),
             ("Mac і Windows", "macOS 13 і новіші та Windows 10/11, на Windows — ще й через Microsoft Store.")],
    "cmpH": "AURA Switcher і Punto Switcher: порівняння",
    "cmpCols": ("AURA Switcher", "Punto Switcher"),
    "cmpRows": [("macOS", "13+", Y), ("Windows", "10, 11 · Microsoft Store", Y),
                ("Автовиправлення", Y, Y), ("Виправити слово чи виділене клавішею", "⇧⇧", "Shift+Break"),
                ("Автовиправлення української", Y, D), ("Мови", "49", "EN, RU"),
                ("Правила для програм і винятки", Y, D),
                ("Мережа і дані", "Мережа лише для оновлень за вашим натиском", "Надсилає статистику"),
                ("Відкритий код", "GPL-3.0", N), ("Ціна", "Безкоштовно", "Безкоштовно для особистого")],
    "cmpNote": "За офіційними сторінками програм, грудень 2026. «—» — там не вказано. Назви — торгові марки їхніх власників. Порівняння з іншими перемикачами — на <a href=\"{home}\">головній</a>.",
    "stepsH": "Як перейти за хвилину",
    "steps": [("Завантажте", "Розпакуйте архів. На Mac перетягніть AURA у «Програми», на Windows запустіть AURA.exe або встановіть із Microsoft Store."),
              ("Дозвольте", "На Mac: Системні параметри → Конфіденційність і безпека → Універсальний доступ і Моніторинг введення → AURA."),
              ("Пишіть", "Код мови з'явиться вгорі (Mac) або в треї (Windows). Далі AURA працює сама.")],
    "faqH": "Часті питання",
    "faq": [("Чи є аналог Punto Switcher для Mac?", "Так. AURA Switcher працює на macOS 13 і новіших та на Windows 10/11, безкоштовно."),
            ("Чи безкоштовна AURA?", "Так, безкоштовна, без реклами й реєстрації. Код відкритий (GPL-3.0). Підтримати автора можна добровільно, це нічого не відкриває."),
            ("Чи надсилає AURA мій текст кудись?", "Ні. Набраний текст не зберігається, не пишеться в журнали й нікуди не надсилається. В інтернет AURA виходить лише тоді, коли ви натискаєте «Перевірити оновлення…» або самі ввімкнули перевірку раз на тиждень (типово вимкнено)."),
            ("Чи є апостроф і літера ґ?", "Так, якщо ввімкнути в меню → «Налаштування». Типово вимкнено. AURA перевіряє слово за словником: «мясо» → «мʼясо», «грунт» → «ґрунт».")],
    "ctaH": "Спробуйте AURA сьогодні", "ctaP": "Безкоштовна бета для macOS і Windows.",
    "made": "Зроблено в Україні", "foot": "AURA — щоб думати про текст, а не про розкладку.", "donate": "Підтримати",
  },
  "en": {
    "slug": "punto-switcher-alternative", "name": "English", "home": "Home",
    "title": "Punto Switcher alternative for Mac and Windows: free and open source | AURA Switcher",
    "desc": "Looking for a Punto Switcher alternative? AURA Switcher fixes text typed in the wrong keyboard layout right after Space. Free, open source, Mac and Windows, Ukrainian with apostrophe and ґ.",
    "h1": "A Punto Switcher alternative for Mac and Windows",
    "lead": "AURA Switcher does what Punto Switcher does: type “ghbdsn” instead of “привіт” and the word is fixed after Space, with the layout switched. Free, open source, and it sends no usage statistics.",
    "badge": "Free · open source · no sign-up",
    "dlMac": "Download for Mac", "dlWin": "For Windows · Microsoft Store", "exe": "Without the Store:",
    "whyH": "What AURA has in common with Punto Switcher",
    "why": [("Auto-correction after Space", "A word typed in the wrong layout is fixed and the layout switches by itself."),
            ("Fix by key", "Press Shift twice: the last word or the selected text is converted to the other layout."),
            ("App exceptions", "Turn AURA off in a terminal or a game, or set a language for a single app.")],
    "diffH": "How AURA is different",
    "diff": [("Open source", "The code is GPL-3.0 on GitHub, so anyone can check what the program does. Punto Switcher is closed source."),
             ("Sends nothing", "AURA goes online only when you click “Check for updates” or have turned on the weekly check (off by default). According to its own page, Punto Switcher sends usage statistics."),
             ("Ukrainian done properly", "Ukrainian auto-correction, the apostrophe («мясо» → «мʼясо») and ґ («грунт» → «ґрунт»), switched on in Settings. Punto Switcher covers English and Russian."),
             ("49 languages", "Every layout your system has, not only English and Russian."),
             ("Mac and Windows", "macOS 13 or later and Windows 10/11, on Windows also through the Microsoft Store.")],
    "cmpH": "AURA Switcher vs Punto Switcher",
    "cmpCols": ("AURA Switcher", "Punto Switcher"),
    "cmpRows": [("macOS", "13+", Y), ("Windows", "10, 11 · Microsoft Store", Y),
                ("Auto-correction", Y, Y), ("Fix a word or selection by key", "⇧⇧", "Shift+Break"),
                ("Ukrainian auto-correction", Y, D), ("Languages", "49", "EN, RU"),
                ("Per-app rules and exclusions", Y, D),
                ("Network and data", "Network only for updates you ask for", "Sends usage statistics"),
                ("Open source", "GPL-3.0", N), ("Price", "Free", "Free for personal use")],
    "cmpNote": "From the products’ official pages, December 2026. “—” means not stated there. Names are trademarks of their owners. A comparison with other switchers is on the <a href=\"{home}\">home page</a>.",
    "stepsH": "Switching takes a minute",
    "steps": [("Download", "Unzip the archive. On Mac drag AURA into Applications; on Windows run AURA.exe or install it from the Microsoft Store."),
              ("Allow", "On Mac: System Settings → Privacy & Security → Accessibility and Input Monitoring → AURA."),
              ("Type", "The language code appears at the top (Mac) or in the tray (Windows). AURA does the rest.")],
    "faqH": "FAQ",
    "faq": [("Is there a Punto Switcher alternative for Mac?", "Yes. AURA Switcher runs on macOS 13 or later and Windows 10/11, free of charge."),
            ("Is AURA free?", "Yes: free, no ads, no sign-up. The code is open (GPL-3.0). Supporting the author is voluntary and unlocks nothing."),
            ("Does AURA send my text anywhere?", "No. Typed text is never stored, logged or sent anywhere. AURA goes online only when you click “Check for updates…” or have turned on the weekly check (off by default)."),
            ("Does it add the Ukrainian apostrophe and ґ?", "Yes, if you turn it on in Menu → Settings. Both are off by default. AURA checks the word against the dictionary: «мясо» → «мʼясо», «грунт» → «ґрунт».")],
    "ctaH": "Try AURA today", "ctaP": "A free beta for macOS and Windows.",
    "made": "Made in Ukraine", "foot": "AURA: think about the text, not the layout.", "donate": "Support",
  },
  # Russian: one landing at /ru/, reachable from search only (no link from the main page or its language picker)
  "ru": {
    "slug": "", "name": "Русский", "home": "Главная",
    "title": "Аналог Punto Switcher для Mac и Windows — бесплатно, с открытым кодом | AURA Switcher",
    "desc": "Набрали «ghbdtn» вместо «привет»? AURA Switcher исправит после пробела и переключит раскладку. Бесплатный переключатель раскладки с открытым кодом для Mac и Windows.",
    "h1": "Аналог Punto Switcher для Mac и Windows",
    "lead": "AURA Switcher — автоматический переключатель раскладки: набрали «ghbdtn» вместо «привет» — после пробела слово исправится, а раскладка переключится. Бесплатно, с открытым кодом и без отправки статистики.",
    "badge": "Бесплатно · открытый код · без регистрации",
    "dlMac": "Скачать для Mac", "dlWin": "Для Windows · Microsoft Store", "exe": "Без Store:",
    "whyH": "Чем AURA похожа на Punto Switcher",
    "why": [("Автоисправление после пробела", "Слово, набранное не в той раскладке, становится правильным, а раскладка переключается сама."),
            ("Исправление клавишей", "Дважды нажмите Shift — последнее слово или выделенный текст переведётся в другую раскладку."),
            ("Исключения для программ", "В терминале или игре AURA можно выключить, а отдельной программе задать свой язык.")],
    "diffH": "Чем AURA отличается",
    "diff": [("Открытый код", "Код под GPL-3.0 на GitHub: каждый может проверить, что делает программа. У Punto Switcher код закрыт."),
             ("Ничего не отправляет", "AURA выходит в интернет, только когда вы сами нажали «Проверить обновления» или включили проверку раз в неделю (по умолчанию выключена). Punto Switcher, согласно его странице, отправляет статистику использования."),
             ("49 языков", "Все раскладки вашей системы, а не только английская и русская."),
             ("Mac и Windows", "macOS 13 и новее и Windows 10/11, на Windows — ещё и через Microsoft Store.")],
    "cmpH": "AURA Switcher и Punto Switcher: сравнение",
    "cmpCols": ("AURA Switcher", "Punto Switcher"),
    "cmpRows": [("macOS", "13+", Y), ("Windows", "10, 11 · Microsoft Store", Y),
                ("Автоисправление", Y, Y), ("Исправить слово или выделенное клавишей", "⇧⇧", "Shift+Break"),
                ("Языки", "49", "EN, RU"), ("Правила для программ и исключения", Y, D),
                ("Сеть и данные", "Сеть только для обновлений по вашему запросу", "Отправляет статистику"),
                ("Открытый код", "GPL-3.0", N), ("Цена", "Бесплатно", "Бесплатно для личного")],
    "cmpNote": "По официальным страницам программ, декабрь 2026. «—» — там не указано. Названия — торговые марки их владельцев.",
    "stepsH": "Как перейти за минуту",
    "steps": [("Скачайте", "Распакуйте архив. На Mac перетащите AURA в «Программы», на Windows запустите AURA.exe или установите из Microsoft Store."),
              ("Разрешите", "На Mac: Системные настройки → Конфиденциальность и безопасность → Универсальный доступ и Мониторинг ввода → AURA."),
              ("Пишите", "Код языка появится вверху (Mac) или в трее (Windows). Дальше AURA работает сама.")],
    "faqH": "Частые вопросы",
    "faq": [("Есть ли аналог Punto Switcher для Mac?", "Да. AURA Switcher работает на macOS 13 и новее и на Windows 10/11, бесплатно."),
            ("Бесплатна ли AURA?", "Да, без рекламы и регистрации. Код открыт (GPL-3.0). Поддержать автора можно добровольно, это ничего не открывает."),
            ("Отправляет ли AURA мой текст куда-нибудь?", "Нет. Набранный текст не сохраняется, не пишется в журналы и никуда не отправляется.")],
    "ctaH": "Попробуйте AURA сегодня", "ctaP": "Бесплатная бета для macOS и Windows.",
    "made": "Сделано в Украине", "foot": "AURA — чтобы думать о тексте, а не о раскладке.", "donate": "Поддержать",
    "helpText": "Уже набрали не в той раскладке? Переведите текст онлайн →",
  },
}

from alt_caramba import CARAMBA
from alt_more import EVERYLANG, MAHOU, LANGSWITCHER, BOOMKEY
PAGES = {"punto": _PUNTO, "caramba": CARAMBA, "everylang": EVERYLANG, "mahou": MAHOU, "langswitcher": LANGSWITCHER, "boomkey": BOOMKEY}   # competitor -> language -> texts
NAMES = {"punto": "Punto Switcher", "caramba": "Caramba Switcher", "everylang": "EveryLang", "mahou": "Mahou", "langswitcher": "Lang Switcher", "boomkey": "Boomkey"}
OTHER = {"uk": "Порівняйте також:", "en": "Also compare:"}

def url(comp, lang):
    slug = PAGES[comp][lang]["slug"]
    return f"{BASE}{lang}/{slug}/" if slug else f"{BASE}{lang}/"

def cells(a, b): return f"<td>{a}</td><td>{b}</td>"

def render(comp, lang, css):
    p, e = PAGES[comp][lang], html.escape
    canonical = url(comp, lang)
    home = f"{BASE}{lang}/"
    hreflang = "".join(f'<link rel="alternate" hreflang="{l}" href="{url(comp, l)}">' for l in PAGES[comp]) + f'<link rel="alternate" hreflang="x-default" href="{url(comp, "en")}">'
    cards = lambda items: "".join(f'<div class="card"><h3>{e(h)}</h3><p>{t}</p></div>' for h, t in items)
    rows = "".join(f"<tr><th>{e(r[0])}</th>{cells(r[1], r[2])}</tr>" for r in p["cmpRows"])
    steps = "".join(f'<div class="card"><h3>{i}. {e(h)}</h3><p>{e(t)}</p></div>' for i, (h, t) in enumerate(p["steps"], 1))
    faq = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in p["faq"])
    ld = [{"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": lang,
           "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]},
          {"@context": "https://schema.org", "@type": "SoftwareApplication", "name": "AURA Switcher", "url": canonical, "inLanguage": lang,
           "description": p["desc"], "applicationCategory": "UtilitiesApplication", "operatingSystem": "macOS 13+, Windows 10/11",
           "downloadUrl": "https://github.com/klbk/aura-switcher/releases/latest", "license": "https://www.gnu.org/licenses/gpl-3.0.html",
           "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}}]
    others = " · ".join(f'<a href="{url(c, lang)}">{NAMES[c]}</a>' for c in PAGES if c != comp and lang in PAGES[c])
    up = "../../" if p["slug"] else "../"
    also = f'<p class="cmpnote">{OTHER[lang]} {others}</p>' if lang in OTHER else f'<p class="cmpnote"><a href="ne-ta-raskladka/">{e(p["helpText"])}</a></p>'
    ldjs = "".join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False).replace("</", "<\\/") + "</script>" for x in ld)
    extra = ("body{overflow-x:hidden} .page{padding:72px 0 0} .page h1{font-size:clamp(34px,5.5vw,60px);max-width:860px;margin:20px auto 0;text-align:center}"
             " .lead{max-width:720px;margin:20px auto 28px;text-align:center;color:var(--muted);font-size:18px} .center{text-align:center}"
             " .cards3{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px} .cmp table{min-width:520px}"
             " .page .h2{margin-top:76px}")
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["title"])}</title><meta name="description" content="{e(p["desc"])}">
<link rel="icon" href="{up}icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{up}apple-touch-icon.png">
<link rel="canonical" href="{canonical}">{hreflang}
<meta property="og:type" content="website"><meta property="og:url" content="{canonical}"><meta property="og:title" content="{e(p["title"])}"><meta property="og:description" content="{e(p["desc"])}">
<meta property="og:image" content="{BASE}og.jpg"><meta name="twitter:card" content="summary_large_image">
{ldjs}
<style>{css}{extra}</style>
</head>
<body>
<div class="aurora"><i></i><i></i><i></i></div>
<nav><div class="wrap">
  <a class="brand" href="{home}"><img src="{up}icon.svg" alt="">AURA Switcher</a>
  <div class="navr"><a class="btn ghost sm" href="{home}">{e(p["home"])}</a><a class="btn light sm" href="{DL_MAC}">{e(p["dlMac"])}</a></div>
</div></nav>
<main class="page"><div class="wrap">
  <div class="center"><span class="badge"><b></b>{e(p["badge"])}</span></div>
  <h1>{e(p["h1"])}</h1>
  <p class="lead">{e(p["lead"])}</p>
  <div class="cta"><a class="btn light" href="{DL_MAC}">{e(p["dlMac"])}</a><a class="btn ghost" href="{STORE}" target="_blank" rel="noopener">⊞ {e(p["dlWin"])}</a></div>
  <h2 class="h2">{e(p["whyH"])}</h2><div class="cards3">{cards(p["why"])}</div>
  <h2 class="h2">{e(p["diffH"])}</h2><div class="cards3">{cards(p["diff"])}</div>
  <h2 class="h2">{e(p["cmpH"])}</h2>
  <div class="cmp"><table><thead><tr><th></th><th>{e(p["cmpCols"][0])}</th><th>{e(p["cmpCols"][1])}</th></tr></thead><tbody>{rows}</tbody></table></div>
  <p class="cmpnote">{p["cmpNote"].format(home=home)}</p>
  <h2 class="h2">{e(p["stepsH"])}</h2><div class="cards3">{steps}</div>
  <h2 class="h2">{e(p["faqH"])}</h2><div class="safe">{faq}</div>
  {also}
  <div class="final"><h2>{e(p["ctaH"])}</h2><p>{e(p["ctaP"])}</p>
    <div class="cta"><a class="btn light" href="{DL_MAC}">{e(p["dlMac"])}</a><a class="btn ghost" href="{STORE}" target="_blank" rel="noopener">⊞ {e(p["dlWin"])}</a><a class="btn coffee" href="{DONATE}" target="_blank" rel="noopener">☕ {e(p["donate"])}</a></div>
    <p class="arm">{e(p["exe"])} <a href="https://github.com/klbk/aura-switcher/releases/latest/download/AURA-Switcher-windows-x64.exe">x64</a> · <a href="https://github.com/klbk/aura-switcher/releases/latest/download/AURA-Switcher-windows-arm64.exe">ARM64</a></p>
  </div>
</div></main>
<footer><div class="wrap"><div><strong>{e(p["made"])}</strong></div>
  <div>{e(p["foot"])} · <a href="{home}">AURA Switcher</a> · <a href="{GH}" target="_blank" rel="noopener">GitHub</a> · <a href="{BASE}privacy/">Privacy</a></div></div></footer>
{COUNTER}
</body>
</html>
"""

# visits, and clicks on the download links as events (download-mac, download-store, download-win-x64, download-win-arm64)
COUNTER = '''<script data-goatcounter="https://aura-switcher.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script>document.addEventListener("click", e => {
  const a = e.target.closest("a[href]"), h = a ? a.href : "";
  const t = /AURA-Switcher-mac\\.zip$/.test(h) ? "mac" : /apps\\.microsoft\\.com\\/detail\\/9PP3MK8CFCJK/.test(h) ? "store" : (h.match(/AURA-Switcher-windows-(x64|arm64)\\.exe$/) || [])[1];
  if (t && window.goatcounter && goatcounter.count) goatcounter.count({ path: "download-" + (/64$/.test(t) ? "win-" + t : t), title: "download " + t, event: true });
});</script>'''

def build(out, src_dir):
    """Write /<lang>/<slug>/index.html for every competitor and language; return {competitor: {lang: url}} (for the sitemap)."""
    css = re.search(r"<style>(.*?)</style>", (src_dir / "index.html").read_text(), re.S).group(1)
    for comp, langs in PAGES.items():
        for lang, p in langs.items():
            d = out / lang / p["slug"]; d.mkdir(parents=True, exist_ok=True)
            (d / "index.html").write_text(render(comp, lang, css))
    return {c: {l: url(c, l) for l in PAGES[c]} for c in PAGES}

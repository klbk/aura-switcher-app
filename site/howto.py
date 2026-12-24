"""«Typed in the wrong layout» help pages (uk, en): static HTML with a small in-browser converter, built by build.py."""
import html, json
from alt import BASE, DL_MAC, STORE, GH, COUNTER

PAGES = {
  "uk": {
    "slug": "ne-ta-rozkladka", "home": "Головна",
    "title": "Набрали текст не в тій розкладці? Як виправити на Mac і Windows | AURA Switcher",
    "desc": "ghbdsn замість «привіт»: перетворіть текст тут же, без передруку, і дізнайтеся, як виправляти розкладку на Mac і Windows автоматично.",
    "h1": "Набрали текст не в тій розкладці?",
    "lead": "Вставте «ghbdsn» — отримайте «привіт». Працює в обидва боки, прямо у браузері: текст нікуди не надсилається.",
    "in": "Ваш текст", "out": "Результат", "copy": "Копіювати", "copied": "Скопійовано", "langs": [("uk", "Українська ⇄ English")],
    "sec": [("Як виправити вже набраний текст", "Скопіюйте його у поле вище і заберіть результат. Або встановіть AURA: виділіть текст і двічі натисніть Shift — він перетвориться на місці, в будь-якій програмі."),
            ("Щоб не виправляти щоразу", "AURA Switcher — безкоштовний автоперемикач розкладки з відкритим кодом: помічає слово не в тій розкладці, виправляє його після пробілу і перемикає мову. Працює на macOS 13+ і Windows 10/11."),
            ("Як перемкнути розкладку вручну", "Windows: Win + Пробіл або Alt + Shift. Mac: Control + Пробіл або клавіша 🌐 (залежить від налаштувань клавіатури).")],
    "faqH": "Часті питання",
    "faq": [("Чому замість слів виходять незрозумілі літери?", "Увімкнена інша розкладка: клавіші ті самі, а букви різні. Тому «привіт» в англійській розкладці стає «ghbdsn»."),
            ("Чи можна це виправити без передруку?", "Так: конвертером на цій сторінці або подвійним Shift в AURA Switcher."),
            ("Чи бачить хтось мій текст у конвертері?", "Ні, перетворення відбувається у вашому браузері, текст нікуди не надсилається.")],
    "dlMac": "Завантажити для Mac", "dlWin": "Для Windows · Microsoft Store", "made": "Зроблено в Україні",
  },
  "en": {
    "slug": "wrong-keyboard-layout", "home": "Home",
    "title": "Typed in the wrong keyboard layout? Fix it on Mac and Windows | AURA Switcher",
    "desc": "ghbdsn instead of привіт, ghbdtn instead of привет, or руддщ instead of hello: convert the text right here, or fix the layout automatically on Mac and Windows.",
    "h1": "Typed in the wrong keyboard layout?",
    "lead": "Paste “ghbdsn” and get “привіт”, or paste “руддщ” and get “hello”. It runs in your browser: the text is not sent anywhere.",
    "in": "Your text", "out": "Result", "copy": "Copy", "copied": "Copied", "langs": [("uk", "Ukrainian ⇄ English"), ("ru", "Russian ⇄ English")],
    "sec": [("Fix text you have already typed", "Paste it above and take the result. Or install AURA: select the text and press Shift twice, and it is converted in place, in any app."),
            ("Stop fixing it by hand", "AURA Switcher is a free, open-source layout switcher: it notices a word typed in the wrong layout, fixes it after Space and switches the language. macOS 13+ and Windows 10/11."),
            ("Switch the layout manually", "Windows: Win + Space or Alt + Shift. Mac: Control + Space or the 🌐 key (depends on your keyboard settings).")],
    "faqH": "FAQ",
    "faq": [("Why do I get gibberish instead of words?", "Another layout is on: the keys are the same, the letters are not. So «привіт» typed on the English layout becomes “ghbdsn”."),
            ("Can I fix it without retyping?", "Yes: with the converter on this page, or with a double Shift in AURA Switcher."),
            ("Can anyone see the text I paste here?", "No. It is converted in your browser and is not sent anywhere.")],
    "dlMac": "Download for Mac", "dlWin": "For Windows · Microsoft Store", "made": "Made in Ukraine",
  },
  "ru": {
    "slug": "ne-ta-raskladka", "home": "Главная",
    "title": "Набрали текст не в той раскладке? Как исправить на Mac и Windows | AURA Switcher",
    "desc": "ghbdtn вместо «привет»: переведите текст прямо здесь, без перепечатки, и узнайте, как исправлять раскладку на Mac и Windows автоматически.",
    "h1": "Набрали текст не в той раскладке?",
    "lead": "Вставьте «ghbdtn» — получите «привет». Работает в обе стороны, прямо в браузере: текст никуда не отправляется.",
    "example": ("ghbdtn", "привет"),
    "in": "Ваш текст", "out": "Результат", "copy": "Копировать", "copied": "Скопировано", "langs": [("ru", "Русская ⇄ English"), ("uk", "Украинская ⇄ English")],
    "sec": [("Как исправить уже набранный текст", "Скопируйте его в поле выше и заберите результат. Или установите AURA: выделите текст и дважды нажмите Shift — он преобразуется на месте, в любой программе."),
            ("Чтобы не исправлять каждый раз", "AURA Switcher — бесплатный переключатель раскладки с открытым кодом: замечает слово не в той раскладке, исправляет его после пробела и переключает язык. Работает на macOS 13+ и Windows 10/11."),
            ("Как переключить раскладку вручную", "Windows: Win + Пробел или Alt + Shift. Mac: Control + Пробел или клавиша 🌐 (зависит от настроек клавиатуры).")],
    "faqH": "Частые вопросы",
    "faq": [("Почему вместо слов получаются непонятные буквы?", "Включена другая раскладка: клавиши те же, а буквы разные. Поэтому «привет» в английской раскладке превращается в «ghbdtn»."),
            ("Можно ли исправить это без перепечатки?", "Да: конвертером на этой странице или двойным Shift в AURA Switcher."),
            ("Видит ли кто-то мой текст в конвертере?", "Нет, преобразование происходит в вашем браузере, текст никуда не отправляется.")],
    "dlMac": "Скачать для Mac", "dlWin": "Для Windows · Microsoft Store", "made": "Сделано в Украине",
  },
}

# the standard Windows layouts, key by key: unshifted keys, then shifted ones
JS = """const EN='qwertyuiop[]asdfghjkl;\\'zxcvbnm,./QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>?';
const CY={uk:'йцукенгшщзхїфівапролджєячсмитьбю.ЙЦУКЕНГШЩЗХЇФІВАПРОЛДЖЄЯЧСМИТЬБЮ,',ru:'йцукенгшщзхъфывапролджэячсмитьбю.ЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,'};
const $=id=>document.getElementById(id);
function run(){const s=$('src').value,c=CY[$('lang').value],[a,b]=/[\\u0400-\\u04ff]/.test(s)?[c,EN]:[EN,c];
$('res').value=[...s].map(x=>{const i=a.indexOf(x);return i<0?x:b[i]}).join('')}
$('src').oninput=$('lang').onchange=run;
$('copy').onclick=async e=>{const t=e.target.textContent;await navigator.clipboard.writeText($('res').value);e.target.textContent=e.target.dataset.done;setTimeout(()=>e.target.textContent=t,1500)};"""

def url(lang): return f"{BASE}{lang}/{PAGES[lang]['slug']}/"

def render(lang, css):
    p, e = PAGES[lang], html.escape
    canonical, home = url(lang), f"{BASE}{lang}/"
    hreflang = "".join(f'<link rel="alternate" hreflang="{l}" href="{url(l)}">' for l in PAGES) + f'<link rel="alternate" hreflang="x-default" href="{url("en")}">'
    ld = {"@context": "https://schema.org", "@type": "FAQPage", "inLanguage": lang,
          "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]}
    ldjs = '<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False).replace("</", "<\\/") + "</script>"
    ex_in, ex_out = p.get("example", ("ghbdsn", "привіт"))
    opts = "".join(f'<option value="{k}">{e(v)}</option>' for k, v in p["langs"])
    cards = "".join(f'<div class="card"><h3>{e(h)}</h3><p>{e(t)}</p></div>' for h, t in p["sec"])
    faq = "".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q, a in p["faq"])
    extra = ("body{overflow-x:hidden} .page{padding:56px 0 40px} .page h1{font-size:clamp(32px,5vw,54px);max-width:860px;margin:0 auto;text-align:center}"
             " .lead{max-width:720px;margin:18px auto 24px;text-align:center;color:var(--muted);font-size:18px}"
             " .conv{max-width:720px;margin:0 auto;display:grid;gap:10px} .conv textarea,.conv select{font:inherit;color:var(--text);background:#12141f;border:1px solid var(--line);border-radius:12px;padding:12px}"
             " .conv textarea{min-height:110px;resize:vertical} .conv select{justify-self:center} .conv button{justify-self:end;cursor:pointer;color:var(--text)}"
             " .cards3{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin-top:56px} .page .h2{margin-top:64px}")
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["title"])}</title><meta name="description" content="{e(p["desc"])}">
<link rel="icon" href="../../icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="../../apple-touch-icon.png">
<link rel="canonical" href="{canonical}">{hreflang}
<meta property="og:type" content="website"><meta property="og:url" content="{canonical}"><meta property="og:title" content="{e(p["title"])}"><meta property="og:description" content="{e(p["desc"])}">
<meta property="og:image" content="{BASE}og.jpg"><meta name="twitter:card" content="summary_large_image">
{ldjs}
<style>{css}{extra}</style>
</head>
<body>
<nav><div class="wrap">
  <a class="brand" href="{home}"><img src="../../icon.svg" alt="">AURA Switcher</a>
  <div class="navr"><a class="btn ghost sm" href="{home}">{e(p["home"])}</a><a class="btn light sm" href="{DL_MAC}">{e(p["dlMac"])}</a></div>
</div></nav>
<main class="page"><div class="wrap">
  <h1>{e(p["h1"])}</h1>
  <p class="lead">{e(p["lead"])}</p>
  <div class="conv">
    <select id="lang" aria-label="{e(p["in"])}"{' hidden' if len(p["langs"]) < 2 else ''}>{opts}</select>
    <textarea id="src" placeholder="{e(p["in"])}" aria-label="{e(p["in"])}" autocomplete="off" spellcheck="false">{ex_in}</textarea>
    <textarea id="res" aria-label="{e(p["out"])}" readonly>{ex_out}</textarea>
    <button class="btn ghost sm" id="copy" data-done="{e(p["copied"])}">{e(p["copy"])}</button>
  </div>
  <div class="cards3">{cards}</div>
  <div class="cta" style="margin-top:28px"><a class="btn light" href="{DL_MAC}">{e(p["dlMac"])}</a><a class="btn ghost" href="{STORE}" target="_blank" rel="noopener">⊞ {e(p["dlWin"])}</a></div>
  <h2 class="h2">{e(p["faqH"])}</h2><div class="safe">{faq}</div>
</div></main>
<footer><div class="wrap"><div><strong>{e(p["made"])}</strong></div>
  <div><a href="{home}">AURA Switcher</a> · <a href="{GH}" target="_blank" rel="noopener">GitHub</a> · <a href="{BASE}privacy/">Privacy</a></div></div></footer>
<script>{JS}</script>
{COUNTER}
</body>
</html>
"""

def build(out, css):
    for lang, p in PAGES.items():
        d = out / lang / p["slug"]; d.mkdir(parents=True, exist_ok=True)
        (d / "index.html").write_text(render(lang, css))
    return {l: url(l) for l in PAGES}

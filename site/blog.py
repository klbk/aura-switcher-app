"""Blog: /<lang>/blog/ (list of posts) and one static page per post, built by build.py.
Competitor facts: the makers' own pages, checked 25.12.2026 — re-check them when editing a post.
Add a post: one entry in POSTS (newest first) with the same keys."""
import html, json, re
from alt import BASE, STORE, GH, COUNTER, DL_MAC, url as alt_url

A2 = "https://alternativeto.net/software/aura-switcher/about/"
EXE = "https://github.com/klbk/aura-switcher/releases/latest"

UI = {
  "uk": {"blog": "Блог", "title": "Блог AURA Switcher", "lead": "Про перемикачі розкладки, AURA і те, як з нею працювати.",
         "home": "Головна", "all": "← Усі статті", "dl": "Завантажити для Mac", "made": "Зроблено в Україні", "other": "en", "otherName": "English",
         "ask": "Є питання або ідея?", "write": "Напишіть нам"},
  "en": {"blog": "Blog", "title": "AURA Switcher blog", "lead": "About layout switchers, AURA and how to use it.",
         "home": "Home", "all": "← All posts", "dl": "Download for Mac", "made": "Made in Ukraine", "other": "uk", "otherName": "Українська",
         "ask": "Have a question or an idea?", "write": "Write to us"},
}

def a(href, text): return f'<a href="{href}">{text}</a>'
def table(head, rows):
    return ('<div class="cmp"><table><thead><tr>' + "".join(f"<th>{c}</th>" for c in head) + "</tr></thead><tbody>"
            + "".join(f"<tr><th>{r[0]}</th>" + "".join(f"<td>{c}</td>" for c in r[1:]) + "</tr>" for r in rows) + "</tbody></table></div>")

def _punto(lang):
    more = lambda c: a(alt_url(c, lang), "Докладне порівняння з AURA" if lang == "uk" else "Detailed comparison with AURA")
    if lang == "uk":
        return f"""
<p>Punto Switcher багато років був першим, що радили тим, хто пише двома мовами. Сьогодні є з чого вибирати. Ми робимо один із таких перемикачів, AURA Switcher, тож майте це на увазі: нижче чесно написано і про те, де інші сильніші.</p>
<h2>На що дивитися</h2>
<ul>
<li><b>Ваша система.</b> Частина програм є лише для Mac або лише для Windows.</li>
<li><b>Ваші мови.</b> Багато перемикачів розраховані на пару «англійська і російська». Про українську багато з них не пишуть або мають її в беті.</li>
<li><b>Приватність.</b> Перемикач бачить усе, що ви друкуєте. Варто знати, що він надсилає в мережу і чи можна перевірити його код.</li>
<li><b>Ціна.</b> Є безкоштовні, є з разовою оплатою, є з підпискою.</li>
<li><b>Що ще потрібно.</b> Переклад, сніпети, історія буфера чи тільки розкладка.</li>
</ul>
<h2>Коротко</h2>
{table(["", "Системи", "Ціна", "Українська", "Відкритий код"], [
  ["AURA Switcher", "Mac, Windows", "безкоштовно", "так", "так"],
  ["Punto Switcher", "Mac, Windows", "безкоштовно для особистого", "не заявлена", "ні"],
  ["Caramba Switcher", "Mac, Windows", "підписка; для Windows є безкоштовна Classic", "ні", "ні"],
  ["EveryLang", "Windows", "перемикач — у платній ліцензії", "так", "не заявлено"],
  ["Lang Switcher", "Mac", "покупки в застосунку", "не заявлена", "ні"],
  ["Boomkey", "Mac", "$14.99 разово", "у беті", "не заявлено"],
  ["Mahou", "Windows", "безкоштовно", "не заявлена", "так"]])}
<h2>Punto Switcher</h2>
<p>Програма від Яндекса для Windows і Mac, з автоперемиканням для англійської та російської. Безкоштовна для особистого некомерційного використання, код закритий. За ліцензійною угодою, надсилає анонімну статистику використання. Якщо пишете лише цими двома мовами і вас це влаштовує, міняти її не обов’язково.</p>
<p>{more("punto")}</p>
<h2>Caramba Switcher</h2>
<p>Проста програма, яка перемикає сама, для Mac і Windows. <b>Чим сильна:</b> Pro-версія ще й виправляє одруківки та ставить «ё». Pro платна (підписка на рік, є 3 дні проби), для Windows є безкоштовна Classic з базовими функціями. Працює з англійською та російською розкладками.</p>
<p>{more("caramba")}</p>
<h2>EveryLang</h2>
<p>Комбайн для Windows: переклад, перевірка правопису, історія буфера, сніпети, розпізнавання тексту й перемикач розкладки. <b>Чим сильна:</b> замінює кілька програм одразу. Без ліцензії доступні перекладач і перевірка правопису, а керування розкладкою платне.</p>
<p>{more("everylang")}</p>
<h2>Lang Switcher</h2>
<p>Застосунок для Mac з App Store. <b>Чим сильна:</b> працює й на старих macOS, від 10.15. Є покупки в застосунку: річні підписки й довічний доступ.</p>
<p>{more("langswitcher")}</p>
<h2>Boomkey</h2>
<p>Нативна програма для Mac з разовою оплатою і 7 днями проби. Виправляє подвійним Shift, автовиправлення після пробілу поки в беті. <b>Чим сильна:</b> платите один раз, є пари з арабською та івритом.</p>
<p>{more("boomkey")}</p>
<h2>Mahou</h2>
<p>Безкоштовна програма з відкритим кодом (GPL) для Windows. <b>Чим сильна:</b> багато гарячих клавіш і налаштувань, сніпети, автоперемикання за словником, який можна завантажити.</p>
<p>{more("mahou")}</p>
<h2>AURA Switcher</h2>
<p>Наша програма: безкоштовна, з відкритим кодом (GPL-3.0), для macOS 13+ і Windows 10/11. Виправляє слово після пробілу або подвійним Shift, знає 49 мов, уміє ставити український апостроф і ґ. В мережу виходить, лише коли ви самі перевіряєте оновлення.</p>
<p><b>Коли AURA не підійде:</b> вона не виправляє одруківки, не перекладає, не має сніпетів та історії буфера. На Mac потрібна macOS 13 або новіша і два дозволи в налаштуваннях. На Windows вона не бачить натискань у програмах, запущених від імені адміністратора. Це ще бета.</p>
<p>{a(f"{BASE}uk/", "Сайт AURA Switcher")} · {a(STORE, "Microsoft Store")}</p>
<h2>Інші варіанти</h2>
<p>Ще більше перемикачів є на AlternativeTo. Там же можна залишити відгук про AURA, чи подобається вона вам чи ні: {a(A2, "AURA Switcher на AlternativeTo")}.</p>
<p class="cmpnote">Дані з офіційних сторінок програм, перевірені 25 грудня 2026. «Не заявлено» означає, що на цих сторінках ми цього не знайшли. Ціни й можливості могли змінитися. Назви — торгові марки їхніх власників.</p>"""
    return f"""
<p>For years Punto Switcher was the default advice for anyone typing in two languages. Today there is more to choose from. We make one of these switchers, AURA Switcher, so keep that in mind: below we also say where others are stronger.</p>
<h2>What to look at</h2>
<ul>
<li><b>Your system.</b> Some of these are Mac only or Windows only.</li>
<li><b>Your languages.</b> Many switchers are built for the English and Russian pair. Many do not mention Ukrainian or have it in beta.</li>
<li><b>Privacy.</b> A switcher sees everything you type. Check what it sends and whether you can read its code.</li>
<li><b>Price.</b> Free, one-time payment or subscription.</li>
<li><b>What else you need.</b> Translation, snippets, clipboard history, or just the layout.</li>
</ul>
<h2>At a glance</h2>
{table(["", "Systems", "Price", "Ukrainian", "Open source"], [
  ["AURA Switcher", "Mac, Windows", "free", "yes", "yes"],
  ["Punto Switcher", "Mac, Windows", "free for personal use", "not stated", "no"],
  ["Caramba Switcher", "Mac, Windows", "subscription; free Classic for Windows", "no", "no"],
  ["EveryLang", "Windows", "switcher needs a paid licence", "yes", "not stated"],
  ["Lang Switcher", "Mac", "in-app purchases", "not stated", "no"],
  ["Boomkey", "Mac", "$14.99 once", "beta", "not stated"],
  ["Mahou", "Windows", "free", "not stated", "yes"]])}
<h2>Punto Switcher</h2>
<p>Yandex’s program for Windows and Mac with auto-switching for English and Russian. Free for personal non-commercial use, closed source. According to its licence agreement it sends anonymous usage statistics. If you only write in these two languages and that suits you, there is no need to change.</p>
<p>{more("punto")}</p>
<h2>Caramba Switcher</h2>
<p>A simple automatic switcher for Mac and Windows. <b>Where it is stronger:</b> the Pro version also fixes typos and adds “ё”. Pro is paid (yearly, with a 3-day trial); there is a free Classic version with the basics for Windows. It works with English and Russian layouts.</p>
<p>{more("caramba")}</p>
<h2>EveryLang</h2>
<p>An all-in-one tool for Windows: translation, spell check, clipboard history, snippets, text recognition and a layout switcher. <b>Where it is stronger:</b> it replaces several programs. Without a licence you get the translator and spell checker; layout management is paid.</p>
<p>{more("everylang")}</p>
<h2>Lang Switcher</h2>
<p>A Mac app from the App Store. <b>Where it is stronger:</b> it runs on older macOS, from 10.15. It has in-app purchases: yearly plans and lifetime access.</p>
<p>{more("langswitcher")}</p>
<h2>Boomkey</h2>
<p>A native Mac app with a one-time price and a 7-day trial. It fixes text on double Shift; auto-fix after Space is in beta. <b>Where it is stronger:</b> you pay once, and it has Arabic and Hebrew pairs.</p>
<p>{more("boomkey")}</p>
<h2>Mahou</h2>
<p>A free, open-source (GPL) program for Windows. <b>Where it is stronger:</b> many hotkeys and settings, snippets, and auto-switching with a downloadable dictionary.</p>
<p>{more("mahou")}</p>
<h2>AURA Switcher</h2>
<p>Our program: free, open source (GPL-3.0), for macOS 13+ and Windows 10/11. It fixes a word after Space or on double Shift, knows 49 languages and can add the Ukrainian apostrophe and ґ. It goes online only when you check for updates yourself.</p>
<p><b>When AURA is not for you:</b> it doesn’t fix typos, translate, or keep snippets or clipboard history. On Mac it needs macOS 13 or later and two permissions. On Windows it can’t see keys in programs run as administrator. It is still a beta.</p>
<p>{a(f"{BASE}en/", "AURA Switcher website")} · {a(STORE, "Microsoft Store")}</p>
<h2>More options</h2>
<p>AlternativeTo lists more switchers. You can also leave a review of AURA there, whether you like it or not: {a(A2, "AURA Switcher on AlternativeTo")}.</p>
<p class="cmpnote">Facts from the products’ official pages, checked on 25 December 2026. “Not stated” means we did not find it there. Prices and features may have changed. Names are trademarks of their owners.</p>"""

def _store(lang):
    if lang == "uk":
        return f"""
<p>AURA Switcher для Windows можна взяти двома способами: з {a(STORE, "Microsoft Store")} або файлом із {a(EXE, "GitHub")}. Обидва безкоштовні, і програма всередині та сама. Різниця в тому, як вона встановлюється й оновлюється.</p>
<h2>Що дає Store</h2>
<ul>
<li><b>Встановлення однією кнопкою.</b> Нічого не треба розпаковувати чи шукати, куди покласти файл.</li>
<li><b>Без попередження SmartScreen.</b> Пакет підписує Store. Файл із GitHub поки без підпису видавця, тому Windows може показати вікно «невідомий видавець»: «Докладніше» → «Усе одно запустити».</li>
<li><b>Оновлення робить Store.</b> Пункт «Перевірити оновлення» в меню просто відкриває сторінку AURA в Store.</li>
<li><b>Автозапуск через Windows.</b> Вмикається й вимикається в «Параметри → Програми → Запуск».</li>
<li><b>Потрібна версія обирається сама:</b> для звичайних ПК (x64) чи ноутбуків на ARM. На ARM AURA ще не перевірена на реальному пристрої.</li>
</ul>
<h2>Коли краще файл із GitHub</h2>
<ul>
<li>Store на комп’ютері вимкнений, наприклад на робочому.</li>
<li>Хочете програму без встановлення: один файл, який можна тримати де завгодно.</li>
<li>Хочете нову версію одразу: у Store вона з’являється після перевірки Microsoft, тобто іноді пізніше.</li>
</ul>
<h2>Що однаково в обох</h2>
<p>Та сама перевірка слів і те саме меню. Набраний текст не зберігається й нікуди не надсилається. Слова перевіряються вбудованою перевіркою правопису Windows, тому потрібні мови мають бути додані в «Параметри → Час і мова». У програмах, запущених від імені адміністратора, AURA натискань не бачить.</p>
<p>Потрібна Windows 10 (версія 1809 або новіша) чи Windows 11.</p>
<p>{a(STORE, "Встановити з Microsoft Store")}. Якщо AURA стане в пригоді, оцініть її там: для маленького проєкту це справді допомагає.</p>"""
    return f"""
<p>There are two ways to get AURA Switcher for Windows: from the {a(STORE, "Microsoft Store")} or as a file from {a(EXE, "GitHub")}. Both are free and the program inside is the same. The difference is in how it installs and updates.</p>
<h2>What the Store gives you</h2>
<ul>
<li><b>One-click install.</b> Nothing to unzip and no deciding where to put the file.</li>
<li><b>No SmartScreen warning.</b> The Store signs the package. The GitHub file has no publisher signature yet, so Windows may warn about an unknown publisher: “More info” → “Run anyway”.</li>
<li><b>The Store handles updates.</b> “Check for updates” in the menu just opens AURA’s Store page.</li>
<li><b>Start-up is managed by Windows.</b> Switch it in Settings → Apps → Startup.</li>
<li><b>The right build is picked for you:</b> regular PCs (x64) or ARM laptops. AURA has not been tested on a real ARM device yet.</li>
</ul>
<h2>When the GitHub file is better</h2>
<ul>
<li>The Store is disabled on the computer, for example at work.</li>
<li>You want no installation: a single file you can keep anywhere.</li>
<li>You want a new version right away: in the Store it appears after Microsoft’s review, so sometimes later.</li>
</ul>
<h2>What is the same</h2>
<p>The same word checking and the same menu. Typed text is never stored or sent anywhere. Words are checked with the Windows spell checker, so the languages you need must be added in Settings → Time &amp; language. AURA can’t see keys in programs run as administrator.</p>
<p>It needs Windows 10 (version 1809 or later) or Windows 11.</p>
<p>{a(STORE, "Get it from the Microsoft Store")}. If AURA helps you, rate it there: it really helps a small project.</p>"""

DATE = "2026-12-25"
POSTS = [
  {"slug": {"uk": "chym-zaminyty-punto-switcher", "en": "punto-switcher-replacements"}, "body": _punto,
   "uk": ("Чим замінити Punto Switcher на Mac і Windows", "Сім перемикачів розкладки: системи, ціни, українська, приватність і де хто сильніший."),
   "en": ("What to use instead of Punto Switcher on Mac and Windows", "Seven layout switchers: systems, prices, Ukrainian, privacy, and where each is stronger.")},
  {"slug": {"uk": "aura-u-microsoft-store", "en": "aura-in-microsoft-store"}, "body": _store,
   "uk": ("AURA Switcher у Microsoft Store: чим відрізняється від файла з GitHub", "Встановлення, оновлення, автозапуск і коли який варіант обрати."),
   "en": ("AURA Switcher in the Microsoft Store: how it differs from the GitHub file", "Install, updates, start-up, and which one to pick.")},
]

def url(lang, post=None): return f"{BASE}{lang}/blog/" + (f"{post['slug'][lang]}/" if post else "")

def render(lang, css, post=None):
    u, e = UI[lang], html.escape
    title, desc = post[lang] if post else (u["title"], u["lead"])
    canonical = url(lang, post)
    up = "../../../" if post else "../../"
    hreflang = "".join(f'<link rel="alternate" hreflang="{l}" href="{url(l, post)}">' for l in UI) + f'<link rel="alternate" hreflang="x-default" href="{url("en", post)}">'
    if post:
        main = (f'<p><a href="{url(lang)}">{u["all"]}</a></p><h1>{e(title)}</h1><p class="cmpnote"><time datetime="{DATE}">{DATE}</time></p>' + post["body"](lang)
                + f'<p class="ask">{u["ask"]} <a href="mailto:auraswitcher@gmail.com">{u["write"]}</a></p>')
    else:
        main = f'<h1>{e(title)}</h1><p>{e(desc)}</p>' + "".join(
            f'<a class="card post" href="{url(lang, p)}"><h3>{e(p[lang][0])}</h3><p>{e(p[lang][1])}</p></a>' for p in POSTS)
    ld = {"@context": "https://schema.org", "@type": "BlogPosting" if post else "Blog", "headline": title, "description": desc,
          "url": canonical, "inLanguage": lang, **({"datePublished": DATE} if post else {})}
    extra = ("body{overflow-x:hidden} article{max-width:760px;margin:0 auto;padding:56px 0 40px} article h1{font-size:clamp(30px,4.5vw,46px);margin:12px 0}"
             " article h2{margin-top:44px;font-size:24px} article .cmpnote{text-align:left} article p,article li{color:var(--muted);font-size:17px;line-height:1.65} article b{color:inherit;filter:brightness(1.4)}"
             " article a:not(.card){color:var(--blue)} .post{display:block;margin-top:16px;text-decoration:none;color:inherit} .cmp table{min-width:600px} article .ask{margin-top:44px}")
    return f"""<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}{" | AURA Switcher" if post else ""}</title><meta name="description" content="{e(desc)}">
<link rel="icon" href="{up}icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{up}apple-touch-icon.png">
<link rel="canonical" href="{canonical}">{hreflang}
<meta property="og:type" content="{"article" if post else "website"}"><meta property="og:url" content="{canonical}"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{BASE}og.jpg"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False).replace("</", "<" + chr(92) + "/")}</script>
<style>{css}{extra}</style>
</head>
<body>
<div class="aurora"><i></i><i></i><i></i></div>
<nav><div class="wrap">
  <a class="brand" href="{BASE}{lang}/"><img src="{up}icon.svg" alt="">AURA Switcher</a>
  <div class="navr"><a class="btn ghost sm" href="{url(u["other"], post)}">{u["otherName"]}</a><a class="btn light sm" href="{DL_MAC}">{u["dl"]}</a></div>
</div></nav>
<main><div class="wrap"><article>{main}</article></div></main>
<footer><div class="wrap"><div><strong>{u["made"]}</strong></div>
  <div><a href="{BASE}{lang}/">{u["home"]}</a> · <a href="{url(lang)}">{u["blog"]}</a> · <a href="{GH}" target="_blank" rel="noopener">GitHub</a> · <a href="{BASE}privacy/">Privacy</a></div></div></footer>
{COUNTER}
</body>
</html>
"""

def build(out, css):
    """Write the blog pages; return {key: {lang: url}} for the sitemap."""
    urls = {}
    for post in [None, *POSTS]:
        for lang in UI:
            d = out / lang / "blog" / (post["slug"][lang] if post else ""); d.mkdir(parents=True, exist_ok=True)
            (d / "index.html").write_text(render(lang, css, post))
        urls["blog " + (post["slug"]["en"] if post else "")] = {l: url(l, post) for l in UI}
    return urls

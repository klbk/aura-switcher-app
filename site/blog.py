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

REPO = GH
RELEASES = "https://github.com/klbk/aura-switcher/releases"
SOCIAL = {"YouTube": "https://www.youtube.com/@AURASwitcher", "Instagram": "https://www.instagram.com/auraswitcher/",
          "Facebook": "https://www.facebook.com/profile.php?id=61597595004853"}
SOCIAL_LINKS = ", ".join(a(u, n) for n, u in SOCIAL.items())

def _progress(lang):
    if lang == "uk":
        return f"""
<p>Перша публічна бета AURA Switcher вийшла 28 жовтня 2026 року. Ось що змінилося з того часу. Повний список змін є на {a(RELEASES, "сторінці релізів")}.</p>
<h2>Жовтень: перші кроки</h2>
<p>Mac і Windows з першого дня. Уже за день з’явилися пауза в іграх (щоб подвійний Shift лишався грі) та меню на 21 мові.</p>
<h2>Листопад: мови і звички</h2>
<ul>
<li>Оновлення в один клік, і тільки коли ви самі натиснули кнопку.</li>
<li>На Windows виправляється й слово перед Enter, тож у чат не летить абракадабра.</li>
<li>49 мов.</li>
<li>Клавішу виправлення можна вибрати: Shift, Ctrl, Alt або вимкнути.</li>
<li>Перевірка правопису Windows замість пропущених слів, окремі виправлення для нового «Блокнота» у Windows 11.</li>
</ul>
<h2>Грудень: дрібниці, які помічають щодня</h2>
<ul>
<li>«Мої слова»: власне слово можна додати в один клік.</li>
<li>Український апостроф і літера ґ за бажанням.</li>
<li>Прапор або значок замість літер, свої картинки для кожної мови.</li>
<li>Подвійний Shift на виділенні з кількома мовами виправляє кожне слово окремо.</li>
<li>Якщо ви двічі скасували виправлення того самого слова, AURA запропонує більше його не чіпати (версія 0.14).</li>
</ul>
<h2>Що далі</h2>
<p>AURA лишається бетою. Багато з цього списку почалося зі слів «а мені незручно ось тут», тож пишіть, що заважає.</p>"""
    return f"""
<p>The first public beta of AURA Switcher came out on 28 October 2026. Here is what has changed since. The full list is on the {a(RELEASES, "releases page")}.</p>
<h2>October: first steps</h2>
<p>Mac and Windows from day one. A day later came the pause in games (so double Shift stays with the game) and a menu in 21 languages.</p>
<h2>November: languages and habits</h2>
<ul>
<li>One-click updates, only when you press the button.</li>
<li>On Windows the word before Enter is fixed too, so gibberish doesn’t get sent to the chat.</li>
<li>49 languages.</li>
<li>You can pick the correction key: Shift, Ctrl, Alt or none.</li>
<li>Windows spell checkers put to proper use, and fixes for the new Notepad in Windows 11.</li>
</ul>
<h2>December: small things you notice every day</h2>
<ul>
<li>“My words”: add your own word in one click.</li>
<li>Optional Ukrainian apostrophe and ґ.</li>
<li>A flag or icon instead of letters, or your own picture for each language.</li>
<li>Double Shift on a selection with several languages fixes every word on its own.</li>
<li>If you undo the correction of the same word twice, AURA offers to leave it alone (version 0.14).</li>
</ul>
<h2>What’s next</h2>
<p>AURA is still a beta. Much of this list started with “this bit is awkward for me”, so tell us what gets in your way.</p>"""

def _safe(lang):
    if lang == "uk":
        return f"""
<p>Перемикач розкладки бачить усе, що ви друкуєте: без цього він не може працювати. Тому перш ніж ставити будь-який, зокрема й наш, варто витратити п’ять хвилин.</p>
<h2>Шість запитань до перемикача</h2>
<ul>
<li><b>Хто його робить і звідки файл?</b> Беріть з офіційного сайту або магазину, а не зі збірника «безкоштовних програм».</li>
<li><b>Чи відкритий код?</b> Якщо так, кожен може подивитися, що відбувається з натисканнями.</li>
<li><b>Коли він виходить в інтернет?</b> Почитайте політику приватності й перевірте самі: мережевий екран (на Mac, наприклад, LuLu чи Little Snitch) покаже кожне з’єднання.</li>
<li><b>Що він надсилає?</b> Статистика, діагностика й ліцензія — не те саме, що ваш текст, але знати про них варто.</li>
<li><b>Чи веде журнал набраного?</b> Деякі комбайни мають «щоденник» тексту. Переконайтеся, що він вимкнений, якщо вам це не потрібно.</li>
<li><b>Що з паролями?</b> Програма не має чіпати поля паролів.</li>
</ul>
<h2>Відповіді про AURA</h2>
<p>Код {a(REPO, "відкритий (GPL-3.0)")}. В мережу AURA виходить, лише коли ви натискаєте «Перевірити оновлення». Набраний текст не зберігається й не надсилається. На Windows вона нічого не робить у полі пароля, на Mac не читає й не змінює захищені поля. {a(BASE + "privacy/", "Політика приватності")}.</p>
<p>Відкритий код не гарантує безпеку сам по собі, але дає змогу її перевірити.</p>"""
    return f"""
<p>A layout switcher sees everything you type: it can’t work otherwise. So before installing any of them, ours included, spend five minutes.</p>
<h2>Six questions for a switcher</h2>
<ul>
<li><b>Who makes it, and where is the file from?</b> Get it from the official site or a store, not a “free software” collection.</li>
<li><b>Is the code open?</b> If so, anyone can see what happens to your keystrokes.</li>
<li><b>When does it go online?</b> Read the privacy policy and check for yourself: a firewall (on Mac, for example LuLu or Little Snitch) shows every connection.</li>
<li><b>What does it send?</b> Statistics, diagnostics and licence checks are not your text, but you should know about them.</li>
<li><b>Does it log what you type?</b> Some all-in-one tools keep a text diary. Make sure it is off if you don’t need it.</li>
<li><b>What about passwords?</b> It should leave password fields alone.</li>
</ul>
<h2>The answers for AURA</h2>
<p>The code is {a(REPO, "open (GPL-3.0)")}. AURA goes online only when you click “Check for updates”. Typed text is not stored or sent. On Windows it does nothing in a password field; on Mac it doesn’t read or edit secure fields. {a(BASE + "privacy/", "Privacy policy")}.</p>
<p>Open code doesn’t make a program safe by itself, but it lets you check.</p>"""

def _need(lang):
    if lang == "uk":
        return f"""
<p>«ghbdsn» замість «привіт» знає кожен, хто пише двома мовами. Система дає перемкнути розкладку, але вже набране за вас не перепише.</p>
<h2>Кому це болить найбільше</h2>
<ul>
<li>Тим, хто цілий день стрибає між чатом українською і кодом, листами чи документами англійською.</li>
<li>Тим, хто перейшов з Windows на Mac і шукає звичний автоперемикач.</li>
<li>Тим, хто друкує наосліп і помічає помилку аж у кінці речення.</li>
</ul>
<h2>Попит видно по програмах</h2>
<p>Крім давно відомих Punto, Caramba чи Mahou, з’являються нові: Boomkey та інші, список є на {a(A2, "AlternativeTo")}. Частина з них платні, і за них платять разово або щороку.</p>
<h2>Що з цим робимо ми</h2>
<p>AURA безкоштовна, працює на Mac і Windows, з українською. Виправляє слово після пробілу, а вже набране — подвійним Shift. Якщо ставити нічого не хочеться, є {a(BASE + "uk/ne-ta-rozkladka/", "конвертер у браузері")}.</p>"""
    return f"""
<p>Anyone who types in two languages knows “ghbdsn” instead of «привіт». The system lets you switch the layout, but it won’t rewrite what you have already typed.</p>
<h2>Who feels it most</h2>
<ul>
<li>People who jump all day between a chat in one language and code, mail or documents in English.</li>
<li>People who moved from Windows to Mac and miss their auto-switcher.</li>
<li>Touch typists who notice the mistake only at the end of the sentence.</li>
</ul>
<h2>The demand shows in the software</h2>
<p>Besides long-known Punto, Caramba or Mahou, new ones keep appearing: Boomkey and others, listed on {a(A2, "AlternativeTo")}. Some are paid, once or yearly.</p>
<h2>What we do about it</h2>
<p>AURA is free, runs on Mac and Windows and handles Ukrainian. It fixes a word after Space, and already typed text on double Shift. If you would rather install nothing, there is a {a(BASE + "en/wrong-keyboard-layout/", "converter in the browser")}.</p>"""

def _social(lang):
    if lang == "uk":
        return f"""
<p>AURA — маленький проєкт без рекламного бюджету. Про неї дізнаються здебільшого тоді, коли хтось розповів.</p>
<h2>Де за нами стежити</h2>
<p>{SOCIAL_LINKS}. Код і повідомлення про помилки — на {a(REPO, "GitHub")}.</p>
<h2>Як допомогти за пару хвилин</h2>
<ul>
<li>Покажіть AURA тому, хто постійно перенабирає слова.</li>
<li>Оцініть її в {a(STORE, "Microsoft Store")} або залиште відгук на {a(A2, "AlternativeTo")}.</li>
<li>Поставте зірку на {a(REPO, "GitHub")}.</li>
<li>Напишіть про помилку: пункт «Повідомити про проблему…» є прямо в меню.</li>
<li>Підтримайте {a("https://donatello.to/aura-switcher", "донатом")}, якщо хочеться. Це нічого не відкриває, програма й так повна.</li>
</ul>"""
    return f"""
<p>AURA is a small project with no advertising budget. People mostly hear of it because someone told them.</p>
<h2>Where to follow</h2>
<p>{SOCIAL_LINKS}. Code and bug reports are on {a(REPO, "GitHub")}.</p>
<h2>How to help in a couple of minutes</h2>
<ul>
<li>Show AURA to someone who keeps retyping words.</li>
<li>Rate it in the {a(STORE, "Microsoft Store")} or leave a review on {a(A2, "AlternativeTo")}.</li>
<li>Star it on {a(REPO, "GitHub")}.</li>
<li>Report a bug: “Report a problem…” is right in the menu.</li>
<li>Support it with a {a("https://donatello.to/aura-switcher", "donation")} if you like. It unlocks nothing; the program is already complete.</li>
</ul>"""

def _engine(lang):
    if lang == "uk":
        return f"""
<p>Як програма здогадується, що «ghbdsn» — це «привіт», а «git» чіпати не треба? Магії немає, є кілька перевірок після кожного пробілу.</p>
<h2>1. Чи це вже слово?</h2>
<p>Якщо набране є словом у поточній мові або у ваших «Моїх словах», AURA нічого не робить. Саме тому «git» чи «ls» лишаються як є.</p>
<h2>2. Що вийде в інших розкладках?</h2>
<p>Ті самі клавіші «читаються» в кожній увімкненій розкладці. Найбільше важить слово з ваших власних, далі код на кшталт console.log, набраний кирилицею, далі слово зі словника. Якщо словника для мови немає, порівнюються часті слова й поєднання літер, і тоді перевага має бути явною.</p>
<h2>3. Коли підходять двоє</h2>
<p>Ті самі клавіші можуть давати слово і в українській, і в російській. Тоді виграє частіше слово, а далі та мова, якою ви щойно писали.</p>
<h2>4. Розділові знаки і короткі слова</h2>
<p>Кома на англійській клавіатурі — це «б» на українській. Тому AURA спершу перевіряє все набране, а тоді — слово без знаків по краях. Для дволітерних є окремий список частих слів, інакше смайлик :D ставав би літерами.</p>
<h2>Коли вона помиляється</h2>
<p>Буває: короткі слова й рідкісні назви — найважчі. Двічі Shift повертає все назад, а після двох скасувань того самого слова AURA запропонує його не чіпати. Усе це відбувається на вашому комп’ютері, код {a(REPO, "відкритий")}.</p>"""
    return f"""
<p>How does a program guess that “ghbdsn” is «привіт» but “git” should be left alone? No magic, just a few checks after each Space.</p>
<h2>1. Is it already a word?</h2>
<p>If what you typed is a word in the current language, or is in “My words”, AURA does nothing. That is why “git” or “ls” stay as they are.</p>
<h2>2. What would the other layouts give?</h2>
<p>The same keys are “read” in every enabled layout. Your own words weigh the most, then code such as console.log typed in Cyrillic, then dictionary words. Where a language has no dictionary, frequent words and letter combinations are compared, and the advantage has to be clear.</p>
<h2>3. When two languages fit</h2>
<p>The same keys can make a word in both Ukrainian and Russian. Then the more frequent word wins, and after that the language you have just been writing in.</p>
<h2>4. Punctuation and short words</h2>
<p>The comma key on an English keyboard is «б» on a Ukrainian one. So AURA first checks everything typed, then the word without the signs at its edges. Two-letter words have their own list, otherwise the :D emoticon would turn into letters.</p>
<h2>When it gets it wrong</h2>
<p>It happens: short words and rare names are the hardest. Double Shift puts it back, and after you undo the same word twice AURA offers to leave it alone. All of this happens on your computer, and the code is {a(REPO, "open")}.</p>"""

def _others(lang):
    if lang == "uk":
        return f"""
<p>Ми робимо свій перемикач, але в інших є речі, яких у AURA немає. Якщо вам потрібне саме це, беріть їх.</p>
<h2>Виправляти одруківки і ставити «ё»</h2>
<p>Caramba Switcher у версії Pro. Там же є перемикання одним Shift і звукові підказки про одруківки.</p>
<h2>Перекладати, шукати в буфері, розпізнавати текст</h2>
<p>EveryLang: переклад, перевірка правопису, історія буфера, сніпети, розпізнавання тексту з картинок.</p>
<h2>Підставляти заготовлені фрази</h2>
<p>Mahou на Windows: сніпети й багато гарячих клавіш.</p>
<h2>Працювати на старому Mac</h2>
<p>Lang Switcher підтримує macOS від 10.15, а AURA — від 13.</p>
<h2>Заплатити один раз за нативну програму для Mac</h2>
<p>Boomkey: разова оплата, а в редакторах коду й терміналах він вимкнений з самого початку.</p>
<h2>А що тоді в AURA?</h2>
<p>Розкладка, безкоштовно, на Mac і Windows, з українською та відкритим кодом. Якщо вам чогось із цього списку бракує в AURA, напишіть, нам це корисно знати.</p>
<p class="cmpnote">За офіційними сторінками програм, 25 грудня 2026. Назви — торгові марки їхніх власників.</p>"""
    return f"""
<p>We make our own switcher, but others do things AURA doesn’t. If that is what you need, use them.</p>
<h2>Fix typos and add “ё”</h2>
<p>Caramba Switcher Pro. It also switches on a single Shift and has sound cues for typos.</p>
<h2>Translate, search the clipboard, recognise text</h2>
<p>EveryLang: translation, spell check, clipboard history, snippets, text recognition from images.</p>
<h2>Insert prepared phrases</h2>
<p>Mahou on Windows: snippets and many hotkeys.</p>
<h2>Run on an older Mac</h2>
<p>Lang Switcher supports macOS from 10.15; AURA needs 13.</p>
<h2>Pay once for a native Mac app</h2>
<p>Boomkey: a one-time price, and it is off in code editors and terminals from the start.</p>
<h2>So what is AURA for?</h2>
<p>The layout, free, on Mac and Windows, with Ukrainian and open code. If you miss something from this list in AURA, tell us: it is useful to know.</p>
<p class="cmpnote">From the products’ official pages, 25 December 2026. Names are trademarks of their owners.</p>"""

def _systems(lang):
    if lang == "uk":
        return f"""
<p>AURA Switcher є для macOS і Windows. Функції й меню однакові, але системи по-різному пускають програми до клавіатури, тож є відмінності.</p>
<h2>Що однаково</h2>
<p>Виправлення після пробілу, подвійний Shift, «Мої слова», винятки та мова для окремої програми, 49 мов. Набраний текст не зберігається й не надсилається.</p>
<h2>На Mac</h2>
<ul>
<li>macOS 13 або новіша, Apple Silicon та Intel. Живе в рядку меню.</li>
<li>Потрібні два дозволи: «Універсальний доступ» і «Моніторинг введення».</li>
<li>Слова перевіряє словник macOS.</li>
<li>Слово перед Enter саме не виправляється: допишіть пробіл або натисніть двічі Shift.</li>
</ul>
<h2>На Windows</h2>
<ul>
<li>Windows 10 або 11, звичайні ПК (x64) і ARM64 (на реальному ARM-пристрої ще не перевірена). Живе в треї.</li>
<li>Дозволів не треба. Можна взяти з {a(STORE, "Microsoft Store")} або файлом із {a(EXE, "GitHub")}.</li>
<li>Слова перевіряє перевірка правопису Windows: додайте потрібні мови в «Параметри → Час і мова».</li>
<li>Виправляє й слово перед Enter.</li>
<li>Не бачить натискань у програмах, запущених від імені адміністратора.</li>
</ul>"""
    return f"""
<p>AURA Switcher runs on macOS and Windows. Features and menu are the same, but the systems let programs reach the keyboard in different ways, so there are differences.</p>
<h2>What is the same</h2>
<p>Fixing after Space, double Shift, “My words”, exclusions and a language per app, 49 languages. Typed text is not stored or sent.</p>
<h2>On Mac</h2>
<ul>
<li>macOS 13 or later, Apple Silicon and Intel. Lives in the menu bar.</li>
<li>Needs two permissions: Accessibility and Input Monitoring.</li>
<li>Words are checked with the macOS dictionary.</li>
<li>A word followed by Enter is not fixed by itself: add a space or press Shift twice.</li>
</ul>
<h2>On Windows</h2>
<ul>
<li>Windows 10 or 11, regular PCs (x64) and ARM64 (not yet tested on a real ARM device). Lives in the tray.</li>
<li>No permissions needed. Get it from the {a(STORE, "Microsoft Store")} or as a file from {a(EXE, "GitHub")}.</li>
<li>Words are checked with the Windows spell checker: add the languages you need in Settings → Time &amp; language.</li>
<li>The word before Enter is fixed too.</li>
<li>It can’t see keys in programs run as administrator.</li>
</ul>"""

DATE = "2026-12-25"
POSTS = [
  {"slug": {"uk": "chym-zaminyty-punto-switcher", "en": "punto-switcher-replacements"}, "body": _punto,
   "uk": ("Чим замінити Punto Switcher на Mac і Windows", "Сім перемикачів розкладки: системи, ціни, українська, приватність і де хто сильніший."),
   "en": ("What to use instead of Punto Switcher on Mac and Windows", "Seven layout switchers: systems, prices, Ukrainian, privacy, and where each is stronger.")},
  {"slug": {"uk": "aura-u-microsoft-store", "en": "aura-in-microsoft-store"}, "body": _store,
   "uk": ("AURA Switcher у Microsoft Store: чим відрізняється від файла з GitHub", "Встановлення, оновлення, автозапуск і коли який варіант обрати."),
   "en": ("AURA Switcher in the Microsoft Store: how it differs from the GitHub file", "Install, updates, start-up, and which one to pick.")},
  {"slug": {"uk": "shlyakh-aura", "en": "aura-progress"}, "body": _progress,
   "uk": ("AURA від першої бети: що змінилося", "Головні зміни з кінця жовтня до версії 0.14."),
   "en": ("AURA since the first beta: what has changed", "The main changes from late October to version 0.14.")},
  {"slug": {"uk": "chy-bezpechnyi-peremykach", "en": "is-your-layout-switcher-safe"}, "body": _safe,
   "uk": ("Чи безпечний ваш перемикач розкладки? Як перевірити", "Шість запитань, які варто поставити будь-якій програмі, що читає клавіатуру."),
   "en": ("Is your layout switcher safe? How to check", "Six questions to ask any program that reads your keyboard.")},
  {"slug": {"uk": "navishcho-peremykach", "en": "why-layout-switchers"}, "body": _need,
   "uk": ("Навіщо досі потрібен перемикач розкладки", "Кому це болить і чому нові такі програми з’являються далі."),
   "en": ("Why people still need a layout switcher", "Who feels the problem and why new tools keep appearing.")},
  {"slug": {"uk": "aura-v-sotsmerezhakh", "en": "follow-aura"}, "body": _social,
   "uk": ("Де стежити за AURA і як допомогти", "Соцмережі, відгуки і дрібниці, які справді допомагають."),
   "en": ("Where to follow AURA and how to help", "Social pages, reviews and small things that really help.")},
  {"slug": {"uk": "yak-aura-rozpiznaie", "en": "how-aura-decides"}, "body": _engine,
   "uk": ("Як AURA розуміє, що ви пишете не тією розкладкою", "Які перевірки відбуваються після пробілу і чому «git» лишається «git»."),
   "en": ("How AURA knows you are typing in the wrong layout", "What happens after Space, and why “git” stays “git”.")},
  {"slug": {"uk": "shcho-vmiiut-inshi-peremykachi", "en": "what-other-switchers-do-better"}, "body": _others,
   "uk": ("Що вміють інші перемикачі, а AURA — ні", "Коли краще взяти Caramba, EveryLang, Mahou чи інший."),
   "en": ("What other switchers do that AURA doesn’t", "When to pick Caramba, EveryLang, Mahou or another one.")},
  {"slug": {"uk": "aura-na-mac-i-windows", "en": "aura-on-mac-and-windows"}, "body": _systems,
   "uk": ("AURA на Mac і Windows: що однакове, а що різне", "Дозволи, словники, Enter та інші відмінності між системами."),
   "en": ("AURA on Mac and Windows: what is the same and what differs", "Permissions, dictionaries, Enter and other differences between the systems.")},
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

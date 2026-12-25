// Texts, language switch and the typing demo for the AURA site.
// Site languages: uk, en, pl, de, es, fr. Russian browsers get Ukrainian (as in the app).
const T = {
  uk: {
    name: "Українська", title: "AURA Switcher — розкладка виправляється сама",
    badge: "Бета 0.13 · безкоштовно · без реєстрації",
    h1: "Пишіть.<br>Розкладку <span class=\"hl\">AURA</span> виправить сама",
    lead: "Автоматичний перемикач розкладки для macOS і Windows. Набрали «ghbdsn» замість «привіт»? AURA виправить одразу після пробілу.",
    dlMac: "Завантажити для Mac", dlWin: "Для Windows",
    demoWrong: "Не та розкладка…", demoFixed: "Виправлено після пробілу",
    fTitle: "Все, що потрібно. Нічого зайвого",
    f1h: "Автовиправлення", f1p: "Набрали слово не в тій розкладці — після пробілу воно стає правильним, а розкладка перемикається.",
    f2h: "Подвійний Shift", f2p: "Двічі натисніть <kbd>Shift</kbd> — останнє слово або виділений текст перекладеться в іншу розкладку.",
    f3h: "Мова для програми", f3p: "Terminal — завжди EN, Telegram — УК. А в програмах-винятках AURA просто мовчить.",
    f4h: "Приватно", f4p: "Нічого не надсилає в інтернет. Усе працює на вашому пристрої.",
    f5h: "Мови: 21", f5p: "Усі розкладки вашої системи.",
    f6h: "Легка", f6p: "Менше 1 МБ, не гальмує набір і не підвішує систему.",
    pTitle: "Mac і Windows — однакові звички",
    pMac: "<li>Apple Silicon і Intel</li><li>Код мови в рядку меню: EN, УК, РУ…</li><li>macOS 13 і новіші</li>",
    pWin: "<li>x64 і ARM64, без встановлення</li><li>Код мови в треї</li><li>Ті самі клавіші, що й на Mac</li>",
    iTitle: "Запуск за хвилину",
    s1h: "Завантажте", s1p: "Розпакуйте архів. На Mac перетягніть AURA у «Програми», на Windows просто запустіть AURA.exe.",
    s2h: "Дозвольте", s2p: "На Mac: Системні параметри → Конфіденційність і безпека → Універсальний доступ, Моніторинг введення → AURA.",
    s3h: "Пишіть", s3p: "Код мови з'явиться вгорі (Mac) або в треї (Windows). Далі AURA працює сама.",
    ctaH: "Спробуйте AURA сьогодні", ctaP: "Безкоштовна бета для macOS і Windows.",
    made: "Зроблено в Україні", foot: "AURA — щоб думати про текст, а не про розкладку."
  },
  en: {
    name: "English", title: "AURA Switcher — your keyboard layout fixes itself",
    badge: "Beta 0.13 · free · no sign-up",
    h1: "Just type.<br><span class=\"hl\">AURA</span> fixes the layout",
    lead: "An automatic keyboard layout switcher for Mac and Windows. Typed “ghbdsn” instead of “привіт”? AURA fixes it right after Space.",
    dlMac: "Download for Mac", dlWin: "For Windows",
    demoWrong: "Wrong layout…", demoFixed: "Fixed after Space",
    fTitle: "Everything you need. Nothing you don't",
    f1h: "Auto-correction", f1p: "Typed a word in the wrong layout — after Space it becomes right, and the layout switches.",
    f2h: "Double Shift", f2p: "Press <kbd>Shift</kbd> twice — the last word or the selected text is converted to another layout.",
    f3h: "Per-app language", f3p: "Terminal — always EN, Telegram — УК. In excluded apps AURA simply stays quiet.",
    f4h: "Private", f4p: "Sends nothing online. Everything runs on your device.",
    f5h: "21 languages", f5p: "Every layout on your system.",
    f6h: "Lightweight", f6p: "Under 1 MB, never slows down your typing or freezes the system.",
    pTitle: "Mac and Windows — same habits",
    pMac: "<li>Apple Silicon and Intel</li><li>Language code in the menu bar: EN, УК, DE…</li><li>macOS 13 and later</li>",
    pWin: "<li>x64 and ARM64, no installer</li><li>Language code in the tray</li><li>Same keys as on Mac</li>",
    iTitle: "Up and running in a minute",
    s1h: "Download", s1p: "Unzip the archive. On Mac drag AURA into Applications, on Windows just run AURA.exe.",
    s2h: "Allow", s2p: "On Mac: System Settings → Privacy & Security → Accessibility, Input Monitoring → AURA.",
    s3h: "Type", s3p: "The language code appears in the menu bar (Mac) or the tray (Windows). AURA does the rest.",
    ctaH: "Try AURA today", ctaP: "Free beta for macOS and Windows.",
    made: "Made in Ukraine", foot: "AURA — think about your text, not your keyboard layout."
  },
  pl: {
    name: "Polski", title: "AURA Switcher — układ klawiatury poprawia się sam",
    badge: "Beta 0.13 · za darmo · bez rejestracji",
    h1: "Po prostu pisz.<br><span class=\"hl\">AURA</span> poprawi układ",
    lead: "Wpisałeś „ghbdsn” zamiast „привіт”? AURA to zauważy i poprawi zaraz po spacji. Dla macOS i Windows.",
    dlMac: "Pobierz na Maca", dlWin: "Na Windows",
    demoWrong: "Zły układ…", demoFixed: "Poprawione po spacji",
    fTitle: "Wszystko, czego potrzebujesz. Nic zbędnego",
    f1h: "Autokorekta", f1p: "Słowo wpisane w złym układzie po spacji staje się poprawne, a układ się przełącza.",
    f2h: "Podwójny Shift", f2p: "Naciśnij dwa razy <kbd>Shift</kbd> — ostatnie słowo lub zaznaczony tekst przejdzie na inny układ.",
    f3h: "Język dla aplikacji", f3p: "Terminal — zawsze EN, Telegram — УК. W wykluczonych aplikacjach AURA po prostu milczy.",
    f4h: "Prywatnie", f4p: "Niczego nie wysyła do internetu. Wszystko działa na Twoim urządzeniu.",
    f5h: "21 języków", f5p: "Każdy układ w Twoim systemie.",
    f6h: "Lekka", f6p: "Poniżej 1 MB, nie spowalnia pisania i nie zawiesza systemu.",
    pTitle: "Mac i Windows — te same nawyki",
    pMac: "<li>Apple Silicon i Intel</li><li>Kod języka na pasku menu: EN, УК, PL…</li><li>macOS 13 i nowsze</li>",
    pWin: "<li>x64 i ARM64, bez instalacji</li><li>Kod języka w zasobniku</li><li>Te same klawisze co na Macu</li>",
    iTitle: "Gotowe w minutę",
    s1h: "Pobierz", s1p: "Rozpakuj archiwum. Na Macu przeciągnij AURA do Aplikacji, na Windows po prostu uruchom AURA.exe.",
    s2h: "Zezwól", s2p: "Na Macu: Ustawienia systemowe → Prywatność i ochrona → Dostępność, Monitorowanie wejścia → AURA.",
    s3h: "Pisz", s3p: "Kod języka pojawi się na pasku menu (Mac) lub w zasobniku (Windows). Resztą zajmie się AURA.",
    ctaH: "Wypróbuj AURA już dziś", ctaP: "Darmowa beta dla macOS i Windows.",
    made: "Stworzono w Ukrainie", foot: "AURA — myśl o tekście, nie o układzie klawiatury."
  },
  de: {
    name: "Deutsch", title: "AURA Switcher — das Tastaturlayout korrigiert sich selbst",
    badge: "Beta 0.13 · kostenlos · ohne Anmeldung",
    h1: "Einfach tippen.<br><span class=\"hl\">AURA</span> korrigiert das Layout",
    lead: "„ghbdsn“ statt „привіт“ getippt? AURA bemerkt es und korrigiert es direkt nach der Leertaste. Für macOS und Windows.",
    dlMac: "Für Mac laden", dlWin: "Für Windows",
    demoWrong: "Falsches Layout…", demoFixed: "Nach der Leertaste korrigiert",
    fTitle: "Alles, was du brauchst. Nichts Überflüssiges",
    f1h: "Autokorrektur", f1p: "Ein Wort im falschen Layout getippt — nach der Leertaste ist es richtig, und das Layout wechselt.",
    f2h: "Doppel-Shift", f2p: "Drücke zweimal <kbd>Shift</kbd> — das letzte Wort oder der markierte Text wechselt in ein anderes Layout.",
    f3h: "Sprache pro App", f3p: "Terminal — immer EN, Telegram — УК. In ausgeschlossenen Apps bleibt AURA einfach still.",
    f4h: "Privat", f4p: "Sendet nichts ins Internet. Alles läuft auf deinem Gerät.",
    f5h: "21 Sprachen", f5p: "Jedes Layout deines Systems.",
    f6h: "Leicht", f6p: "Unter 1 MB, bremst dein Tippen nicht und friert das System nie ein.",
    pTitle: "Mac und Windows — gleiche Gewohnheiten",
    pMac: "<li>Apple Silicon und Intel</li><li>Sprachcode in der Menüleiste: EN, УК, DE…</li><li>macOS 13 und neuer</li>",
    pWin: "<li>x64 und ARM64, ohne Installation</li><li>Sprachcode im Infobereich</li><li>Dieselben Tasten wie auf dem Mac</li>",
    iTitle: "In einer Minute startklar",
    s1h: "Laden", s1p: "Archiv entpacken. Auf dem Mac AURA in „Programme“ ziehen, unter Windows einfach AURA.exe starten.",
    s2h: "Erlauben", s2p: "Auf dem Mac: Systemeinstellungen → Datenschutz & Sicherheit → Bedienungshilfen, Eingabeüberwachung → AURA.",
    s3h: "Tippen", s3p: "Der Sprachcode erscheint in der Menüleiste (Mac) oder im Infobereich (Windows). Den Rest macht AURA.",
    ctaH: "Probiere AURA noch heute", ctaP: "Kostenlose Beta für macOS und Windows.",
    made: "Hergestellt in der Ukraine", foot: "AURA — denk an deinen Text, nicht an dein Tastaturlayout."
  },
  es: {
    name: "Español", title: "AURA Switcher — la distribución del teclado se corrige sola",
    badge: "Beta 0.13 · gratis · sin registro",
    h1: "Solo escribe.<br><span class=\"hl\">AURA</span> corrige la distribución",
    lead: "¿Escribiste «ghbdsn» en lugar de «привіт»? AURA lo detecta y lo corrige justo después del espacio. Para macOS y Windows.",
    dlMac: "Descargar para Mac", dlWin: "Para Windows",
    demoWrong: "Distribución equivocada…", demoFixed: "Corregido tras el espacio",
    fTitle: "Todo lo que necesitas. Nada más",
    f1h: "Autocorrección", f1p: "¿Escribiste una palabra con la distribución equivocada? Tras el espacio queda bien y la distribución cambia.",
    f2h: "Doble Shift", f2p: "Pulsa <kbd>Shift</kbd> dos veces: la última palabra o el texto seleccionado pasa a otra distribución.",
    f3h: "Idioma por app", f3p: "Terminal — siempre EN, Telegram — УК. En las apps excluidas AURA no hace nada.",
    f4h: "Privada", f4p: "No envía nada a internet. Todo funciona en tu dispositivo.",
    f5h: "21 idiomas", f5p: "Todas las distribuciones de tu sistema.",
    f6h: "Ligera", f6p: "Menos de 1 MB, nunca ralentiza la escritura ni bloquea el sistema.",
    pTitle: "Mac y Windows — los mismos hábitos",
    pMac: "<li>Apple Silicon e Intel</li><li>Código de idioma en la barra de menús: EN, УК, ES…</li><li>macOS 13 o posterior</li>",
    pWin: "<li>x64 y ARM64, sin instalación</li><li>Código de idioma en la bandeja</li><li>Las mismas teclas que en Mac</li>",
    iTitle: "Listo en un minuto",
    s1h: "Descarga", s1p: "Descomprime el archivo. En Mac arrastra AURA a Aplicaciones; en Windows ejecuta AURA.exe.",
    s2h: "Permite", s2p: "En Mac: Ajustes del Sistema → Privacidad y seguridad → Accesibilidad, Monitorización de entrada → AURA.",
    s3h: "Escribe", s3p: "El código de idioma aparece en la barra de menús (Mac) o en la bandeja (Windows). AURA hace el resto.",
    ctaH: "Prueba AURA hoy", ctaP: "Beta gratuita para macOS y Windows.",
    made: "Hecho en Ucrania", foot: "AURA — piensa en tu texto, no en la distribución del teclado."
  },
  fr: {
    name: "Français", title: "AURA Switcher — la disposition du clavier se corrige toute seule",
    badge: "Bêta 0.13 · gratuit · sans inscription",
    h1: "Tapez, tout simplement.<br><span class=\"hl\">AURA</span> corrige la disposition",
    lead: "Vous avez tapé « ghbdsn » au lieu de « привіт » ? AURA le remarque et corrige juste après l’espace. Pour macOS et Windows.",
    dlMac: "Télécharger pour Mac", dlWin: "Pour Windows",
    demoWrong: "Mauvaise disposition…", demoFixed: "Corrigé après l’espace",
    fTitle: "Tout ce qu’il faut. Rien de superflu",
    f1h: "Correction auto", f1p: "Un mot tapé dans la mauvaise disposition devient correct après l’espace, et la disposition change.",
    f2h: "Double Maj", f2p: "Appuyez deux fois sur <kbd>Shift</kbd> : le dernier mot ou le texte sélectionné passe dans une autre disposition.",
    f3h: "Langue par app", f3p: "Terminal — toujours EN, Telegram — УК. Dans les apps exclues, AURA ne fait rien.",
    f4h: "Privée", f4p: "N’envoie rien sur Internet. Tout fonctionne sur votre appareil.",
    f5h: "21 langues", f5p: "Toutes les dispositions de votre système.",
    f6h: "Légère", f6p: "Moins de 1 Mo, ne ralentit jamais la frappe ni le système.",
    pTitle: "Mac et Windows — les mêmes habitudes",
    pMac: "<li>Apple Silicon et Intel</li><li>Code de langue dans la barre des menus : EN, УК, FR…</li><li>macOS 13 et plus récent</li>",
    pWin: "<li>x64 et ARM64, sans installation</li><li>Code de langue dans la zone de notification</li><li>Les mêmes touches que sur Mac</li>",
    iTitle: "Prêt en une minute",
    s1h: "Téléchargez", s1p: "Décompressez l’archive. Sur Mac, glissez AURA dans Applications ; sur Windows, lancez AURA.exe.",
    s2h: "Autorisez", s2p: "Sur Mac : Réglages Système → Confidentialité et sécurité → Accessibilité, Surveillance de l’entrée → AURA.",
    s3h: "Tapez", s3p: "Le code de langue apparaît dans la barre des menus (Mac) ou la zone de notification (Windows). AURA s’occupe du reste.",
    ctaH: "Essayez AURA dès aujourd’hui", ctaP: "Bêta gratuite pour macOS et Windows.",
    made: "Fabriqué en Ukraine", foot: "AURA — pensez à votre texte, pas à la disposition du clavier."
  }
};

if (typeof MORE !== "undefined") Object.assign(T, MORE);  // i18n-more.js: the rest of AURA's languages

// support (Donatello) — [button, sentence before it]
const SUPPORT = {
  uk: ["Підтримати", "Подобається AURA Switcher? Підтримайте розробку чашкою кави."],
  en: ["Support", "Like AURA Switcher? Support development with a coffee."],
  pl: ["Wesprzyj", "Podoba Ci się AURA Switcher? Wesprzyj rozwój kawą."],
  de: ["Unterstützen", "Dir gefällt AURA Switcher? Unterstütze die Entwicklung mit einem Kaffee."],
  es: ["Apoyar", "¿Te gusta AURA Switcher? Apoya el desarrollo con un café."],
  fr: ["Soutenir", "Vous aimez AURA Switcher ? Soutenez le développement avec un café."],
  it: ["Sostieni", "Ti piace AURA Switcher? Sostieni lo sviluppo con un caffè."],
  pt: ["Apoiar", "Gosta do AURA Switcher? Apoie o desenvolvimento com um café."],
  tr: ["Destekle", "AURA Switcher’ı beğendiniz mi? Geliştirmeyi bir kahveyle destekleyin."],
  nl: ["Steunen", "Vind je AURA Switcher fijn? Steun de ontwikkeling met een koffie."],
  cs: ["Podpořit", "Líbí se vám AURA Switcher? Podpořte vývoj kávou."],
  sv: ["Stöd", "Gillar du AURA Switcher? Stöd utvecklingen med en kaffe."],
  fi: ["Tue", "Pidätkö AURA Switcheristä? Tue kehitystä kahvilla."],
  ro: ["Susține", "Îți place AURA Switcher? Susține dezvoltarea cu o cafea."],
  hu: ["Támogatás", "Tetszik az AURA Switcher? Támogasd a fejlesztést egy kávéval."],
  el: ["Υποστήριξη", "Σας αρέσει το AURA Switcher; Στηρίξτε την ανάπτυξη με έναν καφέ."],
  bg: ["Подкрепи", "Харесва ли ви AURA Switcher? Подкрепете разработката с кафе."],
  he: ["תמיכה", "אוהבים את AURA Switcher? תמכו בפיתוח בכוס קפה."],
  ar: ["ادعم", "هل أعجبك AURA Switcher؟ ادعم التطوير بفنجان قهوة."],
  hi: ["सहयोग करें", "AURA Switcher पसंद आया? एक कॉफ़ी से विकास में सहयोग करें।"],
  ko: ["후원하기", "AURA Switcher가 마음에 드시나요? 커피 한 잔으로 개발을 후원해 주세요."],
  zh: ["赞助", "喜欢 AURA Switcher 吗？请开发者喝杯咖啡以支持后续开发。"],
};
for (const k in SUPPORT) if (T[k]) { T[k].donate = SUPPORT[k][0]; T[k].supportP = SUPPORT[k][1]; }
// contact link
const CONTACT = { uk: "Написати нам", en: "Contact us", pl: "Napisz do nas", de: "Schreib uns", es: "Escríbenos", fr: "Nous écrire",
  it: "Scrivici", pt: "Fale connosco", tr: "Bize yazın", nl: "Mail ons", cs: "Napište nám", sv: "Skriv till oss", fi: "Kirjoita meille",
  ro: "Scrie-ne", hu: "Írj nekünk", el: "Γράψτε μας", bg: "Пишете ни", he: "כתבו לנו", ar: "راسلنا", hi: "हमें लिखें", ko: "문의하기", zh: "联系我们" };
for (const k in CONTACT) if (T[k]) T[k].contact = CONTACT[k];
// phones: what to do with the link
const PHONE_NOTE = {"uk": "AURA — програма для комп'ютера (Mac і Windows). Надішліть посилання собі й відкрийте його на комп'ютері.",
  "en": "AURA is a computer app (Mac and Windows). Send yourself the link and open it on your computer.",
  "pl": "AURA to program na komputer (Mac i Windows). Wyślij sobie link i otwórz go na komputerze.",
  "de": "AURA ist ein Programm für den Computer (Mac und Windows). Schick dir den Link und öffne ihn am Computer.",
  "es": "AURA es una app para ordenador (Mac y Windows). Envíate el enlace y ábrelo en tu ordenador.",
  "fr": "AURA est une application pour ordinateur (Mac et Windows). Envoyez-vous le lien et ouvrez-le sur votre ordinateur.",
  "it": "AURA è un'app per computer (Mac e Windows). Inviati il link e aprilo sul computer.",
  "pt": "AURA é um app para computador (Mac e Windows). Envie o link para você e abra no computador.",
  "tr": "AURA bir bilgisayar uygulamasıdır (Mac ve Windows). Bağlantıyı kendinize gönderin ve bilgisayarda açın.",
  "nl": "AURA is een app voor de computer (Mac en Windows). Stuur jezelf de link en open hem op je computer.",
  "cs": "AURA je program pro počítač (Mac a Windows). Pošlete si odkaz a otevřete ho na počítači.",
  "sv": "AURA är ett program för datorn (Mac och Windows). Skicka länken till dig själv och öppna den på datorn.",
  "fi": "AURA on tietokoneohjelma (Mac ja Windows). Lähetä linkki itsellesi ja avaa se tietokoneella.",
  "ro": "AURA este o aplicație pentru computer (Mac și Windows). Trimite-ți linkul și deschide-l pe computer.",
  "hu": "Az AURA számítógépes program (Mac és Windows). Küldd el magadnak a linket, és nyisd meg a számítógépen.",
  "el": "Το AURA είναι εφαρμογή για υπολογιστή (Mac και Windows). Στείλτε τον σύνδεσμο στον εαυτό σας και ανοίξτε τον στον υπολογιστή.",
  "bg": "AURA е програма за компютър (Mac и Windows). Изпратете си линка и го отворете на компютъра.",
  "he": "AURA היא תוכנה למחשב (Mac ו-Windows). שלחו לעצמכם את הקישור ופתחו אותו במחשב.",
  "ar": "AURA برنامج للكمبيوتر (Mac وWindows). أرسل الرابط إلى نفسك وافتحه على الكمبيوتر.",
  "hi": "AURA कंप्यूटर का ऐप है (Mac और Windows)। लिंक ख़ुद को भेजें और कंप्यूटर पर खोलें।",
  "ko": "AURA는 컴퓨터용 프로그램입니다(Mac, Windows). 링크를 나에게 보내고 컴퓨터에서 여세요.",
  "zh": "AURA 是电脑软件（Mac 和 Windows）。把链接发给自己，在电脑上打开。"};
for (const k in PHONE_NOTE) if (T[k]) T[k].phoneNote = PHONE_NOTE[k];

// hero: "free open-source alternative to Punto Switcher" (uk/ru/en); phones: heading + copy button ("" = hidden, not translated yet)
const PUNTO = { uk: "Безкоштовна відкрита альтернатива Punto Switcher.", ru: "Бесплатная открытая альтернатива Punto Switcher.", en: "A free, open-source alternative to Punto Switcher." };
const EXE_NOTE = { uk: "Без Store: exe", ru: "Без Store: exe", en: "Without the Store: exe" };  // other languages keep "exe:"
const PHONE_H = { uk: ["Це програма для комп'ютера", "Копіювати посилання"], ru: ["Это программа для компьютера", "Скопировать ссылку"], en: ["This one is for your computer", "Copy link"],
  pl: ["To program na komputer", "Kopiuj link"], de: ["Das ist für den Computer", "Link kopieren"], es: ["Esto es para el ordenador", "Copiar enlace"], fr: ["C'est pour ordinateur", "Copier le lien"],
  it: ["Questo è per il computer", "Copia il link"], pt: ["Isto é para o computador", "Copiar link"], tr: ["Bu bilgisayar için", "Bağlantıyı kopyala"], nl: ["Dit is voor je computer", "Link kopiëren"], cs: ["Tohle je pro počítač", "Kopírovat odkaz"] };
for (const k in T) {
  if (PUNTO[k]) T[k].lead += " " + PUNTO[k];
  [T[k].phoneH, T[k].copyBtn] = PHONE_H[k] || ["", "Copy link"];
  T[k].dlWin += " · Microsoft Store";  // the Windows button leads to the Store page; "Microsoft Store" is not translated
  T[k].exeNote = EXE_NOTE[k] || "exe:";
}
// phone visitors (nothing to install there) + "Is it safe?" block:
// [phoneBtn, phoneCopied, safeH, safe1h, safe1p, safe2h, safe2p, safe3h, safe3p]
const GH = '<a href="https://github.com/klbk/aura-switcher-app" target="_blank" rel="noopener">GitHub</a>';
const EXTRA = {
  uk: ["Надіслати посилання собі", "Посилання скопійовано",
       "Це безпечно?", "Відкритий код", `Увесь код лежить на ${GH}: будь-хто може перевірити, що робить програма.`,
       "Навіщо доступ до клавіатури", "Щоб бачити набране слово й виправити його. Текст не зберігається й нікуди не надсилається, інтернет програмі не потрібен.",
       "Попередження під час запуску — це нормально", "Бета поки без платного підпису Apple і Microsoft. Mac: «Готово» → Системні параметри → Конфіденційність і безпека → «Усе одно відкрити». Windows: «Докладніше» → «Усе одно запустити»."],
  en: ["Send the link to myself", "Link copied",
       "Is it safe?", "Open source", `All the code is on ${GH}, so anyone can check what the app does.`,
       "Why it needs keyboard access", "To see the word you typed and fix it. Text is never stored or sent anywhere; the app doesn't need the internet.",
       "A warning on first launch is normal", "The beta isn't signed with a paid Apple or Microsoft certificate yet. Mac: “Done” → System Settings → Privacy & Security → “Open Anyway”. Windows: “More info” → “Run anyway”."],
  pl: ["Wyślij link do siebie", "Link skopiowany",
       "Czy to bezpieczne?", "Otwarty kod", `Cały kod jest na ${GH} — każdy może sprawdzić, co robi program.`,
       "Po co dostęp do klawiatury", "Żeby zobaczyć wpisane słowo i je poprawić. Tekst nie jest zapisywany ani nigdzie wysyłany, program nie potrzebuje internetu.",
       "Ostrzeżenie przy uruchomieniu to normalne", "Beta nie ma jeszcze płatnego podpisu Apple i Microsoft. Mac: „Gotowe” → Ustawienia systemowe → Prywatność i ochrona → „Otwórz mimo to”. Windows: „Więcej informacji” → „Uruchom mimo to”."],
  de: ["Link an mich senden", "Link kopiert",
       "Ist das sicher?", "Offener Quellcode", `Der gesamte Code liegt auf ${GH} — jeder kann prüfen, was das Programm tut.`,
       "Wozu der Tastaturzugriff", "Um das getippte Wort zu sehen und zu korrigieren. Text wird nicht gespeichert und nirgends hingeschickt, Internet braucht das Programm nicht.",
       "Eine Warnung beim ersten Start ist normal", "Die Beta hat noch keine kostenpflichtige Signatur von Apple und Microsoft. Mac: „Fertig“ → Systemeinstellungen → Datenschutz & Sicherheit → „Dennoch öffnen“. Windows: „Weitere Informationen“ → „Trotzdem ausführen“."],
  es: ["Enviarme el enlace", "Enlace copiado",
       "¿Es seguro?", "Código abierto", `Todo el código está en ${GH}: cualquiera puede comprobar qué hace el programa.`,
       "Por qué necesita acceso al teclado", "Para ver la palabra escrita y corregirla. El texto no se guarda ni se envía a ningún sitio; el programa no necesita internet.",
       "Un aviso al abrirlo por primera vez es normal", "La beta aún no tiene firma de pago de Apple ni de Microsoft. Mac: «OK» → Ajustes del Sistema → Privacidad y seguridad → «Abrir igualmente». Windows: «Más información» → «Ejecutar de todas formas»."],
  fr: ["M’envoyer le lien", "Lien copié",
       "Est-ce sûr ?", "Code ouvert", `Tout le code est sur ${GH} : chacun peut vérifier ce que fait le logiciel.`,
       "Pourquoi l’accès au clavier", "Pour voir le mot tapé et le corriger. Le texte n’est ni enregistré ni envoyé ; le logiciel n’a pas besoin d’Internet.",
       "Un avertissement au premier lancement est normal", "La bêta n’a pas encore de signature payante Apple ou Microsoft. Mac : « OK » → Réglages Système → Confidentialité et sécurité → « Ouvrir quand même ». Windows : « Informations complémentaires » → « Exécuter quand même »."],
  it: ["Inviami il link", "Link copiato",
       "È sicuro?", "Open source", `Tutto il codice è su ${GH}: chiunque può verificare cosa fa il programma.`,
       "Perché serve l’accesso alla tastiera", "Per leggere la parola digitata e correggerla. Il testo non viene salvato né inviato da nessuna parte; il programma non ha bisogno di Internet.",
       "Un avviso al primo avvio è normale", "La beta non è ancora firmata con un certificato a pagamento di Apple o Microsoft. Mac: «Fine» → Impostazioni di Sistema → Privacy e sicurezza → «Apri comunque». Windows: «Ulteriori informazioni» → «Esegui comunque»."],
  pt: ["Enviar o link para mim", "Link copiado",
       "É seguro?", "Código aberto", `Todo o código está no ${GH}: qualquer pessoa pode verificar o que o programa faz.`,
       "Porquê acesso ao teclado", "Para ver a palavra escrita e corrigi-la. O texto não é guardado nem enviado; o programa não precisa de internet.",
       "Um aviso na primeira abertura é normal", "A beta ainda não tem assinatura paga da Apple e da Microsoft. Mac: «OK» → Definições do Sistema → Privacidade e segurança → «Abrir mesmo assim». Windows: «Mais informações» → «Executar mesmo assim»."],
  tr: ["Bağlantıyı kendime gönder", "Bağlantı kopyalandı",
       "Güvenli mi?", "Açık kaynak", `Tüm kod ${GH} üzerinde: programın ne yaptığını herkes kontrol edebilir.`,
       "Klavye erişimi neden gerekli", "Yazılan kelimeyi görüp düzeltmek için. Metin saklanmaz ve hiçbir yere gönderilmez; programın internete ihtiyacı yoktur.",
       "İlk açılışta uyarı çıkması normaldir", "Beta henüz ücretli Apple ve Microsoft imzası taşımıyor. Mac: “Bitti” → Sistem Ayarları → Gizlilik ve Güvenlik → “Yine de Aç”. Windows: “Ek bilgi” → “Yine de çalıştır”."],
  nl: ["Link naar mezelf sturen", "Link gekopieerd",
       "Is het veilig?", "Open source", `Alle code staat op ${GH}: iedereen kan nagaan wat het programma doet.`,
       "Waarom toegang tot het toetsenbord", "Om het getypte woord te zien en te verbeteren. Tekst wordt niet opgeslagen of verstuurd; het programma heeft geen internet nodig.",
       "Een waarschuwing bij de eerste start is normaal", "De bèta heeft nog geen betaalde handtekening van Apple en Microsoft. Mac: ‘Gereed’ → Systeeminstellingen → Privacy en beveiliging → ‘Open toch’. Windows: ‘Meer informatie’ → ‘Toch uitvoeren’."],
  cs: ["Poslat si odkaz", "Odkaz zkopírován",
       "Je to bezpečné?", "Otevřený kód", `Celý kód je na ${GH} — kdokoli si může ověřit, co program dělá.`,
       "Proč přístup ke klávesnici", "Aby viděl napsané slovo a opravil ho. Text se neukládá ani nikam neposílá, program nepotřebuje internet.",
       "Varování při prvním spuštění je normální", "Beta zatím nemá placený podpis Apple a Microsoft. Mac: „Hotovo“ → Nastavení systému → Soukromí a zabezpečení → „Přesto otevřít“. Windows: „Další informace“ → „Přesto spustit“."],
  sv: ["Skicka länken till mig", "Länken kopierad",
       "Är det säkert?", "Öppen källkod", `All kod finns på ${GH} — vem som helst kan kontrollera vad programmet gör.`,
       "Varför tangentbordsåtkomst", "För att se ordet du skrev och rätta det. Text sparas inte och skickas ingenstans; programmet behöver inte internet.",
       "En varning vid första start är normalt", "Betan saknar ännu betald signatur från Apple och Microsoft. Mac: ”Klar” → Systeminställningar → Integritet och säkerhet → ”Öppna ändå”. Windows: ”Mer information” → ”Kör ändå”."],
  fi: ["Lähetä linkki itselleni", "Linkki kopioitu",
       "Onko se turvallinen?", "Avoin lähdekoodi", `Kaikki koodi on ${GH}issa — kuka tahansa voi tarkistaa, mitä ohjelma tekee.`,
       "Miksi näppäimistön käyttöoikeus", "Jotta kirjoitettu sana nähdään ja korjataan. Tekstiä ei tallenneta eikä lähetetä minnekään; ohjelma ei tarvitse internetiä.",
       "Varoitus ensimmäisellä käynnistyksellä on normaali", "Betalla ei vielä ole maksullista Applen ja Microsoftin allekirjoitusta. Mac: ”Valmis” → Järjestelmäasetukset → Tietosuoja ja turvallisuus → ”Avaa silti”. Windows: ”Lisätietoja” → ”Suorita silti”."],
  ro: ["Trimite-mi linkul", "Link copiat",
       "Este sigur?", "Cod deschis", `Tot codul este pe ${GH}: oricine poate verifica ce face programul.`,
       "De ce acces la tastatură", "Ca să vadă cuvântul tastat și să-l corecteze. Textul nu este salvat și nu este trimis nicăieri; programul nu are nevoie de internet.",
       "Un avertisment la prima pornire este normal", "Beta nu are încă semnătură plătită Apple și Microsoft. Mac: „Gata” → Configurări sistem → Confidențialitate și securitate → „Deschide oricum”. Windows: „Mai multe informații” → „Rulează oricum”."],
  hu: ["Link küldése magamnak", "Link kimásolva",
       "Biztonságos?", "Nyílt forráskód", `A teljes kód a ${GH}on van — bárki ellenőrizheti, mit csinál a program.`,
       "Miért kell hozzáférés a billentyűzethez", "Hogy lássa a beírt szót és kijavítsa. A szöveget nem menti és nem küldi sehová, a programnak nem kell internet.",
       "Figyelmeztetés az első indításkor — ez normális", "A béta még nem rendelkezik fizetős Apple- és Microsoft-aláírással. Mac: „Kész” → Rendszerbeállítások → Adatvédelem és biztonság → „Megnyitás mindenképp”. Windows: „További információ” → „Futtatás mindenképp”."],
  el: ["Αποστολή συνδέσμου σε μένα", "Ο σύνδεσμος αντιγράφηκε",
       "Είναι ασφαλές;", "Ανοιχτός κώδικας", `Όλος ο κώδικας είναι στο ${GH}: ο καθένας μπορεί να ελέγξει τι κάνει το πρόγραμμα.`,
       "Γιατί χρειάζεται πρόσβαση στο πληκτρολόγιο", "Για να βλέπει τη λέξη που γράψατε και να τη διορθώνει. Το κείμενο δεν αποθηκεύεται ούτε στέλνεται πουθενά· το πρόγραμμα δεν χρειάζεται internet.",
       "Μια προειδοποίηση στο πρώτο άνοιγμα είναι φυσιολογική", "Η beta δεν έχει ακόμη πληρωμένη υπογραφή Apple και Microsoft. Mac: «Τέλος» → Ρυθμίσεις συστήματος → Απόρρητο και ασφάλεια → «Άνοιγμα ούτως ή άλλως». Windows: «Περισσότερες πληροφορίες» → «Εκτέλεση ούτως ή άλλως»."],
  bg: ["Изпрати ми линка", "Линкът е копиран",
       "Безопасно ли е?", "Отворен код", `Целият код е в ${GH} — всеки може да провери какво прави програмата.`,
       "Защо е нужен достъп до клавиатурата", "За да вижда написаната дума и да я поправи. Текстът не се пази и не се изпраща никъде; програмата не се нуждае от интернет.",
       "Предупреждение при първо стартиране е нормално", "Бетата още няма платен подпис от Apple и Microsoft. Mac: „Готово“ → Системни настройки → Поверителност и сигурност → „Отвори въпреки това“. Windows: „Повече информация“ → „Изпълни въпреки това“."],
  he: ["שלחו לי את הקישור", "הקישור הועתק",
       "האם זה בטוח?", "קוד פתוח", `כל הקוד נמצא ב-${GH}: כל אחד יכול לבדוק מה התוכנה עושה.`,
       "למה נדרשת גישה למקלדת", "כדי לראות את המילה שהוקלדה ולתקן אותה. הטקסט לא נשמר ולא נשלח לשום מקום; התוכנה לא צריכה אינטרנט.",
       "אזהרה בהפעלה הראשונה היא תקינה", "לגרסת הבטא עדיין אין חתימה בתשלום של Apple ו-Microsoft. Mac: „סיום” ← הגדרות המערכת ← פרטיות ואבטחה ← „פתח בכל זאת”. Windows: „מידע נוסף” ← „הפעל בכל זאת”."],
  ar: ["أرسل الرابط إليّ", "تم نسخ الرابط",
       "هل هو آمن؟", "مفتوح المصدر", `كل الشيفرة على ${GH}: يمكن لأي شخص التحقق مما يفعله البرنامج.`,
       "لماذا يحتاج الوصول إلى لوحة المفاتيح", "ليرى الكلمة المكتوبة ويصححها. لا يُحفظ النص ولا يُرسل إلى أي مكان، والبرنامج لا يحتاج إلى الإنترنت.",
       "ظهور تحذير عند التشغيل الأول أمر طبيعي", "النسخة التجريبية ليست موقّعة بعد بشهادة مدفوعة من Apple وMicrosoft. ‏Mac: «تم» ← إعدادات النظام ← الخصوصية والأمن ← «فتح على أي حال». ‏Windows: «مزيد من المعلومات» ← «تشغيل على أي حال»."],
  hi: ["लिंक ख़ुद को भेजें", "लिंक कॉपी हो गया",
       "क्या यह सुरक्षित है?", "ओपन सोर्स", `पूरा कोड ${GH} पर है — कोई भी जाँच सकता है कि प्रोग्राम क्या करता है।`,
       "कीबोर्ड एक्सेस क्यों चाहिए", "टाइप किया शब्द देखने और उसे ठीक करने के लिए। टेक्स्ट न सहेजा जाता है, न कहीं भेजा जाता है; प्रोग्राम को इंटरनेट की ज़रूरत नहीं।",
       "पहली बार खोलने पर चेतावनी आना सामान्य है", "बीटा संस्करण पर अभी Apple और Microsoft का सशुल्क डिजिटल हस्ताक्षर नहीं है। Mac: “हो गया” (Done) → सिस्टम सेटिंग्स (System Settings) → गोपनीयता और सुरक्षा (Privacy & Security) → “फिर भी खोलें” (Open Anyway)। Windows: “अधिक जानकारी” (More info) → “फिर भी चलाएँ” (Run anyway)।"],
  ko: ["나에게 링크 보내기", "링크를 복사했습니다",
       "안전한가요?", "오픈 소스", `모든 코드가 ${GH}에 있어 누구나 프로그램이 하는 일을 확인할 수 있습니다.`,
       "키보드 접근 권한이 필요한 이유", "입력한 단어를 보고 고치기 위해서입니다. 텍스트는 저장되거나 어디로도 전송되지 않으며 인터넷이 필요 없습니다.",
       "처음 실행할 때 경고가 뜨는 것은 정상입니다", "베타에는 아직 Apple과 Microsoft의 유료 서명이 없습니다. Mac: '완료' → 시스템 설정 → 개인정보 보호 및 보안 → '그래도 열기'. Windows: '추가 정보' → '실행'."],
  zh: ["把链接发给自己", "链接已复制", "它安全吗？", "安全透明", `所有源代码均托管在 ${GH} 上，任何人都可以审查代码。`, "为什么它需要键盘访问权限", "仅用于识别你输入的文本并进行纠错。软件不会保存或向任何地方发送输入内容，且应用本身无需联网。", "首次启动时提示安全警告是正常现象", "测试版尚未购买昂贵的 Apple 或 Microsoft 开发者签名证书。Mac：点击“好” → 系统设置 → 隐私与安全性 → 点击“仍要打开”。Windows：点击“更多信息” → “仍要运行”。"],
};
const CMP_KEYS = ["cmpH", "cmpAuto", "cmpFix", "cmpUk", "cmpLangs", "cmpApps", "cmpData", "cmpOpen", "cmpPrice", "cmpFree", "cmpPersonal", "cmpYear", "cmpOnce", "cmpPaid", "cmpBeta", "cmpPairs", "cmpUpd", "cmpStats", "cmpNoPd", "cmpDiag", "cmpLic", "cmpNote"];
const CMP = {
  en: ["AURA and other switchers", "Auto-correction", "Fix a word or selection by key", "Ukrainian auto-correction", "Languages", "Per-app rules and exclusions", "Network and data", "Open source", "Price", "Free", "Free for personal use", "year", "once", "Paid licence", "beta", "EN + 5 (auto)", "Network only for updates you ask for", "Sends usage statistics", "No personal data", "Collects diagnostics", "Network for licence and updates", "From the products’ official pages, December 2026. “—” means not stated there. Names are trademarks of their owners."],
  uk: ["AURA та інші перемикачі", "Автовиправлення", "Виправити слово чи виділене клавішею", "Автовиправлення української", "Мови", "Правила для програм і винятки", "Мережа і дані", "Відкритий код", "Ціна", "Безкоштовно", "Безкоштовно для особистого", "рік", "разово", "Платна ліцензія", "бета", "EN + 5 (авто)", "Мережа лише для оновлень за вашим натиском", "Надсилає статистику", "Без особистих даних", "Збирає діагностику", "Мережа для ліцензії й оновлень", "За офіційними сторінками програм, грудень 2026. «—» — там не вказано. Назви — торгові марки їхніх власників."],
  pl: ["AURA i inne przełączniki", "Autokorekta", "Poprawianie słowa lub zaznaczenia klawiszem", "Autokorekta ukraińskiego", "Języki", "Reguły dla aplikacji i wyjątki", "Sieć i dane", "Otwarty kod", "Cena", "Za darmo", "Za darmo do użytku osobistego", "rok", "jednorazowo", "Płatna licencja", "beta", "EN + 5 (auto)", "Sieć tylko dla aktualizacji na Twoje żądanie", "Wysyła statystyki użycia", "Bez danych osobowych", "Zbiera diagnostykę", "Sieć dla licencji i aktualizacji", "Według oficjalnych stron programów, grudzień 2026. „—” — nie podano. Nazwy są znakami towarowymi właścicieli."],
  de: ["AURA und andere Umschalter", "Autokorrektur", "Wort oder Auswahl per Taste korrigieren", "Autokorrektur für Ukrainisch", "Sprachen", "Regeln je App und Ausnahmen", "Netzwerk und Daten", "Open Source", "Preis", "Kostenlos", "Kostenlos für private Nutzung", "Jahr", "einmalig", "Kostenpflichtige Lizenz", "Beta", "EN + 5 (auto)", "Netzwerk nur für Updates auf Ihren Klick", "Sendet Nutzungsstatistiken", "Keine personenbezogenen Daten", "Sammelt Diagnosedaten", "Netzwerk für Lizenz und Updates", "Laut offiziellen Seiten der Programme, Dezember 2026. „—“: dort nicht angegeben. Namen sind Marken ihrer Inhaber."],
  es: ["AURA y otros conmutadores", "Autocorrección", "Corregir palabra o selección con una tecla", "Autocorrección en ucraniano", "Idiomas", "Reglas por aplicación y excepciones", "Red y datos", "Código abierto", "Precio", "Gratis", "Gratis para uso personal", "año", "pago único", "Licencia de pago", "beta", "EN + 5 (auto)", "Red solo para las actualizaciones que pidas", "Envía estadísticas de uso", "Sin datos personales", "Recopila diagnósticos", "Red para licencia y actualizaciones", "Según las páginas oficiales, diciembre de 2026. «—»: no se indica. Los nombres son marcas de sus propietarios."],
  fr: ["AURA et les autres sélecteurs", "Correction automatique", "Corriger un mot ou la sélection au clavier", "Correction automatique en ukrainien", "Langues", "Règles par application et exceptions", "Réseau et données", "Code ouvert", "Prix", "Gratuit", "Gratuit pour un usage personnel", "an", "une fois", "Licence payante", "bêta", "EN + 5 (auto)", "Réseau uniquement pour les mises à jour demandées", "Envoie des statistiques d’usage", "Aucune donnée personnelle", "Collecte des diagnostics", "Réseau pour la licence et les mises à jour", "D’après les pages officielles, décembre 2026. « — » : non indiqué. Les noms sont des marques de leurs propriétaires."],
  it: ["AURA e gli altri commutatori", "Correzione automatica", "Correggere parola o selezione con un tasto", "Correzione automatica dell’ucraino", "Lingue", "Regole per app ed eccezioni", "Rete e dati", "Codice aperto", "Prezzo", "Gratis", "Gratis per uso personale", "anno", "una tantum", "Licenza a pagamento", "beta", "EN + 5 (auto)", "Rete solo per gli aggiornamenti richiesti", "Invia statistiche d’uso", "Nessun dato personale", "Raccoglie dati diagnostici", "Rete per licenza e aggiornamenti", "Dalle pagine ufficiali, dicembre 2026. «—»: non indicato. I nomi sono marchi dei rispettivi proprietari."],
  pt: ["AURA e outros alternadores", "Correção automática", "Corrigir palavra ou seleção com uma tecla", "Correção automática de ucraniano", "Idiomas", "Regras por aplicação e exceções", "Rede e dados", "Código aberto", "Preço", "Grátis", "Grátis para uso pessoal", "ano", "pagamento único", "Licença paga", "beta", "EN + 5 (auto)", "Rede só para as atualizações que pedir", "Envia estatísticas de uso", "Sem dados pessoais", "Recolhe diagnósticos", "Rede para licença e atualizações", "Segundo as páginas oficiais, dezembro de 2026. «—»: não indicado. Os nomes são marcas dos respetivos donos."],
  tr: ["AURA ve diğer değiştiriciler", "Otomatik düzeltme", "Sözcüğü veya seçimi tuşla düzeltme", "Ukraynaca otomatik düzeltme", "Diller", "Uygulama kuralları ve istisnalar", "Ağ ve veriler", "Açık kaynak", "Fiyat", "Ücretsiz", "Kişisel kullanım için ücretsiz", "yıl", "tek seferlik", "Ücretli lisans", "beta", "EN + 5 (oto)", "Ağ yalnızca istediğiniz güncellemeler için", "Kullanım istatistiği gönderir", "Kişisel veri yok", "Tanılama verisi toplar", "Lisans ve güncellemeler için ağ", "Programların resmi sayfalarına göre, Aralık 2026. “—”: belirtilmemiş. Adlar sahiplerinin ticari markalarıdır."],
  nl: ["AURA en andere schakelaars", "Autocorrectie", "Woord of selectie met een toets herstellen", "Autocorrectie voor Oekraïens", "Talen", "Regels per app en uitzonderingen", "Netwerk en gegevens", "Open source", "Prijs", "Gratis", "Gratis voor persoonlijk gebruik", "jaar", "eenmalig", "Betaalde licentie", "bèta", "EN + 5 (auto)", "Netwerk alleen voor updates die je vraagt", "Verstuurt gebruiksstatistieken", "Geen persoonsgegevens", "Verzamelt diagnostiek", "Netwerk voor licentie en updates", "Volgens de officiële pagina’s, december 2026. ‘—’: daar niet vermeld. Namen zijn merken van hun eigenaars."],
  cs: ["AURA a další přepínače", "Automatické opravy", "Oprava slova nebo výběru klávesou", "Automatické opravy ukrajinštiny", "Jazyky", "Pravidla pro aplikace a výjimky", "Síť a data", "Otevřený kód", "Cena", "Zdarma", "Zdarma pro osobní použití", "rok", "jednorázově", "Placená licence", "beta", "EN + 5 (auto)", "Síť jen pro aktualizace na vaše vyžádání", "Odesílá statistiky používání", "Žádné osobní údaje", "Sbírá diagnostiku", "Síť pro licenci a aktualizace", "Podle oficiálních stránek programů, prosinec 2026. „—“: neuvedeno. Názvy jsou ochranné známky vlastníků."],
  sv: ["AURA och andra växlare", "Autokorrigering", "Rätta ord eller markering med en tangent", "Autokorrigering av ukrainska", "Språk", "Appregler och undantag", "Nätverk och data", "Öppen källkod", "Pris", "Gratis", "Gratis för privat bruk", "år", "engångs", "Betald licens", "beta", "EN + 5 (auto)", "Nätverk bara för uppdateringar du begär", "Skickar användningsstatistik", "Inga personuppgifter", "Samlar diagnostik", "Nätverk för licens och uppdateringar", "Enligt programmens officiella sidor, december 2026. ”—”: anges inte där. Namnen är ägarnas varumärken."],
  fi: ["AURA ja muut vaihtajat", "Automaattinen korjaus", "Sanan tai valinnan korjaus näppäimellä", "Ukrainan automaattinen korjaus", "Kielet", "Sovellussäännöt ja poikkeukset", "Verkko ja tiedot", "Avoin lähdekoodi", "Hinta", "Ilmainen", "Ilmainen henkilökohtaiseen käyttöön", "vuosi", "kertamaksu", "Maksullinen lisenssi", "beta", "EN + 5 (auto)", "Verkko vain pyytämiisi päivityksiin", "Lähettää käyttötilastoja", "Ei henkilötietoja", "Kerää diagnostiikkaa", "Verkko lisenssiin ja päivityksiin", "Ohjelmien virallisten sivujen mukaan, joulukuu 2026. ”—”: ei mainita. Nimet ovat omistajiensa tavaramerkkejä."],
  ro: ["AURA și alte comutatoare", "Corectare automată", "Corectarea cuvântului sau selecției cu o tastă", "Corectare automată pentru ucraineană", "Limbi", "Reguli pe aplicații și excepții", "Rețea și date", "Cod deschis", "Preț", "Gratuit", "Gratuit pentru uz personal", "an", "o singură dată", "Licență plătită", "beta", "EN + 5 (auto)", "Rețea doar pentru actualizările cerute", "Trimite statistici de utilizare", "Fără date personale", "Colectează diagnostice", "Rețea pentru licență și actualizări", "Conform paginilor oficiale, decembrie 2026. „—”: nu se menționează. Numele sunt mărci ale proprietarilor."],
  hu: ["AURA és más váltók", "Automatikus javítás", "Szó vagy kijelölés javítása billentyűvel", "Ukrán automatikus javítása", "Nyelvek", "Alkalmazásszabályok és kivételek", "Hálózat és adatok", "Nyílt forráskód", "Ár", "Ingyenes", "Személyes használatra ingyenes", "év", "egyszeri", "Fizetős licenc", "béta", "EN + 5 (auto)", "Hálózat csak a kért frissítésekhez", "Használati statisztikát küld", "Nincs személyes adat", "Diagnosztikát gyűjt", "Hálózat a licenchez és frissítésekhez", "A programok hivatalos oldalai alapján, 2026. december. „—”: ott nem szerepel. A nevek tulajdonosaik védjegyei."],
  el: ["Το AURA και άλλοι εναλλάκτες", "Αυτόματη διόρθωση", "Διόρθωση λέξης ή επιλογής με πλήκτρο", "Αυτόματη διόρθωση ουκρανικών", "Γλώσσες", "Κανόνες ανά εφαρμογή και εξαιρέσεις", "Δίκτυο και δεδομένα", "Ανοιχτός κώδικας", "Τιμή", "Δωρεάν", "Δωρεάν για προσωπική χρήση", "έτος", "εφάπαξ", "Άδεια επί πληρωμή", "beta", "EN + 5 (αυτόματα)", "Δίκτυο μόνο για ενημερώσεις που ζητάτε", "Στέλνει στατιστικά χρήσης", "Χωρίς προσωπικά δεδομένα", "Συλλέγει διαγνωστικά", "Δίκτυο για άδεια και ενημερώσεις", "Από τις επίσημες σελίδες, Δεκέμβριος 2026. «—»: δεν αναφέρεται. Τα ονόματα είναι σήματα των κατόχων τους."],
  bg: ["AURA и други превключватели", "Автокорекция", "Поправка на дума или избран текст с клавиш", "Автокорекция на украински", "Езици", "Правила за приложения и изключения", "Мрежа и данни", "Отворен код", "Цена", "Безплатно", "Безплатно за лична употреба", "година", "еднократно", "Платен лиценз", "бета", "EN + 5 (авто)", "Мрежа само за поискани от вас обновления", "Изпраща статистика", "Без лични данни", "Събира диагностика", "Мрежа за лиценз и обновления", "По официалните страници, декември 2026. „—“: не е посочено. Имената са марки на собствениците им."],
  he: ["AURA ומחליפי פריסה אחרים", "תיקון אוטומטי", "תיקון מילה או בחירה במקש", "תיקון אוטומטי באוקראינית", "שפות", "כללים לכל יישום וחריגים", "רשת ונתונים", "קוד פתוח", "מחיר", "חינם", "חינם לשימוש אישי", "שנה", "חד-פעמי", "רישיון בתשלום", "בטא", "EN + 5 (אוטו׳)", "רשת רק לעדכונים לפי בקשתך", "שולח סטטיסטיקת שימוש", "ללא מידע אישי", "אוסף נתוני אבחון", "רשת לרישיון ולעדכונים", "לפי הדפים הרשמיים, דצמבר 2026. „—”: לא צוין. השמות הם סימנים מסחריים של בעליהם."],
  ar: ["AURA ومبدّلات أخرى", "التصحيح التلقائي", "تصحيح كلمة أو تحديد بمفتاح", "التصحيح التلقائي للأوكرانية", "اللغات", "قواعد للتطبيقات واستثناءات", "الشبكة والبيانات", "مفتوح المصدر", "السعر", "مجاني", "مجاني للاستخدام الشخصي", "سنة", "مرة واحدة", "رخصة مدفوعة", "تجريبي", "EN + 5 (تلقائي)", "الشبكة للتحديثات التي تطلبها فقط", "يرسل إحصاءات الاستخدام", "دون بيانات شخصية", "يجمع بيانات التشخيص", "الشبكة للرخصة والتحديثات", "وفق الصفحات الرسمية، ديسمبر 2026. «—»: غير مذكور. الأسماء علامات تجارية لأصحابها."],
  hi: ["AURA और अन्य स्विचर", "स्वतः सुधार", "कुंजी से शब्द या चयन ठीक करना", "यूक्रेनी का स्वतः सुधार", "भाषाएँ", "ऐप के नियम और अपवाद", "नेटवर्क और डेटा", "ओपन सोर्स", "कीमत", "मुफ़्त", "निजी उपयोग के लिए मुफ़्त", "वर्ष", "एक बार", "सशुल्क लाइसेंस", "बीटा", "EN + 5 (ऑटो)", "नेटवर्क केवल आपके कहने पर अपडेट के लिए", "उपयोग के आँकड़े भेजता है", "कोई निजी डेटा नहीं", "निदान डेटा लेता है", "लाइसेंस और अपडेट के लिए नेटवर्क", "आधिकारिक पृष्ठों के अनुसार, दिसंबर 2026। “—”: वहाँ नहीं बताया गया। नाम उनके स्वामियों के ट्रेडमार्क हैं।"],
  ko: ["AURA와 다른 전환 프로그램", "자동 수정", "키로 단어나 선택 영역 고치기", "우크라이나어 자동 수정", "언어", "앱별 규칙과 예외", "네트워크와 데이터", "오픈 소스", "가격", "무료", "개인용 무료", "년", "1회 결제", "유료 라이선스", "베타", "EN + 5 (자동)", "요청한 업데이트 때만 네트워크 사용", "사용 통계 전송", "개인정보 없음", "진단 정보 수집", "라이선스와 업데이트용 네트워크", "각 프로그램 공식 페이지 기준, 2026년 12월. “—”: 명시되지 않음. 이름은 각 소유자의 상표입니다."],
  zh: ["AURA 与其他切换工具", "自动更正", "用按键修正单词或选中文本", "乌克兰语自动更正", "语言", "按应用设置与排除", "网络与数据", "开源", "价格", "免费", "个人使用免费", "年", "一次性", "付费授权", "测试版", "EN + 5（自动）", "仅在您检查更新时联网", "发送使用统计", "不含个人数据", "收集诊断数据", "联网用于授权和更新", "依据各软件官方页面，2026年12月。“—”表示页面未说明。名称为各所有者的商标。"],
  be: ["AURA і іншыя пераключальнікі", "Аўтавыпраўленне", "Выправіць слова ці вылучанае клавішай", "Аўтавыпраўленне ўкраінскай", "Мовы", "Правілы для праграм і выключэнні", "Сетка і даныя", "Адкрыты код", "Цана", "Бясплатна", "Бясплатна для асабістага", "год", "разова", "Платная ліцэнзія", "бэта", "EN + 5 (аўта)", "Сетка толькі для абнаўленняў па вашым націску", "Адпраўляе статыстыку", "Без асабістых даных", "Збірае дыягностыку", "Сетка для ліцэнзіі і абнаўленняў", "Паводле афіцыйных старонак, снежань 2026. «—»: там не пазначана. Назвы — таварныя знакі ўладальнікаў."],
  kk: ["AURA және басқа ауыстырғыштар", "Автотүзету", "Сөзді не белгіленгенді пернемен түзету", "Украин тілін автотүзету", "Тілдер", "Бағдарлама ережелері мен ерекшеліктер", "Желі және деректер", "Ашық код", "Бағасы", "Тегін", "Жеке пайдалануға тегін", "жыл", "бір рет", "Ақылы лицензия", "бета", "EN + 5 (авто)", "Желі тек сіз сұраған жаңартуларға", "Пайдалану статистикасын жібереді", "Жеке деректерсіз", "Диагностика жинайды", "Лицензия мен жаңартуға желі", "Ресми беттер бойынша, 2026 ж. желтоқсан. «—»: көрсетілмеген. Атаулар иелерінің сауда белгілері."],
  ky: ["AURA жана башка которгучтар", "Автотүзөтүү", "Сөздү же белгиленгенди баскыч менен оңдоо", "Украин тилин автотүзөтүү", "Тилдер", "Программа эрежелери жана өзгөчөлөр", "Тармак жана маалымат", "Ачык код", "Баасы", "Акысыз", "Жеке колдонууга акысыз", "жыл", "бир жолу", "Акылуу лицензия", "бета", "EN + 5 (авто)", "Тармак сиз сураган жаңыртууга гана", "Колдонуу статистикасын жөнөтөт", "Жеке маалыматсыз", "Диагностика чогултат", "Лицензия жана жаңыртуу үчүн тармак", "Расмий барактар боюнча, 2026-ж. декабрь. «—»: көрсөтүлгөн эмес. Аталыштар ээлеринин соода белгилери."],
  ka: ["AURA და სხვა გადამრთველები", "ავტოკორექტირება", "სიტყვის ან მონიშნულის გასწორება კლავიშით", "უკრაინულის ავტოკორექტირება", "ენები", "აპების წესები და გამონაკლისები", "ქსელი და მონაცემები", "ღია კოდი", "ფასი", "უფასო", "უფასო პირადი გამოყენებისთვის", "წელი", "ერთჯერადად", "ფასიანი ლიცენზია", "ბეტა", "EN + 5 (ავტო)", "ქსელი მხოლოდ თქვენ მიერ მოთხოვნილი განახლებისთვის", "აგზავნის გამოყენების სტატისტიკას", "პირადი მონაცემების გარეშე", "აგროვებს დიაგნოსტიკას", "ქსელი ლიცენზიისა და განახლებისთვის", "ოფიციალური გვერდების მიხედვით, 2026 წლის დეკემბერი. „—“: არ არის მითითებული. სახელები მფლობელების სავაჭრო ნიშნებია."],
  hy: ["AURA-ն և այլ փոխարկիչներ", "Ավտոուղղում", "Բառի կամ ընտրվածի ուղղում ստեղնով", "Ուկրաիներենի ավտոուղղում", "Լեզուներ", "Հավելվածների կանոններ և բացառություններ", "Ցանց և տվյալներ", "Բաց կոդ", "Գին", "Անվճար", "Անվճար անձնական օգտագործման համար", "տարի", "մեկանգամյա", "Վճարովի լիցենզիա", "բետա", "EN + 5 (ավտո)", "Ցանց միայն ձեր պահանջած թարմացումների համար", "Ուղարկում է օգտագործման վիճակագրություն", "Առանց անձնական տվյալների", "Հավաքում է ախտորոշիչ տվյալներ", "Ցանց լիցենզիայի և թարմացումների համար", "Ըստ պաշտոնական էջերի, 2026 թ. դեկտեմբեր։ «—»՝ նշված չէ։ Անունները սեփականատերերի ապրանքանիշերն են։"],
  az: ["AURA və digər dəyişdiricilər", "Avtodüzəliş", "Sözü və ya seçimi düymə ilə düzəltmək", "Ukrayna dilində avtodüzəliş", "Dillər", "Proqram qaydaları və istisnalar", "Şəbəkə və məlumat", "Açıq kod", "Qiymət", "Pulsuz", "Şəxsi istifadə üçün pulsuz", "il", "birdəfəlik", "Ödənişli lisenziya", "beta", "EN + 5 (avto)", "Şəbəkə yalnız istədiyiniz yeniləmələr üçün", "İstifadə statistikası göndərir", "Şəxsi məlumat yoxdur", "Diaqnostika toplayır", "Lisenziya və yeniləmə üçün şəbəkə", "Rəsmi səhifələrə əsasən, dekabr 2026. “—”: göstərilməyib. Adlar sahiblərinin ticarət nişanlarıdır."],
  sr: ["AURA и други пребацивачи", "Аутоматска исправка", "Исправка речи или избора тастером", "Аутоматска исправка украјинског", "Језици", "Правила по апликацијама и изузеци", "Мрежа и подаци", "Отворени код", "Цена", "Бесплатно", "Бесплатно за личну употребу", "годишње", "једнократно", "Плаћена лиценца", "бета", "EN + 5 (ауто)", "Мрежа само за ажурирања на ваш захтев", "Шаље статистику коришћења", "Без личних података", "Прикупља дијагностику", "Мрежа за лиценцу и ажурирања", "Према званичним страницама, децембар 2026. „—“: није наведено. Називи су жигови власника."],
  mk: ["AURA и други префрлувачи", "Автоматска корекција", "Поправка на збор или избор со копче", "Автоматска корекција на украински", "Јазици", "Правила по апликации и исклучоци", "Мрежа и податоци", "Отворен код", "Цена", "Бесплатно", "Бесплатно за лична употреба", "година", "еднократно", "Платена лиценца", "бета", "EN + 5 (авто)", "Мрежа само за ажурирања на ваше барање", "Испраќа статистика", "Без лични податоци", "Собира дијагностика", "Мрежа за лиценца и ажурирања", "Според официјалните страници, декември 2026. „—“: не е наведено. Имињата се заштитни знаци на сопствениците."],
  sk: ["AURA a ďalšie prepínače", "Automatické opravy", "Oprava slova alebo výberu klávesom", "Automatické opravy ukrajinčiny", "Jazyky", "Pravidlá pre aplikácie a výnimky", "Sieť a údaje", "Otvorený kód", "Cena", "Zadarmo", "Zadarmo na osobné použitie", "rok", "jednorazovo", "Platená licencia", "beta", "EN + 5 (auto)", "Sieť len pre aktualizácie na vaše vyžiadanie", "Odosiela štatistiky používania", "Žiadne osobné údaje", "Zbiera diagnostiku", "Sieť pre licenciu a aktualizácie", "Podľa oficiálnych stránok programov, december 2026. „—“: neuvedené. Názvy sú ochranné známky vlastníkov."],
  hr: ["AURA i drugi prebacivači", "Automatski ispravak", "Ispravak riječi ili odabira tipkom", "Automatski ispravak ukrajinskog", "Jezici", "Pravila po aplikacijama i iznimke", "Mreža i podaci", "Otvoreni kod", "Cijena", "Besplatno", "Besplatno za osobnu upotrebu", "god.", "jednokratno", "Plaćena licenca", "beta", "EN + 5 (auto)", "Mreža samo za ažuriranja na vaš zahtjev", "Šalje statistiku korištenja", "Bez osobnih podataka", "Prikuplja dijagnostiku", "Mreža za licencu i ažuriranja", "Prema službenim stranicama, prosinac 2026. „—“: nije navedeno. Nazivi su žigovi vlasnika."],
  sl: ["AURA in drugi preklopniki", "Samodejni popravki", "Popravek besede ali izbora s tipko", "Samodejni popravki ukrajinščine", "Jeziki", "Pravila za programe in izjeme", "Omrežje in podatki", "Odprta koda", "Cena", "Brezplačno", "Brezplačno za osebno rabo", "leto", "enkratno", "Plačljiva licenca", "beta", "EN + 5 (samod.)", "Omrežje le za posodobitve, ki jih zahtevate", "Pošilja statistiko uporabe", "Brez osebnih podatkov", "Zbira diagnostiko", "Omrežje za licenco in posodobitve", "Po uradnih straneh programov, december 2026. »—«: tam ni navedeno. Imena so blagovne znamke lastnikov."],
  lt: ["AURA ir kiti perjungikliai", "Automatinis taisymas", "Žodžio ar pažymėto teksto taisymas klavišu", "Ukrainiečių kalbos automatinis taisymas", "Kalbos", "Programų taisyklės ir išimtys", "Tinklas ir duomenys", "Atviras kodas", "Kaina", "Nemokama", "Nemokama asmeniniam naudojimui", "metai", "vienkartinis", "Mokama licencija", "beta", "EN + 5 (auto)", "Tinklas tik jūsų prašomiems naujinimams", "Siunčia naudojimo statistiką", "Be asmens duomenų", "Renka diagnostiką", "Tinklas licencijai ir naujinimams", "Pagal oficialius puslapius, 2026 m. gruodis. „—“: ten nenurodyta. Pavadinimai yra savininkų prekių ženklai."],
  lv: ["AURA un citi pārslēdzēji", "Automātiskā labošana", "Vārda vai atlases labošana ar taustiņu", "Ukraiņu valodas automātiskā labošana", "Valodas", "Lietotņu noteikumi un izņēmumi", "Tīkls un dati", "Atvērtais kods", "Cena", "Bez maksas", "Bez maksas personīgai lietošanai", "gads", "vienreiz", "Maksas licence", "beta", "EN + 5 (auto)", "Tīkls tikai jūsu pieprasītiem atjauninājumiem", "Sūta lietošanas statistiku", "Bez personas datiem", "Vāc diagnostiku", "Tīkls licencei un atjauninājumiem", "Pēc oficiālajām lapām, 2026. gada decembris. “—”: tur nav norādīts. Nosaukumi ir īpašnieku preču zīmes."],
  et: ["AURA ja teised vahetajad", "Automaatparandus", "Sõna või valiku parandamine klahviga", "Ukraina keele automaatparandus", "Keeled", "Rakenduste reeglid ja erandid", "Võrk ja andmed", "Avatud lähtekood", "Hind", "Tasuta", "Isiklikuks kasutuseks tasuta", "aasta", "ühekordne", "Tasuline litsents", "beeta", "EN + 5 (auto)", "Võrk ainult teie soovitud uuendusteks", "Saadab kasutusstatistikat", "Isikuandmeid pole", "Kogub diagnostikat", "Võrk litsentsiks ja uuendusteks", "Programmide ametlike lehtede järgi, detsember 2026. „—“: seal pole märgitud. Nimed on omanike kaubamärgid."],
  da: ["AURA og andre skiftere", "Autokorrektur", "Ret ord eller markering med en tast", "Autokorrektur af ukrainsk", "Sprog", "Appregler og undtagelser", "Netværk og data", "Åben kildekode", "Pris", "Gratis", "Gratis til privat brug", "år", "engangs", "Betalt licens", "beta", "EN + 5 (auto)", "Netværk kun til opdateringer, du beder om", "Sender brugsstatistik", "Ingen persondata", "Indsamler diagnostik", "Netværk til licens og opdateringer", "Ifølge programmernes officielle sider, december 2026. „—“: ikke oplyst. Navnene er ejernes varemærker."],
  nb: ["AURA og andre byttere", "Autokorrektur", "Rett ord eller markering med en tast", "Autokorrektur for ukrainsk", "Språk", "Appregler og unntak", "Nettverk og data", "Åpen kildekode", "Pris", "Gratis", "Gratis til privat bruk", "år", "engangs", "Betalt lisens", "beta", "EN + 5 (auto)", "Nettverk kun for oppdateringer du ber om", "Sender bruksstatistikk", "Ingen personopplysninger", "Samler diagnostikk", "Nettverk for lisens og oppdateringer", "Ifølge programmenes offisielle sider, desember 2026. «—»: ikke oppgitt. Navnene er eiernes varemerker."],
  is: ["AURA og aðrir skiptar", "Sjálfvirk leiðrétting", "Leiðrétta orð eða val með lykli", "Sjálfvirk leiðrétting úkraínsku", "Tungumál", "Reglur fyrir forrit og undantekningar", "Net og gögn", "Opinn kóði", "Verð", "Ókeypis", "Ókeypis til einkanota", "ár", "eitt skipti", "Greitt leyfi", "beta", "EN + 5 (sjálfv.)", "Net aðeins fyrir uppfærslur sem þú biður um", "Sendir notkunartölfræði", "Engin persónugögn", "Safnar greiningargögnum", "Net fyrir leyfi og uppfærslur", "Samkvæmt opinberum síðum, desember 2026. „—“: ekki tekið fram. Nöfnin eru vörumerki eigenda sinna."],
  sq: ["AURA dhe ndërrues të tjerë", "Korrigjim automatik", "Ndreq fjalën ose përzgjedhjen me tast", "Korrigjim automatik i ukrainishtes", "Gjuhë", "Rregulla për aplikacione dhe përjashtime", "Rrjeti dhe të dhënat", "Kod i hapur", "Çmimi", "Falas", "Falas për përdorim personal", "vit", "një herë", "Licencë me pagesë", "beta", "EN + 5 (auto)", "Rrjet vetëm për përditësimet që kërkoni", "Dërgon statistika përdorimi", "Pa të dhëna personale", "Mbledh diagnostikë", "Rrjet për licencën dhe përditësimet", "Sipas faqeve zyrtare, dhjetor 2026. “—”: nuk përmendet. Emrat janë marka të pronarëve."],
  fa: ["AURA و دیگر تغییردهنده‌ها", "تصحیح خودکار", "اصلاح واژه یا متن انتخابی با کلید", "تصحیح خودکار اوکراینی", "زبان‌ها", "قواعد برنامه‌ها و استثناها", "شبکه و داده‌ها", "متن‌باز", "قیمت", "رایگان", "رایگان برای استفادهٔ شخصی", "سال", "یک‌باره", "مجوز پولی", "بتا", "EN + 5 (خودکار)", "شبکه فقط برای به‌روزرسانی به درخواست شما", "آمار استفاده می‌فرستد", "بدون دادهٔ شخصی", "داده‌های عیب‌یابی جمع می‌کند", "شبکه برای مجوز و به‌روزرسانی", "بر پایهٔ صفحه‌های رسمی، دسامبر ۲۰۲۶. «—»: ذکر نشده است. نام‌ها نشان تجاری صاحبانشان‌اند."],
  vi: ["AURA và các trình chuyển khác", "Tự động sửa", "Sửa từ hoặc vùng chọn bằng phím", "Tự động sửa tiếng Ukraina", "Ngôn ngữ", "Quy tắc theo ứng dụng và ngoại lệ", "Mạng và dữ liệu", "Mã nguồn mở", "Giá", "Miễn phí", "Miễn phí cho cá nhân", "năm", "một lần", "Giấy phép trả phí", "beta", "EN + 5 (tự động)", "Chỉ dùng mạng khi bạn yêu cầu cập nhật", "Gửi thống kê sử dụng", "Không có dữ liệu cá nhân", "Thu thập chẩn đoán", "Dùng mạng cho giấy phép và cập nhật", "Theo trang chính thức, tháng 12/2026. “—”: không nêu. Tên là nhãn hiệu của chủ sở hữu."],
  tg: ["AURA ва дигар ивазкунакҳо", "Ислоҳи худкор", "Ислоҳи калима ё интихоб бо тугма", "Ислоҳи худкори украинӣ", "Забонҳо", "Қоидаҳои барнома ва истисноҳо", "Шабака ва маълумот", "Рамзи кушод", "Нарх", "Ройгон", "Барои истифодаи шахсӣ ройгон", "сол", "якдафъаина", "Иҷозатномаи пулакӣ", "бета", "EN + 5 (худкор)", "Шабака танҳо барои навсозиҳои дархостӣ", "Омори истифода мефиристад", "Бе маълумоти шахсӣ", "Маълумоти ташхисӣ ҷамъ мекунад", "Шабака барои иҷозатнома ва навсозӣ", "Аз рӯи саҳифаҳои расмӣ, декабри 2026. «—»: зикр нашудааст. Номҳо тамғаҳои молии соҳибонанд."],
  mn: ["AURA ба бусад сэлгэгч", "Автомат засвар", "Үг эсвэл сонголтыг товчоор засах", "Украин хэлний автомат засвар", "Хэлүүд", "Апп-ын дүрэм ба үл хамаарах зүйл", "Сүлжээ ба өгөгдөл", "Нээлттэй код", "Үнэ", "Үнэгүй", "Хувийн хэрэглээнд үнэгүй", "жил", "нэг удаа", "Төлбөртэй лиценз", "бета", "EN + 5 (авто)", "Зөвхөн таны хүссэн шинэчлэлд сүлжээ", "Хэрэглээний статистик илгээдэг", "Хувийн өгөгдөлгүй", "Оношилгооны мэдээлэл цуглуулдаг", "Лиценз, шинэчлэлд сүлжээ", "Албан ёсны хуудсаар, 2026 оны 12-р сар. «—»: тэнд дурдаагүй. Нэрс нь эзэмшигчдийн барааны тэмдэг."],
  tt: ["AURA һәм башка күчергечләр", "Автотөзәтү", "Сүзне яки сайланганны төймә белән төзәтү", "Украин телен автотөзәтү", "Телләр", "Программа кагыйдәләре һәм искәрмәләр", "Челтәр һәм мәгълүмат", "Ачык код", "Бәясе", "Бушлай", "Шәхси куллануга бушлай", "ел", "бер тапкыр", "Түләүле лицензия", "бета", "EN + 5 (авто)", "Челтәр сез сораган яңартуларга гына", "Куллану статистикасын җибәрә", "Шәхси мәгълүматсыз", "Диагностика җыя", "Лицензия һәм яңарту өчен челтәр", "Рәсми битләр буенча, 2026 ел, декабрь. «—»: күрсәтелмәгән. Исемнәр ияләренең сәүдә билгеләре."],
  uz: ["AURA va boshqa almashtirgichlar", "Avtotuzatish", "So‘z yoki tanlanganni tugma bilan tuzatish", "Ukrain tilida avtotuzatish", "Tillar", "Dastur qoidalari va istisnolar", "Tarmoq va maʼlumot", "Ochiq kod", "Narx", "Bepul", "Shaxsiy foydalanishga bepul", "yil", "bir martalik", "Pullik litsenziya", "beta", "EN + 5 (avto)", "Tarmoq faqat siz so‘ragan yangilanishlar uchun", "Foydalanish statistikasini yuboradi", "Shaxsiy maʼlumotsiz", "Diagnostika yig‘adi", "Litsenziya va yangilanish uchun tarmoq", "Rasmiy sahifalar bo‘yicha, 2026-yil dekabr. “—”: ko‘rsatilmagan. Nomlar egalarining savdo belgilari."],
  ga: ["AURA agus lascairí eile", "Uathcheartú", "Focal nó rogha a cheartú le heochair", "Uathcheartú na hÚcráinise", "Teangacha", "Rialacha aipeanna agus eisceachtaí", "Líonra agus sonraí", "Foinse oscailte", "Praghas", "Saor in aisce", "Saor in aisce don úsáid phearsanta", "bliain", "aon uair", "Ceadúnas íoctha", "béite", "EN + 5 (uath)", "Líonra do na nuashonruithe a iarrann tú amháin", "Seolann staitisticí úsáide", "Gan sonraí pearsanta", "Bailíonn sonraí diagnóiseacha", "Líonra don cheadúnas agus nuashonruithe", "De réir leathanaigh oifigiúla, Nollaig 2026. “—”: níl sé luaite. Is trádmharcanna na n-úinéirí iad na hainmneacha."],
  mt: ["AURA u swiċers oħra", "Korrezzjoni awtomatika", "Ikkoreġi kelma jew għażla b’buttuna", "Korrezzjoni awtomatika tal-Ukren", "Lingwi", "Regoli għall-apps u eċċezzjonijiet", "Netwerk u data", "Kodiċi miftuħ", "Prezz", "B’xejn", "B’xejn għall-użu personali", "sena", "darba", "Liċenzja bi ħlas", "beta", "EN + 5 (awto)", "Netwerk biss għall-aġġornamenti li titlob", "Jibgħat statistika tal-użu", "Bla data personali", "Jiġbor dijanjostika", "Netwerk għal-liċenzja u aġġornamenti", "Skont il-paġni uffiċjali, Diċembru 2026. “—”: mhux imsemmi. L-ismijiet huma trademarks tas-sidien."],
  cy: ["AURA a newidwyr eraill", "Awtogywiro", "Cywiro gair neu ddetholiad â bysell", "Awtogywiro Wcreineg", "Ieithoedd", "Rheolau apiau ac eithriadau", "Rhwydwaith a data", "Cod agored", "Pris", "Am ddim", "Am ddim at ddefnydd personol", "blwyddyn", "unwaith", "Trwydded â thâl", "beta", "EN + 5 (awto)", "Rhwydwaith ar gyfer diweddariadau y gofynnwch amdanynt yn unig", "Yn anfon ystadegau defnydd", "Dim data personol", "Yn casglu diagnosteg", "Rhwydwaith ar gyfer trwydded a diweddariadau", "Yn ôl y tudalennau swyddogol, Rhagfyr 2026. “—”: heb ei nodi. Nodau masnach eu perchnogion yw’r enwau."],
};
for (const k in T) { const e = CMP[k] || CMP.en; CMP_KEYS.forEach((key, i) => { if (T[k][key] === undefined) T[k][key] = e[i]; }); }
const EXTRA_KEYS = ["phoneBtn", "phoneCopied", "safeH", "safe1h", "safe1p", "safe2h", "safe2p", "safe3h", "safe3p"];
for (const k in T) { const e = EXTRA[k] || EXTRA.en; EXTRA_KEYS.forEach((key, i) => { if (T[k][key] === undefined) T[k][key] = e[i]; }); }  // a language may bring its own (i18n-more.js)
// FAQ (questions people ask in comments): uk and en; other languages show the English text
const PRIVACY = '<a href="https://klbk.github.io/aura-switcher/privacy/">';
const FAQ_KEYS = ["faqH", "faq1h", "faq1p", "faq2h", "faq2p", "faq3h", "faq3p", "faq4h", "faq4p", "faq5h", "faq5p", "faq6h", "faq6p", "faq7h", "faq7p"];
const FAQ = {
  uk: ["Часті питання",
       "Чи чіпає AURA паролі?", "Ні. У полі пароля AURA нічого не виправляє й не перетворює, подвійний ⇧ там лише перемикає розкладку. На Mac так само з запитом пароля без відлуння в терміналі (sudo, ssh).",
       "Чи працює вона в терміналі й редакторах коду?", "Так, AURA працює всюди, і в терміналі теж: там пишуть і звичайний текст будь-якою мовою. Команди й назви на кшталт <code>ls</code>, <code>git</code> чи <code>userName</code> вона не чіпає. Якщо в якійсь програмі заважає — меню → «Не працювати в цій програмі». На Windows у терміналі (і в терміналі VS Code) подвійний ⇧ без набраного слова лише перемикає розкладку й не перериває команду.",
       "Чи надсилає AURA мій текст кудись?", `Ні. Набраний текст не зберігається, не пишеться в журнали й нікуди не надсилається. В інтернет AURA виходить лише тоді, коли ви натискаєте «Перевірити оновлення…». Код відкритий на ${GH}, тож це може перевірити кожен. Докладно — ${PRIVACY}політика конфіденційності</a>.`,
       "А якщо я навмисно пишу латиницею?", "AURA виправляє слово, лише коли в поточній розкладці це не слово, а в іншій — слово. Тож <code>userName</code>, <code>git</code> чи <code>ls</code> лишаються як є. Іноді коротке латинське слово збігається зі словом іншою мовою (<code>rjl</code> → «код»): подвійний ⇧ одразу поверне його назад, а меню → «Мої слова…» назавжди вбереже від виправлення.",
       "Як виправити текст, набраний не тією розкладкою?", "Увімкнена AURA виправляє слово сама після пробілу. Якщо текст уже набраний, виділіть його й двічі натисніть Shift.",
       "Чи є аналог Punto Switcher для Mac?", "Так. AURA Switcher працює на macOS 13 і новіших та на Windows 10/11, безкоштовно.",
       "Чи ставить AURA апостроф і літеру ґ?", "Так, якщо ввімкнути в меню → «Налаштування»: «Автоапостроф (м'ясо)» і «Ґ там, де треба (ґрунт)». Типово вимкнено. AURA перевіряє слово за словником: «мясо» → «мʼясо», «грунт» → «ґрунт». Якщо слово вірне в обох написаннях, воно лишається як є."],
  en: ["FAQ",
       "Does AURA touch passwords?", "No. In a password field AURA fixes and converts nothing; double ⇧ there only switches the layout. On Mac the same goes for a password prompt that doesn't echo in a terminal (sudo, ssh).",
       "Does it work in terminals and code editors?", "Yes, AURA works everywhere, terminals included: people type plain text there too, in any language. Commands and names like <code>ls</code>, <code>git</code> or <code>userName</code> are left alone. If it gets in the way in some app, Menu → “Don't work in this app”. On Windows, in a terminal (the VS Code one too) double ⇧ with no word typed only switches the layout and doesn't interrupt the command.",
       "Does AURA send my text anywhere?", `No. Typed text is never stored, logged or sent anywhere. AURA goes online only when you click “Check for updates…”. The code is open on ${GH}, so anyone can check. Details: the ${PRIVACY}privacy policy</a>.`,
       "What if I type Latin on purpose?", "AURA fixes a word only when it isn't a word in the current layout but is one in another. So <code>userName</code>, <code>git</code> or <code>ls</code> stay as typed. Sometimes a short Latin word matches a word in another language (<code>rjl</code> → “код”): double ⇧ turns it straight back, and Menu → “My words…” keeps it from being fixed for good.",
       "How do I fix text typed in the wrong keyboard layout?", "With AURA on, the word is fixed after Space. For text already typed, select it and press Shift twice.",
       "Is there a Punto Switcher alternative for Mac?", "Yes. AURA Switcher runs on macOS 13 or later and Windows 10/11, free of charge.",
       "Does AURA add the Ukrainian apostrophe and ґ?", "Yes, if you turn it on in Menu → Settings: “Ukrainian: add the apostrophe (м'ясо)” and “Ukrainian: use ґ where needed (ґрунт)”. Both are off by default. AURA checks the word against the dictionary: «мясо» → «мʼясо», «грунт» → «ґрунт». A word that is correct both ways is left as typed."],
};
for (const k in T) { const e = FAQ[k] || FAQ.en; FAQ_KEYS.forEach((key, i) => { if (T[k][key] === undefined) T[k][key] = e[i]; }); }
// The app's menu, shown on the page (strings from engine.swift uiStrings)
const MENU_KEYS = ["menabled", "mauto", "msound", "mapp", "mexclude", "mappLang", "msettings", "mupdate", "mdonate", "mquit"];
const MENU = {
  en: ["Enabled", "Auto-correction", "Sound", "App: ", "Don't work in this app", "Language for this app", "Settings", "Check for updates", "Support AURA Switcher ☕", "Quit"],
  uk: ["Увімкнено", "Автовиправлення", "Звук", "Програма: ", "Не працювати в цій програмі", "Мова для цієї програми", "Налаштування", "Перевірити оновлення", "Підтримати AURA Switcher ☕", "Вихід"],
  pl: ["Włączone", "Autokorekta", "Dźwięk", "Aplikacja: ", "Nie działaj w tej aplikacji", "Język dla tej aplikacji", "Ustawienia", "Sprawdź aktualizacje", "Wesprzyj AURA Switcher ☕", "Zakończ"],
  de: ["Aktiviert", "Autokorrektur", "Ton", "App: ", "In dieser App nicht aktiv", "Sprache für diese App", "Einstellungen", "Nach Updates suchen", "AURA Switcher unterstützen ☕", "Beenden"],
  es: ["Activado", "Autocorrección", "Sonido", "App: ", "No funcionar en esta app", "Idioma para esta app", "Ajustes", "Buscar actualizaciones", "Apoyar AURA Switcher ☕", "Salir"],
  fr: ["Activé", "Correction automatique", "Son", "App : ", "Ne pas fonctionner dans cette app", "Langue pour cette app", "Réglages", "Rechercher des mises à jour", "Soutenir AURA Switcher ☕", "Quitter"],
  it: ["Attivo", "Correzione automatica", "Suono", "App: ", "Non funzionare in questa app", "Lingua per questa app", "Impostazioni", "Controlla aggiornamenti", "Sostieni AURA Switcher ☕", "Esci"],
  pt: ["Ativado", "Correção automática", "Som", "App: ", "Não funcionar nesta app", "Idioma para esta app", "Definições", "Procurar atualizações", "Apoiar o AURA Switcher ☕", "Sair"],
  tr: ["Etkin", "Otomatik düzeltme", "Ses", "Uygulama: ", "Bu uygulamada çalışma", "Bu uygulama için dil", "Ayarlar", "Güncellemeleri denetle", "AURA Switcher'ı destekle ☕", "Çık"],
  nl: ["Ingeschakeld", "Autocorrectie", "Geluid", "App: ", "Niet werken in deze app", "Taal voor deze app", "Instellingen", "Zoek naar updates", "Steun AURA Switcher ☕", "Stop"],
  cs: ["Zapnuto", "Automatické opravy", "Zvuk", "Aplikace: ", "Nefungovat v této aplikaci", "Jazyk pro tuto aplikaci", "Nastavení", "Zkontrolovat aktualizace", "Podpořit AURA Switcher ☕", "Ukončit"],
  sv: ["Aktiverad", "Autokorrigering", "Ljud", "App: ", "Arbeta inte i den här appen", "Språk för den här appen", "Inställningar", "Sök efter uppdateringar", "Stöd AURA Switcher ☕", "Avsluta"],
  fi: ["Käytössä", "Automaattinen korjaus", "Ääni", "Ohjelma: ", "Älä toimi tässä ohjelmassa", "Kieli tälle ohjelmalle", "Asetukset", "Tarkista päivitykset", "Tue AURA Switcheriä ☕", "Lopeta"],
  ro: ["Activat", "Corectare automată", "Sunet", "Aplicație: ", "Nu funcționa în această aplicație", "Limba pentru această aplicație", "Setări", "Caută actualizări", "Susține AURA Switcher ☕", "Ieșire"],
  hu: ["Bekapcsolva", "Automatikus javítás", "Hang", "Alkalmazás: ", "Ne működjön ebben az alkalmazásban", "Nyelv ehhez az alkalmazáshoz", "Beállítások", "Frissítések keresése", "Az AURA Switcher támogatása ☕", "Kilépés"],
  el: ["Ενεργό", "Αυτόματη διόρθωση", "Ήχος", "Εφαρμογή: ", "Να μη λειτουργεί σε αυτή την εφαρμογή", "Γλώσσα για αυτή την εφαρμογή", "Ρυθμίσεις", "Έλεγχος για ενημερώσεις", "Υποστηρίξτε το AURA Switcher ☕", "Έξοδος"],
  bg: ["Включено", "Автокорекция", "Звук", "Програма: ", "Да не работи в тази програма", "Език за тази програма", "Настройки", "Проверка за актуализации", "Подкрепете AURA Switcher ☕", "Изход"],
  he: ["מופעל", "תיקון אוטומטי", "צליל", "יישום: ", "לא לפעול ביישום זה", "שפה ליישום זה", "הגדרות", "בדיקת עדכונים", "תמכו ב-AURA Switcher ☕", "יציאה"],
  ar: ["مفعّل", "التصحيح التلقائي", "الصوت", "التطبيق: ", "لا تعمل في هذا التطبيق", "لغة هذا التطبيق", "الإعدادات", "التحقق من التحديثات", "ادعم AURA Switcher ☕", "إنهاء"],
  hi: ["चालू", "स्वतः सुधार", "ध्वनि", "ऐप: ", "इस ऐप में काम न करें", "इस ऐप की भाषा", "सेटिंग्स", "अपडेट जाँचें", "AURA Switcher का समर्थन करें ☕", "बंद करें"],
  ko: ["켜기", "자동 수정", "소리", "앱: ", "이 앱에서 작동 안 함", "이 앱의 언어", "설정", "업데이트 확인", "AURA Switcher 후원하기 ☕", "종료"],
  zh: ["已启用", "自动纠错", "音效", "应用： ", "不在该应用中启用", "此应用语言", "设置", "检查更新", "赞助 AURA Switcher ☕", "退出"],
};
for (const k in T) { const e = MENU[k] || MENU.en; MENU_KEYS.forEach((key, i) => { if (T[k][key] === undefined) T[k][key] = e[i]; }); }
// Two more menu items: the hotkey line and "Report a problem" (strings from tools/menu_i18n.py: hint, report)
const MENU2_KEYS = ["mhint", "mreport"];
const MENU2 = {
  en: ["Double ⇧ — convert word/selection", "Report a problem…"],
  uk: ["Подвійний ⇧ — змінити мову слова/виділення", "Повідомити про проблему…"],
  pl: ["Podwójny ⇧ — zmień układ słowa/zaznaczenia", "Zgłoś problem…"],
  de: ["Doppel-⇧ — Wort/Auswahl umwandeln", "Problem melden…"],
  es: ["Doble ⇧ — convertir palabra/selección", "Informar de un problema…"],
  fr: ["Double ⇧ — convertir le mot/la sélection", "Signaler un problème…"],
  it: ["Doppio ⇧ — converti parola o selezione", "Segnala un problema…"],
  pt: ["Duplo ⇧ — converter palavra/seleção", "Comunicar um problema…"],
  tr: ["Çift ⇧ — kelimeyi/seçimi dönüştür", "Sorun bildir…"],
  nl: ["Dubbel ⇧ — woord/selectie omzetten", "Probleem melden…"],
  cs: ["Dvojitý ⇧ — převést slovo/výběr", "Nahlásit problém…"],
  sv: ["Dubbel-⇧ — konvertera ord/markering", "Rapportera ett problem…"],
  fi: ["Kaksois-⇧ — muunna sana/valinta", "Ilmoita ongelmasta…"],
  ro: ["Dublu ⇧ — convertește cuvântul/selecția", "Raportează o problemă…"],
  hu: ["Dupla ⇧ — szó/kijelölés átalakítása", "Probléma bejelentése…"],
  el: ["Διπλό ⇧ — μετατροπή λέξης/επιλογής", "Αναφορά προβλήματος…"],
  bg: ["Двоен ⇧ — смяна на езика на дума/селекция", "Съобщете за проблем…"],
  he: ["⇧ כפול — המרת מילה/בחירה", "דיווח על בעיה…"],
  ar: ["⇧ مزدوج — تحويل الكلمة/التحديد", "الإبلاغ عن مشكلة…"],
  hi: ["दो बार ⇧ — शब्द/चयन बदलें", "समस्या बताएँ…"],
  ko: ["⇧ 두 번 — 단어/선택 영역 변환", "문제 신고…"],
  be: ["Падвойны ⇧ — змяніць мову слова/вылучэння", "Паведаміць пра праблему…"],
  kk: ["Қос ⇧ — сөзді/таңдалғанды түрлендіру", "Мәселе туралы хабарлау…"],
  ky: ["Кош ⇧ — сөздү/тандалганды өзгөртүү", "Көйгөй тууралуу кабарлоо…"],
  ka: ["ორმაგი ⇧ — სიტყვის/მონიშნულის გადაყვანა", "პრობლემის შეტყობინება…"],
  hy: ["Կրկնակի ⇧ — փոխարկել բառը/նշվածը", "Հաղորդել խնդրի մասին…"],
  az: ["Qoşa ⇧ — sözü/seçilmişi çevir", "Problem barədə bildir…"],
  sr: ["Двоструки ⇧ — претвори реч/избор", "Пријави проблем…"],
  mk: ["Двоен ⇧ — претвори збор/избор", "Пријави проблем…"],
  sk: ["Dvojitý ⇧ — previesť slovo/výber", "Nahlásiť problém…"],
  hr: ["Dvostruki ⇧ — pretvori riječ/odabir", "Prijavi problem…"],
  sl: ["Dvojni ⇧ — pretvori besedo/izbor", "Prijavi težavo…"],
  lt: ["Dvigubas ⇧ — konvertuoti žodį/pažymėtą tekstą", "Pranešti apie problemą…"],
  lv: ["Dubults ⇧ — pārvērst vārdu/atlasi", "Ziņot par problēmu…"],
  et: ["Topelt ⇧ — teisenda sõna/valik", "Teata probleemist…"],
  da: ["Dobbelt ⇧ — konvertér ord/markering", "Rapportér et problem…"],
  nb: ["Dobbel ⇧ — konverter ord/markering", "Rapporter et problem…"],
  is: ["Tvöfalt ⇧ — umbreyta orði/vali", "Tilkynna vandamál…"],
  sq: ["Dyfishi ⇧ — konverto fjalën/përzgjedhjen", "Raporto një problem…"],
  fa: ["دوبار ⇧ — تبدیل واژه/انتخاب", "گزارش مشکل…"],
  vi: ["Nhấn đôi ⇧ — chuyển đổi từ/vùng chọn", "Báo cáo sự cố…"],
  tg: ["Дукарата ⇧ — табдили калима/интихоб", "Хабар додан дар бораи мушкилот…"],
  mn: ["Давхар ⇧ — үг/сонголтыг хөрвүүлэх", "Асуудлын талаар мэдээлэх…"],
  tt: ["Икеләтә ⇧ — сүзне/сайланганны әйләндерү", "Проблема турында хәбәр итү…"],
  uz: ["Ikki marta ⇧ — soʻz/belgilashni aylantirish", "Muammo haqida xabar berish…"],
  ga: ["⇧ faoi dhó — tiontaigh focal/roghnúchán", "Tuairiscigh fadhb…"],
  mt: ["⇧ doppju — ikkonverti kelma/għażla", "Irrapporta problema…"],
  cy: ["⇧ dwbl — trosi gair/dewisiad", "Adrodd am broblem…"],
  zh: ["双击 ⇧ — 转换单词/所选文字", "报告问题…"],
};
for (const k in T) { const e = MENU2[k] || MENU2.en; MENU2_KEYS.forEach((key, i) => { if (T[k][key] === undefined) T[k][key] = e[i]; }); }
if (typeof SEO !== "undefined") for (const k in SEO) if (T[k]) Object.assign(T[k], SEO[k]);  // seo.js: title, description, "alternative to…"
// the language count in the texts ("21 languages") is the number of chips in the languages card
const nLangs = document.querySelectorAll(".langs span[data-l]:not([data-l=zh])").length;  // languages with an autocorrect model (the site also has a chip for a language without one)
if (nLangs) for (const k in T) for (const key of ["f5h", "altP"]) if (T[k][key]) T[k][key] = T[k][key].replace(/\b21\b/, nLangs);
if (nLangs && T.uk.altP) T.uk.altP = T.uk.altP.replace(/ще 19\b/, "ще " + (nLangs - 2));  // "Ukrainian, English and N more"

function detectLang() {
  const page = document.documentElement.dataset.page;  // /<lang>/ pages show their own language
  if (page && T[page]) return page;
  const saved = localStorage.getItem("lang");
  if (saved && T[saved]) return saved;
  for (const l of navigator.languages || [navigator.language]) {
    const c = l.slice(0, 2).toLowerCase();
    if (c === "ru") return "uk";
    if (T[c]) return c;
  }
  return "en";
}

const ALT_PAGES = {  // competitor or help page -> language -> [slug, link text]; built by alt.py and howto.py (uk and en only)
  howto: { uk: ["ne-ta-rozkladka", "Набрали не в тій розкладці? Як виправити →"], en: ["wrong-keyboard-layout", "Typed in the wrong layout? How to fix it →"] },
  punto: { uk: ["analog-punto-switcher", "Детальне порівняння з Punto Switcher →"], en: ["punto-switcher-alternative", "Detailed comparison with Punto Switcher →"] },
  caramba: { uk: ["analog-caramba-switcher", "Детальне порівняння з Caramba Switcher →"], en: ["caramba-switcher-alternative", "Detailed comparison with Caramba Switcher →"] },
  everylang: { uk: ["analog-everylang", "Детальне порівняння з EveryLang →"], en: ["everylang-alternative", "Detailed comparison with EveryLang →"] },
  mahou: { uk: ["analog-mahou", "Детальне порівняння з Mahou →"], en: ["mahou-alternative", "Detailed comparison with Mahou →"] },
  langswitcher: { uk: ["analog-lang-switcher", "Детальне порівняння з Lang Switcher →"], en: ["lang-switcher-alternative", "Detailed comparison with Lang Switcher →"] },
  boomkey: { uk: ["analog-boomkey", "Детальне порівняння з Boomkey →"], en: ["boomkey-alternative", "Detailed comparison with Boomkey →"] } };
let lang = detectLang();
function setLang(l) {
  lang = l; localStorage.setItem("lang", l);
  document.documentElement.lang = l; document.documentElement.dir = T[l].dir || "ltr"; document.title = T[l].title;
  const desc = document.querySelector('meta[name="description"]'); if (desc && T[l].desc) desc.content = T[l].desc;
  document.querySelectorAll("[data-t]").forEach(e => { const v = T[l][e.dataset.t]; if (v !== undefined) e.innerHTML = v; });  // an old cached shared.js next to a newer page leaves the page text as it is
  document.querySelectorAll("[data-alt]").forEach(a => {  // competitor names in the table and the links under the search text lead to their comparison pages
    const x = (ALT_PAGES[a.dataset.alt] || {})[l], up = document.documentElement.dataset.page ? "../" : "";
    if (a.classList.contains("altlink")) a.hidden = !x;
    if (x) { a.href = up + l + "/" + x[0] + "/"; if (a.classList.contains("altlink")) a.textContent = x[1]; } else a.removeAttribute("href");
  });
  const shot = document.getElementById("shot");  // menu picture: Ukrainian or English
  if (shot) { shot.src = (document.documentElement.dataset.page ? "../" : "") + "shot-" + (l === "uk" ? "uk" : "en") + ".jpg"; shot.alt = l === "uk" ? "Меню AURA Switcher: автовиправлення, винятки та мова для програми" : "AURA Switcher menu: auto-correction, exceptions and a language per app"; }
  const name = document.getElementById("langName"); if (name) name.textContent = T[l].name;
  const fl = document.getElementById("langFlag"); if (fl) fl.src = FLAGS + l + ".svg";
  if (langModal) {
    const w = LANGWORD[l] || "Language";
    langModal.querySelector("h2").textContent = w + " · " + Object.keys(T).length;
    langModal.querySelector(".langq").placeholder = w + "…"; langModal.querySelector(".langq").setAttribute("aria-label", w);
    langModal.querySelectorAll(".langgrid button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  }
}
// flags (Twemoji SVG, self-hosted in /flags: emoji flags show as letters on Windows)
const FLAGS = (document.documentElement.dataset.page ? "../" : "") + "flags/";
const flagImg = k => `<img class="flag" src="${FLAGS}${k}.svg" alt="" width="20" height="20">`;
// the word "Language" in each site language: the title of the picker window
const LANGWORD = { uk:"Мова", en:"Language", pl:"Język", de:"Sprache", es:"Idioma", fr:"Langue", it:"Lingua", pt:"Idioma", tr:"Dil", nl:"Taal", cs:"Jazyk", sv:"Språk", fi:"Kieli",
  ro:"Limbă", hu:"Nyelv", el:"Γλώσσα", bg:"Език", he:"שפה", ar:"اللغة", hi:"भाषा", ko:"언어", be:"Мова", kk:"Тіл", ky:"Тил", ka:"ენა", hy:"Լեզու", az:"Dil", sr:"Језик",
  mk:"Јазик", sk:"Jazyk", hr:"Jezik", sl:"Jezik", lt:"Kalba", lv:"Valoda", et:"Keel", da:"Sprog", nb:"Språk", is:"Tungumál", sq:"Gjuha", fa:"زبان", vi:"Ngôn ngữ",
  tg:"Забон", mn:"Хэл", tt:"Тел", uz:"Til", ga:"Teanga", mt:"Lingwa", cy:"Iaith", zh:"语言" };
// language picker: a window with all languages at once
const picker = document.getElementById("langSel");
let langModal = null;
if (picker) {
  // search by the language's own name or its English name / code
  const en = typeof Intl !== "undefined" && Intl.DisplayNames ? new Intl.DisplayNames(["en"], { type: "language" }) : null;
  const loc = typeof Intl !== "undefined" && Intl.DisplayNames ? new Intl.DisplayNames([lang, "en"], { type: "language" }) : null;  // names in the page's language too
  const nm = (d, k) => { try { return d ? d.of(k) : ""; } catch { return ""; } };
  const key = k => [T[k].name, k, nm(en, k), nm(loc, k)].join(" ").toLowerCase();
  document.querySelectorAll(".langmodal").forEach(e => e.remove());  // pre-rendered pages already contain one
  langModal = document.createElement("div");
  langModal.className = "langmodal"; langModal.hidden = true;
  langModal.innerHTML = '<div class="langbox" role="dialog" aria-modal="true"><div class="langhead"><h2></h2><button class="langx" aria-label="Close">✕</button></div>'
    + '<input class="langq" type="search" autocomplete="off"><div class="langgrid">'
    + Object.keys(T).map(k => `<button data-l="${k}" data-q="${key(k)}">${flagImg(k)}<span>${T[k].name}</span></button>`).join("")
    + '</div><div class="none" hidden>—</div></div>';
  document.body.appendChild(langModal);
  const q = langModal.querySelector(".langq"), none = langModal.querySelector(".none");
  const close = () => { langModal.hidden = true; document.body.classList.remove("modalopen"); };
  const open = () => {
    q.value = ""; q.oninput(); langModal.hidden = false; document.body.classList.add("modalopen");
    const on = langModal.querySelector("button.on"); if (on) on.scrollIntoView({ block: "center" });
    if (matchMedia("(hover:hover)").matches) q.focus();
  };
  q.oninput = () => {
    const v = q.value.trim().toLowerCase(); let n = 0;
    langModal.querySelectorAll(".langgrid button").forEach(b => { const hit = !v || b.dataset.q.includes(v); b.hidden = !hit; if (hit) n++; });
    none.hidden = n > 0;
  };
  q.onkeydown = e => { if (e.key === "Enter") { const b = langModal.querySelector(".langgrid button:not([hidden])"); if (b) b.click(); } };
  picker.querySelector(".langbtn").onclick = open;
  langModal.querySelector(".langx").onclick = close;
  langModal.onclick = e => { if (e.target === langModal) close(); };
  langModal.querySelector(".langgrid").onclick = e => { const b = e.target.closest("button"); if (b) { localStorage.setItem("lang", b.dataset.l); location.href = (document.documentElement.dataset.page ? "../" : "") + b.dataset.l + "/"; } };
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !langModal.hidden) close(); });
}
// visitors on Windows get the Windows download first (pre-rendered pages are Mac-first)
if (/Windows/.test(navigator.userAgent)) {
  const W = "https://apps.microsoft.com/detail/9PP3MK8CFCJK";
  document.querySelectorAll('a[href$="AURA-Switcher-mac.zip"]').forEach(a => {
    const w = a.parentElement.querySelector(`a[href="${W}"]`);
    if (w) { a.before(w); w.classList.replace("ghost", "light"); a.classList.replace("light", "ghost"); }
    else { a.href = W; a.removeAttribute("data-t"); a.innerHTML = '⊞ <span data-t="dlWin"></span>'; }
  });
}
// phones and tablets: nothing to install there — offer to send the link to a computer instead of downloads
if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) {
  document.documentElement.classList.add("mobile");
  const link = () => location.href.split("#")[0];
  const count = t => { if (window.goatcounter && goatcounter.count) goatcounter.count({ path: t, title: t, event: true }); };
  const copy = async b => { try { await navigator.clipboard.writeText(link()); b.textContent = T[lang].phoneCopied; } catch { location.href = "mailto:?subject=AURA%20Switcher&body=" + encodeURIComponent(link()); } };
  document.querySelectorAll(".sendlink").forEach(b => b.onclick = async () => {
    count("send-link");
    if (navigator.share) { try { await navigator.share({ title: document.title, url: link() }); } catch {} return; }
    location.href = "mailto:?subject=AURA%20Switcher&body=" + encodeURIComponent(link());  // no Web Share: write the link to yourself
  });
  // sticky bar: shown only while the in-page phone blocks are off screen
  const bar = document.querySelector(".stickybar"), blocks = [...document.querySelectorAll(".phone")], seen = new Set();
  if (bar && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle("off", seen.size > 0); });
    blocks.forEach(b => io.observe(b));
  } else if (bar) bar.classList.remove("off");
  document.querySelectorAll(".copylink").forEach(b => b.onclick = () => { count("copy-link"); copy(b); });
}
setLang(lang);

// demo: a word typed in the wrong layout, fixed after Space — examples match the visitor's language
// [typed, fixed, layout it was typed in, layout AURA switches to]; Ukrainian layout = ЙЦУКЕН on QWERTY keys
const words = {
  uk: [["ghbdsn", "привіт", "EN", "УК"], ["руддщ", "hello", "УК", "EN"], ["ntrcn", "текст", "EN", "УК"]],
  en: [["руддщ", "hello", "УК", "EN"], ["kalhmera", "καλημερα", "EN", "ΕΛ"], ["ghbdsn", "привіт", "EN", "УК"], ["akuo", "שלום", "EN", "עב"]],
  pl: [["вщикн", "dobry", "УК", "PL"], ["ghbdsn", "привіт", "PL", "УК"], ["цшефь", "witam", "УК", "PL"]],
  de: [["рфддщ", "hallo", "УК", "DE"], ["ghbdsn", "привіт", "DE", "УК"], ["вфтлу", "danke", "УК", "DE"]],
  es: [["рщдф", "hola", "УК", "ES"], ["ghbdsn", "привіт", "ES", "УК"], ["пкфсшфі", "gracias", "УК", "ES"]],
  fr: [["ищтощгк", "bonjour", "УК", "FR"], ["ghbdsn", "привіт", "FR", "УК"], ["ійдге", "salut", "УК", "FR"]], // AZERTY keys
};
if (typeof MORE_WORDS !== "undefined") Object.assign(words, MORE_WORDS);
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async function loop() {
  const text = $("demoText"), chip = $("demoChip"), status = $("demoStatus");
  if (!text) return;
  for (let i = 0, cur = lang; ; i++) {
    if (cur !== lang) { cur = lang; i = 0; }  // language switched — start its own examples
    const list = words[lang] || words.en;
    const [wrong, right, from, to] = list[i % list.length];
    chip.textContent = from; chip.classList.remove("fixed"); status.textContent = "";
    for (let n = 0; n <= wrong.length; n++) { text.innerHTML = `<span class="wrong">${wrong.slice(0, n)}</span><span class="caret"></span>`; await sleep(120); }
    status.textContent = T[lang].demoWrong; await sleep(700);
    text.innerHTML = `<span class="right" dir="auto">${right}</span>&nbsp;<span class="caret"></span>`;
    chip.textContent = to; chip.classList.add("fixed"); status.textContent = T[lang].demoFixed;
    await sleep(2400);
  }
})();

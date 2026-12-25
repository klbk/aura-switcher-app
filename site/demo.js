// «Try it» field on the main page: a simplified AURA in the browser (uk ⇄ en). Loaded after shared.js.
// Same idea as autoFix in engine.swift with the letter statistics (lang/uk.txt, en.txt);
// the app asks the system spell checker, the demo has its own shorter word lists (demo-words.txt).
// DEMO: [title, hint, note] per site language; PH: the text in the empty field
const DEMO = {
  uk: ["Спробуйте тут", "Наберіть <b>ghbdsn</b> і натисніть пробіл. Двічі <kbd>Shift</kbd> — перемкнути слово назад.", "Працює у вашому браузері: набране нікуди не надсилається. Це спрощена демонстрація (українська й англійська), сама програма вміє більше."],
  en: ["Try it here", "Type <b>ghbdsn</b> and press Space. Press <kbd>Shift</kbd> twice to switch the word back.", "Runs in your browser: nothing you type is sent anywhere. A simplified demo (Ukrainian and English); the app itself does more."],
  pl: ["Wypróbuj tutaj", "Wpisz <b>ghbdsn</b> i naciśnij spację. Dwa razy <kbd>Shift</kbd> przełącza słowo z powrotem.", "Działa w przeglądarce: nic z tego, co piszesz, nie jest wysyłane. To uproszczone demo (ukraiński i angielski), sama aplikacja potrafi więcej."],
  de: ["Hier ausprobieren", "Tippe <b>ghbdsn</b> und drücke die Leertaste. Zweimal <kbd>Shift</kbd> schaltet das Wort zurück.", "Läuft in deinem Browser: Nichts, was du tippst, wird gesendet. Eine vereinfachte Demo (Ukrainisch und Englisch), die App kann mehr."],
  es: ["Pruébalo aquí", "Escribe <b>ghbdsn</b> y pulsa Espacio. Pulsa <kbd>Shift</kbd> dos veces para devolver la palabra.", "Funciona en tu navegador: nada de lo que escribes se envía. Es una demo simplificada (ucraniano e inglés); la aplicación hace más."],
  fr: ["Essayez ici", "Tapez <b>ghbdsn</b> puis Espace. Appuyez deux fois sur <kbd>Shift</kbd> pour rétablir le mot.", "Tout se passe dans votre navigateur : rien n’est envoyé. Démo simplifiée (ukrainien et anglais), l’application fait davantage."],
  it: ["Provalo qui", "Digita <b>ghbdsn</b> e premi Spazio. Premi <kbd>Shift</kbd> due volte per tornare indietro.", "Funziona nel browser: nulla di ciò che scrivi viene inviato. È una demo semplificata (ucraino e inglese), l’app fa di più."],
  pt: ["Experimente aqui", "Escreva <b>ghbdsn</b> e prima Espaço. Prima <kbd>Shift</kbd> duas vezes para repor a palavra.", "Funciona no seu navegador: nada do que escreve é enviado. É uma demonstração simplificada (ucraniano e inglês); a aplicação faz mais."],
  tr: ["Burada deneyin", "<b>ghbdsn</b> yazıp Boşluk’a basın. Sözcüğü geri çevirmek için iki kez <kbd>Shift</kbd>’e basın.", "Tarayıcınızda çalışır: yazdıklarınız hiçbir yere gönderilmez. Sadeleştirilmiş bir demo (Ukraynaca ve İngilizce); uygulama daha fazlasını yapar."],
  nl: ["Probeer het hier", "Typ <b>ghbdsn</b> en druk op de spatiebalk. Druk twee keer op <kbd>Shift</kbd> om het woord terug te zetten.", "Werkt in je browser: niets wat je typt wordt verzonden. Een vereenvoudigde demo (Oekraïens en Engels); de app kan meer."],
  cs: ["Vyzkoušejte zde", "Napište <b>ghbdsn</b> a stiskněte mezerník. Dvojím <kbd>Shift</kbd> slovo přepnete zpět.", "Běží ve vašem prohlížeči: nic z toho, co píšete, se neodesílá. Zjednodušená ukázka (ukrajinština a angličtina), aplikace umí víc."],
  sv: ["Prova här", "Skriv <b>ghbdsn</b> och tryck på mellanslag. Tryck <kbd>Shift</kbd> två gånger för att byta tillbaka.", "Körs i din webbläsare: inget du skriver skickas någonstans. En förenklad demo (ukrainska och engelska); appen kan mer."],
  fi: ["Kokeile tässä", "Kirjoita <b>ghbdsn</b> ja paina välilyöntiä. Paina <kbd>Shift</kbd> kahdesti palauttaaksesi sanan.", "Toimii selaimessasi: kirjoittamaasi ei lähetetä mihinkään. Yksinkertaistettu demo (ukraina ja englanti), sovellus osaa enemmän."],
  ro: ["Încearcă aici", "Scrie <b>ghbdsn</b> și apasă Spațiu. Apasă <kbd>Shift</kbd> de două ori pentru a reveni.", "Rulează în browser: nimic din ce scrii nu este trimis. O demonstrație simplificată (ucraineană și engleză); aplicația face mai multe."],
  hu: ["Próbáld ki itt", "Írd be: <b>ghbdsn</b>, majd nyomj szóközt. A <kbd>Shift</kbd> kétszeri lenyomása visszaváltja a szót.", "A böngésződben fut: amit beírsz, sehova sem küldjük. Egyszerűsített bemutató (ukrán és angol), maga az alkalmazás többet tud."],
  el: ["Δοκιμάστε εδώ", "Γράψτε <b>ghbdsn</b> και πατήστε Διάστημα. Πατήστε <kbd>Shift</kbd> δύο φορές για να επανέλθει η λέξη.", "Λειτουργεί στον περιηγητή σας: ό,τι γράφετε δεν στέλνεται πουθενά. Απλοποιημένη επίδειξη (ουκρανικά και αγγλικά), η εφαρμογή κάνει περισσότερα."],
  bg: ["Опитайте тук", "Напишете <b>ghbdsn</b> и натиснете интервал. Два пъти <kbd>Shift</kbd> връща думата.", "Работи в браузъра ви: написаното не се изпраща никъде. Опростена демонстрация (украински и английски), самото приложение може повече."],
  he: ["נסו כאן", "הקלידו <b dir=ltr>ghbdsn</b> והקישו רווח. לחיצה כפולה על <kbd>Shift</kbd> מחזירה את המילה.", "פועל בדפדפן שלכם: מה שאתם מקלידים לא נשלח לשום מקום. הדגמה פשוטה (אוקראינית ואנגלית), היישום עצמו יודע יותר."],
  ar: ["جرّبه هنا", "اكتب <b dir=ltr>ghbdsn</b> ثم اضغط المسافة. اضغط <kbd>Shift</kbd> مرتين لإرجاع الكلمة.", "يعمل في متصفحك: لا يُرسَل ما تكتبه إلى أي مكان. عرض مبسّط (الأوكرانية والإنجليزية)، والتطبيق نفسه يفعل أكثر."],
  hi: ["यहाँ आज़माएँ", "<b>ghbdsn</b> लिखें और स्पेस दबाएँ। शब्द वापस बदलने के लिए <kbd>Shift</kbd> दो बार दबाएँ।", "आपके ब्राउज़र में चलता है: आपका लिखा कहीं नहीं भेजा जाता। यह सरल डेमो है (यूक्रेनी और अंग्रेज़ी), ऐप इससे अधिक करता है।"],
  ko: ["여기서 체험해 보세요", "<b>ghbdsn</b>을 입력하고 스페이스를 누르세요. <kbd>Shift</kbd>를 두 번 누르면 단어가 되돌아갑니다.", "브라우저에서만 작동하며 입력한 내용은 어디에도 전송되지 않습니다. 간단한 데모(우크라이나어와 영어)이며 앱은 더 많은 일을 합니다."],
  zh: ["在这里试试", "输入 <b>ghbdsn</b> 再按空格。连按两次 <kbd>Shift</kbd> 可把单词换回去。", "仅在您的浏览器中运行：输入内容不会发送到任何地方。这是简化演示（乌克兰语和英语），应用本身功能更多。"],
  be: ["Паспрабуйце тут", "Набярыце <b>ghbdsn</b> і націсніце прабел. Двойчы <kbd>Shift</kbd> — вярнуць слова.", "Працуе ў вашым браўзеры: набранае нікуды не адпраўляецца. Гэта спрошчаная дэманстрацыя (украінская і англійская), сама праграма ўмее больш."],
  kk: ["Осында байқап көріңіз", "<b>ghbdsn</b> теріп, бос орын басыңыз. Сөзді қайтару үшін <kbd>Shift</kbd> пернесін екі рет басыңыз.", "Браузеріңізде жұмыс істейді: терілген мәтін ешқайда жіберілмейді. Бұл жеңілдетілген демо (украин және ағылшын), қолданбаның мүмкіндігі көбірек."],
  ky: ["Бул жерден сынап көрүңүз", "<b>ghbdsn</b> терип, боштукту басыңыз. Сөздү кайтаруу үчүн <kbd>Shift</kbd> баскычын эки жолу басыңыз.", "Браузериңизде иштейт: терилген текст эч жакка жөнөтүлбөйт. Бул жөнөкөйлөтүлгөн демо (украин жана англис), колдонмо андан көптү жасайт."],
  ka: ["სცადეთ აქ", "აკრიფეთ <b>ghbdsn</b> და დააჭირეთ ჰარს. სიტყვის დასაბრუნებლად ორჯერ დააჭირეთ <kbd>Shift</kbd>-ს.", "მუშაობს თქვენს ბრაუზერში: აკრეფილი არსად იგზავნება. ეს გამარტივებული დემოა (უკრაინული და ინგლისური), თავად აპს მეტი შეუძლია."],
  hy: ["Փորձեք այստեղ", "Հավաքեք <b>ghbdsn</b> և սեղմեք բացատ։ Բառը հետ բերելու համար երկու անգամ սեղմեք <kbd>Shift</kbd>։", "Աշխատում է ձեր դիտարկիչում․ հավաքածը ոչ մի տեղ չի ուղարկվում։ Սա պարզեցված ցուցադրություն է (ուկրաիներեն և անգլերեն), ծրագիրն ավելին է անում։"],
  az: ["Burada sınayın", "<b>ghbdsn</b> yazıb Boşluq düyməsini basın. Sözü qaytarmaq üçün <kbd>Shift</kbd>-i iki dəfə basın.", "Brauzerinizdə işləyir: yazdıqlarınız heç yerə göndərilmir. Sadələşdirilmiş demodur (ukrayna və ingilis), tətbiqin özü daha çox şey bacarır."],
  sr: ["Пробајте овде", "Откуцајте <b>ghbdsn</b> и притисните размак. Два пута <kbd>Shift</kbd> враћа реч.", "Ради у вашем прегледачу: ништа што куцате се не шаље. Поједностављен приказ (украјински и енглески), сама апликација уме више."],
  mk: ["Пробајте тука", "Напишете <b>ghbdsn</b> и притиснете празно место. Двапати <kbd>Shift</kbd> го враќа зборот.", "Работи во вашиот прелистувач: напишаното не се испраќа никаде. Поедноставено демо (украински и англиски), самата апликација може повеќе."],
  sk: ["Vyskúšajte tu", "Napíšte <b>ghbdsn</b> a stlačte medzerník. Dvojitým <kbd>Shift</kbd> slovo prepnete späť.", "Beží vo vašom prehliadači: nič z toho, čo píšete, sa neodosiela. Zjednodušená ukážka (ukrajinčina a angličtina), aplikácia vie viac."],
  hr: ["Isprobajte ovdje", "Upišite <b>ghbdsn</b> i pritisnite razmaknicu. Dvaput <kbd>Shift</kbd> vraća riječ.", "Radi u vašem pregledniku: ništa što upišete nikamo se ne šalje. Pojednostavljeni prikaz (ukrajinski i engleski), sama aplikacija može više."],
  sl: ["Preizkusite tukaj", "Vtipkajte <b>ghbdsn</b> in pritisnite presledek. Z dvojnim <kbd>Shift</kbd> besedo vrnete.", "Deluje v vašem brskalniku: nič, kar vtipkate, se nikamor ne pošlje. Poenostavljen prikaz (ukrajinščina in angleščina), aplikacija zmore več."],
  lt: ["Išbandykite čia", "Surinkite <b>ghbdsn</b> ir paspauskite tarpą. Du kartus <kbd>Shift</kbd> grąžina žodį.", "Veikia jūsų naršyklėje: tai, ką renkate, niekur nesiunčiama. Supaprastinta demonstracija (ukrainiečių ir anglų), pati programa moka daugiau."],
  lv: ["Izmēģiniet šeit", "Ierakstiet <b>ghbdsn</b> un nospiediet atstarpi. Divreiz <kbd>Shift</kbd> atgriež vārdu.", "Darbojas jūsu pārlūkā: ierakstītais nekur netiek sūtīts. Vienkāršota demonstrācija (ukraiņu un angļu), pati lietotne spēj vairāk."],
  et: ["Proovi siin", "Trüki <b>ghbdsn</b> ja vajuta tühikut. Kaks korda <kbd>Shift</kbd> toob sõna tagasi.", "Töötab sinu brauseris: trükitut ei saadeta kuhugi. Lihtsustatud näidis (ukraina ja inglise), rakendus ise oskab rohkem."],
  da: ["Prøv her", "Skriv <b>ghbdsn</b>, og tryk på mellemrum. Tryk <kbd>Shift</kbd> to gange for at skifte ordet tilbage.", "Kører i din browser: intet, du skriver, sendes nogen steder. En forenklet demo (ukrainsk og engelsk); appen kan mere."],
  nb: ["Prøv her", "Skriv <b>ghbdsn</b> og trykk mellomrom. Trykk <kbd>Shift</kbd> to ganger for å bytte ordet tilbake.", "Kjører i nettleseren din: ingenting du skriver sendes noe sted. En forenklet demo (ukrainsk og engelsk); appen kan mer."],
  is: ["Prófaðu hér", "Sláðu inn <b>ghbdsn</b> og ýttu á bilslá. Ýttu tvisvar á <kbd>Shift</kbd> til að breyta orðinu aftur.", "Keyrir í vafranum þínum: ekkert sem þú skrifar er sent neitt. Einfölduð sýnisútgáfa (úkraínska og enska), forritið sjálft gerir meira."],
  sq: ["Provojeni këtu", "Shkruani <b>ghbdsn</b> dhe shtypni hapësirën. Shtypni <kbd>Shift</kbd> dy herë për ta kthyer fjalën.", "Punon në shfletuesin tuaj: asgjë që shkruani nuk dërgohet askund. Demonstrim i thjeshtuar (ukrainisht dhe anglisht), vetë aplikacioni bën më shumë."],
  fa: ["همین‌جا امتحان کنید", "<b dir=ltr>ghbdsn</b> را تایپ کنید و فاصله را بزنید. برای برگرداندن واژه دو بار <kbd>Shift</kbd> را بزنید.", "در مرورگر شما اجرا می‌شود: آنچه تایپ می‌کنید جایی فرستاده نمی‌شود. نمایشی ساده است (اوکراینی و انگلیسی)، خود برنامه بیشتر از این می‌کند."],
  vi: ["Dùng thử tại đây", "Gõ <b>ghbdsn</b> rồi nhấn phím cách. Nhấn <kbd>Shift</kbd> hai lần để đổi lại từ.", "Chạy ngay trong trình duyệt: nội dung bạn gõ không được gửi đi đâu. Đây là bản thử đơn giản (tiếng Ukraina và tiếng Anh), ứng dụng làm được nhiều hơn."],
  tg: ["Дар ин ҷо санҷед", "<b>ghbdsn</b>-ро чоп карда, фосиларо пахш кунед. Барои баргардондани калима <kbd>Shift</kbd>-ро ду бор пахш кунед.", "Дар браузери шумо кор мекунад: чизи чопшуда ба ҷое фиристода намешавад. Ин намоиши содда аст (украинӣ ва англисӣ), худи барнома бештар метавонад."],
  mn: ["Энд туршаарай", "<b>ghbdsn</b> гэж бичээд зай авна уу. Үгийг буцаахын тулд <kbd>Shift</kbd>-ийг хоёр удаа дарна.", "Таны хөтөч дотор ажиллана: бичсэн зүйл хаашаа ч илгээгдэхгүй. Энэ бол хялбаршуулсан үзүүлбэр (украин, англи), апп өөрөө үүнээс ихийг чадна."],
  tt: ["Монда сынап карагыз", "<b>ghbdsn</b> җыеп, буш урынга басыгыз. Сүзне кире кайтару өчен <kbd>Shift</kbd> төймәсенә ике тапкыр басыгыз.", "Браузерыгызда эшли: җыелган текст беркая да җибәрелми. Бу гадиләштерелгән демо (украин һәм инглиз), кушымта үзе күбрәк булдыра."],
  uz: ["Shu yerda sinab koʻring", "<b>ghbdsn</b> deb yozing va boʻsh joy tugmasini bosing. Soʻzni qaytarish uchun <kbd>Shift</kbd>ni ikki marta bosing.", "Brauzeringizda ishlaydi: yozganingiz hech qayerga yuborilmaydi. Soddalashtirilgan namoyish (ukrain va ingliz), ilovaning oʻzi koʻproq narsa qiladi."],
  ga: ["Bain triail as anseo", "Clóscríobh <b>ghbdsn</b> agus brúigh an Spásbharra. Brúigh <kbd>Shift</kbd> faoi dhó chun an focal a thiontú ar ais.", "Ritheann sé i do bhrabhsálaí: ní sheoltar aon rud a chlóscríobhann tú. Léiriú simplithe (Úcráinis agus Béarla); déanann an aip féin níos mó."],
  mt: ["Ipprova hawn", "Ittajpja <b>ghbdsn</b> u agħfas l-ispazju. Agħfas <kbd>Shift</kbd> darbtejn biex treġġa’ lura l-kelma.", "Jaħdem fil-browser tiegħek: xejn minn dak li tikteb ma jintbagħat. Demo simplifikata (Ukren u Ingliż); l-app stess tagħmel aktar."],
  cy: ["Rhowch gynnig arni yma", "Teipiwch <b>ghbdsn</b> a gwasgwch y bylchwr. Pwyswch <kbd>Shift</kbd> ddwywaith i droi’r gair yn ôl.", "Mae’n rhedeg yn eich porwr: nid yw dim a deipiwch yn cael ei anfon i unman. Demo symlach (Wcreineg a Saesneg); mae’r ap ei hun yn gwneud mwy."],
};

const PH = {
  uk: "Друкуйте тут самі",
  en: "Type here yourself",
  pl: "Pisz tutaj sam",
  de: "Tippe hier selbst",
  es: "Escribe aquí tú mismo",
  fr: "Tapez ici vous-même",
  it: "Scrivi qui tu",
  pt: "Escreva aqui",
  tr: "Buraya kendiniz yazın",
  nl: "Typ hier zelf",
  cs: "Pište sem sami",
  sv: "Skriv här själv",
  fi: "Kirjoita tähän itse",
  ro: "Scrie aici singur",
  hu: "Írj ide te is",
  el: "Γράψτε εδώ",
  bg: "Пишете тук сами",
  he: "הקלידו כאן",
  ar: "اكتب هنا بنفسك",
  hi: "यहाँ खुद लिखें",
  ko: "여기에 직접 입력하세요",
  zh: "在这里自己输入",
  be: "Друкуйце тут самі",
  kk: "Осында өзіңіз теріңіз",
  ky: "Бул жерге өзүңүз териңиз",
  ka: "აკრიფეთ აქ თავად",
  hy: "Հավաքեք այստեղ",
  az: "Bura özünüz yazın",
  sr: "Куцајте овде сами",
  mk: "Пишувајте тука сами",
  sk: "Píšte sem sami",
  hr: "Pišite ovdje sami",
  sl: "Tipkajte sem sami",
  lt: "Rašykite čia patys",
  lv: "Rakstiet šeit paši",
  et: "Trüki siia ise",
  da: "Skriv selv her",
  nb: "Skriv selv her",
  is: "Skrifaðu hér",
  sq: "Shkruani këtu vetë",
  fa: "خودتان اینجا بنویسید",
  vi: "Tự gõ vào đây",
  tg: "Дар ин ҷо худатон нависед",
  mn: "Энд өөрөө бичээрэй",
  tt: "Монда үзегез языгыз",
  uz: "Shu yerga oʻzingiz yozing",
  ga: "Clóscríobh anseo tú féin",
  mt: "Ittajpja hawn inti stess",
  cy: "Teipiwch yma eich hun",
};

(() => {
  const box = document.getElementById("tryBox");
  if (!box) return;
  const chip = document.getElementById("tryChip"), status = document.getElementById("tryStatus");
  document.querySelectorAll("[data-demo]").forEach(e => e.innerHTML = (DEMO[lang] || DEMO.en)[e.dataset.demo]);
  box.placeholder = (PH[lang] || PH.en) + ": ghbdsn ␣";
  box.setAttribute("aria-label", PH[lang] || PH.en);

  // the same keys in the two layouts
  const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,./QWERTYUIOP{}ASDFGHJKL:\"ZXCVBNM<>?";
  const UK = "йцукенгшщзхїфівапролджєячсмитьбю.ЙЦУКЕНГШЩЗХЇФІВАПРОЛДЖЄЯЧСМИТЬБЮ,";
  const convert = (s, to) => { const [a, b] = to === "uk" ? [EN, UK] : [UK, EN]; return [...s].map(c => { const i = a.indexOf(c); return i < 0 ? c : b[i]; }).join(""); };
  const scriptOf = s => /[\u0400-\u04FF]/.test(s) ? "uk" : /[a-z]/i.test(s) ? "en" : null;
  const other = l => l === "uk" ? "en" : "uk";
  const LABEL = { uk: "УК", en: "EN" };

  // language models, the same numbers as LangModel and autoFix in engine.swift
  let models = null, loading = null;
  const load = () => loading || (loading = new Promise(done => {
    const s = document.createElement("script");
    s.src = (document.documentElement.dataset.page ? "../" : "") + "demo-data.js";
    s.onload = () => {
      models = {};
      for (const l in AURA_DEMO) {
        const lines = AURA_DEMO[l].split("\n").filter(x => x && x[0] !== "#");
        const tri = new Map(lines.slice(1).map(x => { const [k, v] = x.split("\t"); return [k, +v]; }));
        const words = new Set(lines[0].split(" "));
        let prev = "";  // front-coded list: digit = letters shared with the previous word
        for (const [, n, rest] of AURA_WORDS[l].matchAll(/(\d)(\D*)/g)) words.add(prev = prev.slice(0, +n) + rest);
        models[l] = { words, tri, floor: Math.max(...tri.values()) + 10 };
      }
      done();
    };
    s.onerror = () => { loading = null; s.remove(); };
    document.head.appendChild(s);
  }));
  const TWO = { uk: "як що не та до на за по ти ми ви їх це її ще бо чи ні де то ну ой аж би зі із ця ці ті ок", en: "is in on at to it he we me my of or an as be by do go if no so up us am hi ok oh ah ha eh yo id" };
  const ONE = { uk: "авзіїоуйя", en: "ai" };
  const trim = w => w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, "");
  const isWord = (s, l) => {
    const w = trim(s).toLowerCase();
    if (w.length < 2 || !/^[\p{L}'’ʼ-]+$/u.test(w)) return false;
    return w.length === 2 ? TWO[l].split(" ").includes(w) : models[l].words.has(w.replace(/[’ʼ]/g, "'"));
  };
  const cost = (w, l) => {
    const m = models[l], c = "^" + w.toLowerCase() + "$";
    if (c.length < 3) return m.floor;
    let sum = 0;
    for (let i = 0; i < c.length - 2; i++) sum += m.tri.get(c.slice(i, i + 3)) ?? m.floor;
    return sum / (c.length - 2);
  };
  // the word converted to the other layout, or null to leave it alone
  const autoFix = w => {
    const cur = scriptOf(w), to = other(cur);
    if (!cur || w.length < 2 || isWord(w, cur)) return null;
    const t = convert(w, to);
    if (isWord(t, to)) return t;
    // «ghbdsn,» — a sign stuck to the word stays as typed
    const m = cur === "en" ? w.match(/^([[\]{};:'",.<>/?]*)(.*?)([[\]{};:'",.<>/?]*)$/) : w.match(/^([^\p{L}]*)(.*?)([^\p{L}]*)$/u);
    if (m && (m[1] || m[3]) && m[2].length >= 2) { const f = autoFix(m[2]); if (f) return m[1] + f + m[3]; }
    // the app has a dictionary, the demo does not: Latin letters with no vowel («ntrcn» = «текст») need less evidence
    const x = trim(w), y = trim(t), need = cur === "en" && !/[aeiouy]/i.test(x) ? 16 : 20;
    return y.length >= 3 && !/[бвгґджзйклмнпрстфхцчшщ]{5}/i.test(y) && cost(x || w, cur) - cost(y, to) >= need ? t : null;
  };

  // virt: the layout AURA switched to. A web page cannot switch the system layout, so the demo types in it itself
  // until the visitor changes the system layout (the letters they send change script).
  let virt = null, raw = null, kept = "", run = 0;
  const show = (l, fixed, text) => { chip.textContent = LABEL[l]; chip.classList.toggle("fixed", fixed); status.textContent = text || ""; };
  const replace = (from, to, text) => { const end = box.selectionStart, d = text.length - (to - from); box.setRangeText(text, from, to, "preserve"); box.selectionStart = box.selectionEnd = end >= to ? end + d : end; };

  async function afterSpace() {
    await load();
    const pos = box.selectionStart, m = box.value.slice(0, pos).match(/(\S+)\s$/);
    if (!m || m[1] === kept) return;
    const word = m[1], start = pos - word.length - 1, fix = autoFix(word);
    if (!fix) return;
    const to = scriptOf(fix);
    replace(start, start + word.length, fix);
    // «z ,elt» → «я буду»: a one-letter word before the fixed one goes with it
    const p = box.value.slice(0, start).match(/(?:^|\s)(\S) $/);
    if (p && scriptOf(p[1]) !== to && ONE[to].includes(convert(p[1], to).toLowerCase()) && !ONE[other(to)].includes(p[1].toLowerCase()))
      replace(start - 2, start - 1, convert(p[1], to));
    virt = to;
    show(to, true, T[lang].demoFixed);
  }

  function typed(e) {
    const pos = box.selectionStart, data = e.data || "";
    if (e.inputType === "insertText" && data) {
      const s = scriptOf(data);
      if (s && raw && s !== raw) virt = null;  // the system layout was switched by hand
      if (s) raw = s;
      if (virt && raw && virt !== raw && box.value.slice(pos - data.length, pos) === data) replace(pos - data.length, pos, convert(data, virt));
      if (s) show(virt || s, false);
    }
    if (!box.value) { virt = null; kept = ""; show(raw || "en", false); }
    else if (/^insert(Text|CompositionText|ReplacementText)$/.test(e.inputType) && /\s/.test(box.value[box.selectionStart - 1] || "")) afterSpace();
  }

  // double Shift: the selection, else the word being typed or the one followed by a single space
  async function doubleShift() {
    await load();
    let from = box.selectionStart, to = box.selectionEnd;
    if (from === to) {
      const m = box.value.slice(0, from).match(/\S+ ?$/);
      if (!m) return;
      from -= m[0].length; to = from + m[0].trimEnd().length;
    }
    const s = box.value.slice(from, to), cur = scriptOf(s);
    if (!cur) return;
    const out = convert(s, other(cur));
    replace(from, to, out);
    virt = other(cur); kept = out;
    show(virt, true, "⇧⇧");
  }

  // until the visitor touches the field it shows AURA at work by itself. Drawn over the empty field and hidden
  // from screen readers; not started when the system asks for less motion.
  const demoBox = document.getElementById("tryShow"), win = box.closest(".window");
  if (demoBox && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let on = true, visible = false;
    const stop = () => {
      if (!on) return;
      on = false; demoBox.textContent = ""; win.classList.remove("showing"); show("en", false);
    };
    ["pointerdown", "focusin", "click", "input"].forEach(t => win.addEventListener(t, stop, true));
    if (document.activeElement === box || box.value) stop();
    new IntersectionObserver(es => visible = es[es.length - 1].isIntersecting).observe(win);
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    (async () => {
      for (let i = 0; on; i++) {
        while (on && !visible) await sleep(300);
        const [wrong, right, from, to] = [["ghbdsn", "привіт", "en", "uk"], ["руддщ", "hello", "uk", "en"]][i % 2];
        for (let n = 0; on && n <= wrong.length; n++) {
          win.classList.add("showing"); demoBox.textContent = wrong.slice(0, n); if (!n) show(from, false);
          await sleep(n ? 160 : 700);
        }
        await sleep(600);
        if (!on) return;
        demoBox.textContent = right + " "; show(to, true);
        await sleep(1800);
      }
    })();
  }

  let downAt = 0, lastTap = 0, sawOther = true;
  box.addEventListener("keydown", e => {
    run++;  // typing by hand stops a playing example
    if (e.key !== "Shift" || e.ctrlKey || e.altKey || e.metaKey) { sawOther = true; lastTap = 0; }
    else if (!e.repeat) { downAt = e.timeStamp; sawOther = false; }
  });
  box.addEventListener("keyup", e => {
    if (e.key !== "Shift" || sawOther || e.timeStamp - downAt >= 300) return;
    if (e.timeStamp - lastTap < 450) { lastTap = 0; doubleShift(); } else lastTap = e.timeStamp;
  });
  box.addEventListener("input", typed);
  box.addEventListener("focus", load);

  const shiftBtn = document.getElementById("tryShift");
  shiftBtn.addEventListener("mousedown", e => e.preventDefault());  // keeps the selection in the field
  shiftBtn.addEventListener("click", () => { run++; doubleShift(); });
  document.querySelectorAll("[data-ex]").forEach(b => b.addEventListener("click", async () => {
    const mine = ++run;
    await load();
    if (mine !== run) return;
    box.value = ""; virt = raw = null; kept = "";
    for (const c of b.dataset.ex + " ") {
      if (mine !== run) return;
      // like a real keyboard: after a fix the next keys type in the new layout
      const ch = virt ? convert(c, virt) : c;
      box.value += ch; box.selectionStart = box.selectionEnd = box.value.length;
      show(virt || scriptOf(c) || scriptOf(box.value) || "en", false, status.textContent);
      if (c === " ") await afterSpace();
      await new Promise(r => setTimeout(r, c === " " ? 450 : 110));
    }
    show(virt || "en", !!virt, virt ? T[lang].demoFixed : "");
  }));
})();

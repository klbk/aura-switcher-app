// Shared helpers of the clips. A page defines: window.DUR (seconds), window.EVENTS ([[time, sound], ...]) and window.draw(t) -> html.
// Sounds: key, space, ding (AURA fixed a word), shift, back (erase), tick, pop (message), whoosh, wrong, chord (final card).
const MAP = {"й":"q","ц":"w","у":"e","к":"r","е":"t","н":"y","г":"u","ш":"i","щ":"o","з":"p","х":"[","ї":"]","ф":"a","і":"s","в":"d","а":"f","п":"g","р":"h","о":"j","л":"k","д":"l","ж":";","є":"'","я":"z","ч":"x","с":"c","м":"v","и":"b","т":"n","ь":"m","б":",","ю":".",",":"?",".":"/","?":"&"};
const RMAP = Object.fromEntries(Object.entries(MAP).map(([a, b]) => [b, a]));
const conv = (s, m) => [...s].map(c => { const l = c.toLowerCase(), r = m[l] ?? c; return c !== l ? r.toUpperCase() : r; }).join("");
const uaAsEn = s => conv(s, MAP);      // Ukrainian text typed while the English layout is on: привіт -> ghbdsn
const enAsUa = s => conv(s, RMAP);     // English text typed while the Ukrainian layout is on: meeting -> ьууештп
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => 1 - Math.pow(1 - clamp(x), 3);
const typed = (s, t, t0, cps) => [...s].slice(0, clamp(Math.floor((t - t0) / cps) + 1, 0, [...s].length)).join("");
const fade = (t, a, b, d = .25) => clamp(Math.min((t - a) / d, (b - t) / d));
const caret = t => `<span class="caret" style="opacity:${t % .9 < .55 ? 1 : 0}"></span>`;
const store = (small = "Є в") => `<div class="store"><svg viewBox="0 0 23 23"><path fill="#f25022" d="M0 0h11v11H0z"/><path fill="#7fba00" d="M12 0h11v11H12z"/><path fill="#00a4ef" d="M0 12h11v11H0z"/><path fill="#ffb900" d="M12 12h11v11H12z"/></svg><div><small>${small}</small><b>Microsoft Store</b></div></div>`;
const finalCard = (line, extra = "") => `<div class="final"><img src="../../icon.svg"><h1>AURA Switcher</h1><div class="p">${line}</div>${extra}<div class="pill">💻 Mac · Windows · безкоштовно</div>${store()}<div class="u">klbk.github.io/aura-switcher</div></div>`;
// keys EVENTS for a word typed from t0
const typeEv = (s, t0, cps) => [...s].map((_, i) => [t0 + i * cps, "key"]);
window.render = t => { document.getElementById("root").innerHTML = window.draw(t); };
addEventListener("load", () => { const t = new URLSearchParams(location.search).get("t"); if (t !== null) window.render(+t); });

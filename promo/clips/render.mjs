// node render.mjs <page.html> <out.mp4> [w h]   — whole clip with sound
// node render.mjs <page.html> <out.png> [w h] [t] — one frame (t seconds; without t the page is shot as it is)
// One headless Chrome per worker over DevTools; frames -> ../encode.swift -> audio.py -> mux. macOS, Node 22+, no ffmpeg.
import { spawn, execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, mkdirSync, existsSync, rmSync } from "node:fs";
import { tmpdir, homedir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const here = dirname(fileURLToPath(import.meta.url));
const [page, out, W = 1080, H = 1920, T] = process.argv.slice(2);
const tmp = mkdtempSync(join(tmpdir(), "clip-")), FPS = 30;
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function open() {
  const p = spawn("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", ["--headless=new", "--hide-scrollbars", "--remote-debugging-port=0", "--no-first-run", "--allow-file-access-from-files", "--user-data-dir=" + mkdtempSync(join(tmp, "p-")), "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const port = await new Promise((ok, no) => { let b = ""; p.stderr.on("data", d => { b += d; const m = b.match(/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); }); setTimeout(() => no(new Error("chrome did not start")), 20000); });
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find(x => x.type === "page");
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let id = 0; const wait = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
  const send = (method, params = {}) => new Promise(r => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  const js = async x => { const r = (await send("Runtime.evaluate", { expression: x, awaitPromise: true, returnByValue: true })).result; if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "page error"); return r.result.value; };
  await send("Emulation.setDeviceMetricsOverride", { width: +W, height: +H, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: pathToFileURL(resolve(page)).href }); await sleep(900);
  const shot = async (f, t) => { if (t !== undefined) await js(`render(${t}); Promise.all([...document.images].map(i => i.decode().catch(() => 0))).then(() => 1)`);
    writeFileSync(f, Buffer.from((await send("Page.captureScreenshot", { format: "png" })).result.data, "base64")); };
  return { js, shot, close: async () => { p.kill(); await new Promise(r => p.exitCode !== null || p.signalCode ? r() : p.on("exit", r)); } };
}
try {
  if (out.endsWith(".png")) { const c = await open(); await c.shot(out, T); await c.close(); }
  else {
    const bin = join(homedir(), "Library/Caches/aura-clips"); mkdirSync(bin, { recursive: true });
    const tool = (n, src) => { const f = join(bin, n); if (!existsSync(f)) execFileSync("swiftc", ["-O", src, "-o", f], { stdio: "ignore" }); return f; };
    const enc = tool("enc", join(here, "../encode.swift")), mux = tool("mux", join(here, "mux.swift"));
    const fr = join(tmp, "f"); mkdirSync(fr);
    const N = 3, cs = await Promise.all(Array.from({ length: N }, open));
    const dur = await cs[0].js("DUR"), ev = await cs[0].js("EVENTS"), n = Math.round(dur * FPS);
    await Promise.all(cs.map(async (c, k) => { for (let i = k; i < n; i += N) await c.shot(join(fr, String(i).padStart(4, "0") + ".png"), i / FPS); await c.close(); }));
    writeFileSync(join(tmp, "ev.json"), JSON.stringify({ dur, ev }));
    execFileSync("python3", [join(here, "audio.py"), join(tmp, "ev.json"), join(tmp, "a.wav")], { stdio: "inherit" });
    execFileSync(enc, [fr, join(tmp, "raw.mp4"), String(FPS)], { stdio: "inherit" });
    execFileSync(mux, [join(tmp, "raw.mp4"), out, join(tmp, "a.wav")], { stdio: "inherit" });
  }
  console.log("ok", out);
} finally { rmSync(tmp, { recursive: true, force: true, maxRetries: 5 }); }
process.exit(0);

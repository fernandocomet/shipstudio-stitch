// Rasteriza cada <section data-out> de posters.html a src/assets/works/<data-out>.png (×1.6).
// Uso: node scripts/posters/render.mjs <ruta a chrome o chrome-headless-shell>
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const bin = process.argv[2];
if (!bin) { console.error('Falta la ruta del binario de Chrome'); process.exit(1); }
const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../src/assets/works');
const scale = 1.6;
const port = 9335;
const proc = spawn(bin, [`--remote-debugging-port=${port}`, '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let ws;
for (let i = 0; i < 50 && !ws; i++) { try { ws = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page').webSocketDebuggerUrl; } catch { await sleep(200); } }
const sock = new WebSocket(ws); let id = 0; const pending = new Map();
sock.onmessage = (m) => { const d = JSON.parse(m.data); pending.get(d.id)?.(d.result); pending.delete(d.id); };
await new Promise((r) => (sock.onopen = r));
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); sock.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

await send('Emulation.setDeviceMetricsOverride', { width: 1100, height: 1500, deviceScaleFactor: scale, mobile: false });
await send('Page.enable');
await send('Page.navigate', { url: pathToFileURL(path.join(here, 'posters.html')).href });
await sleep(800);
await evaluate('document.fonts.ready.then(() => true)');
const boxes = await evaluate(`[...document.querySelectorAll('section[data-out]')].map((s) => { const r = s.getBoundingClientRect(); return { out: s.dataset.out, x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height }; })`);
for (const b of boxes) {
  const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: b.x, y: b.y, width: b.width, height: b.height, scale: 1 } });
  const file = path.join(outDir, `${b.out}.png`);
  writeFileSync(file, Buffer.from(data, 'base64'));
  console.log(path.relative(process.cwd(), file));
}
sock.close(); proc.kill();

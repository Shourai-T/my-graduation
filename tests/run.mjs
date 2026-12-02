// Headless browser checks for index.html (terminal invitation) — no dependencies.
// Usage: node tests/run.mjs [t1 t2 ...]   (default: all tests/t*.mjs)
// Each test file default-exports [{ name, viewport:[w,h], reducedMotion?, noJS?, query?, config?, expect, code }].
// `config` is merged into window.CONFIG before app.js runs (e.g. { photo: 'tests/fixtures/portrait.jpg' }).
import { spawn } from 'node:child_process';
import { readdirSync, mkdtempSync, readFile } from 'node:fs';
import { createServer } from 'node:http';
import { extname, normalize } from 'node:path';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url));
// serve the site over http (same origin), so canvas can read image pixels like on the real host
const root = join(here, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg' };
const server = createServer((req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (path.startsWith('..')) { res.writeHead(403).end(); return; }
  readFile(join(root, path || 'index.html'), (err, buf) => {
    if (err) { res.writeHead(404).end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[extname(path)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(buf);
  });
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const pageUrl = `http://127.0.0.1:${server.address().port}/index.html`;
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const PORT = 9333 + Math.floor(Math.random() * 500);

const HELPERS = `
const sleep = ms => new Promise(r => setTimeout(r, ms));
const frames = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
const scrollToY = async y => { scrollTo({ top: y, behavior: 'instant' }); window.dispatchEvent(new Event('scroll')); await frames(); await frames(); };
const mY = e => { const c = getComputedStyle(e); return [parseFloat(c.marginTop) || 0, parseFloat(c.marginBottom) || 0]; };
const flowTop = el => { let y = el.parentElement.offsetTop; for (let s = el.parentElement.firstElementChild; s !== el; s = s.nextElementSibling) { const [t, b] = mY(s); y += s.offsetHeight + t + b; } return y + mY(el)[0]; };
`;

const wanted = process.argv.slice(2);
const files = readdirSync(here).filter(f => /^t\d+\.mjs$/.test(f))
  .filter(f => !wanted.length || wanted.includes(f.replace('.mjs', '')))
  .sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)));

const chrome = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--no-first-run',
  '--hide-scrollbars', `--user-data-dir=${mkdtempSync(join(tmpdir(), 'invite-'))}`, 'about:blank'], { stdio: 'ignore' });

async function target() {
  for (let i = 0; i < 50; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); const p = l.find(t => t.type === 'page'); if (p) return p; } catch {}
    await new Promise(r => setTimeout(r, 200));
  }
  throw new Error('chrome did not start');
}

const t = await target();
const ws = new WebSocket(t.webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const events = [];
ws.addEventListener('message', m => { const d = JSON.parse(m.data); if (d.id && pending.has(d.id)) { pending.get(d.id)(d); pending.delete(d.id); } else events.push(d); });
const send = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params }));
  setTimeout(() => { if (pending.has(i)) { pending.delete(i); r({ result: { exceptionDetails: { exception: { description: 'TIMEOUT ' + method } } } }); } }, 20000); });
const loaded = () => new Promise(r => { const iv = setInterval(() => { const k = events.findIndex(e => e.method === 'Page.loadEventFired'); if (k >= 0) { events.splice(k, 1); clearInterval(iv); r(); } }, 30); });

await send('Page.enable'); await send('Runtime.enable');
let pass = 0, fail = 0;
for (const f of files) {
  const tests = (await import(pathToFileURL(join(here, f)).href)).default;
  for (const tc of tests) {
    const [w, h] = tc.viewport ?? [375, 812];
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 2, mobile: w < 768 });
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: tc.reducedMotion ? 'reduce' : 'no-preference' }] });
    await send('Emulation.setScriptExecutionDisabled', { value: !!tc.noJS });
    let cfgScript = null;
    if (tc.config) {
      const src = `(() => { const O = ${JSON.stringify(tc.config)}; let c; Object.defineProperty(window, 'CONFIG', { configurable: true, get: () => c, set: v => { c = Object.assign(v, O); } }); })();`;
      cfgScript = (await send('Page.addScriptToEvaluateOnNewDocument', { source: src })).result?.identifier;
    }
    events.length = 0;
    const l = loaded(); await send('Page.navigate', { url: pageUrl + (tc.query ?? '') }); await l;
    // page scripts never ran for a noJS test; re-enable so our check itself can be evaluated
    if (tc.noJS) await send('Emulation.setScriptExecutionDisabled', { value: false });
    await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,300)))', awaitPromise: true });
    const r = await send('Runtime.evaluate', { expression: `(async () => { ${HELPERS} return (${tc.code.toString()})(); })()`, awaitPromise: true, returnByValue: true });
    const errs = events.filter(e => e.method === 'Runtime.exceptionThrown').map(e => e.params.exceptionDetails.exception?.description ?? e.params.exceptionDetails.text);
    const got = r.result?.exceptionDetails ? { error: r.result.exceptionDetails.exception?.description } : r.result?.result?.value;
    const ok = isDeepStrictEqual(got, tc.expect) && !errs.length;
    if (cfgScript) await send('Page.removeScriptToEvaluateOnNewDocument', { identifier: cfgScript });
    ok ? pass++ : fail++;
    console.log(`${ok ? 'PASS' : 'FAIL'}  ${f.replace('.mjs', '')} › ${tc.name} [${w}x${h}${tc.reducedMotion ? ' reduced' : ''}]`);
    if (!ok) { console.log('   expected:', JSON.stringify(tc.expect)); console.log('   got:     ', JSON.stringify(got)); if (errs.length) console.log('   page errors:', errs); }
  }
}
console.log(`\n${pass}/${pass + fail} passed`);
ws.close(); chrome.kill(); server.close();
process.exit(fail ? 1 : 0);

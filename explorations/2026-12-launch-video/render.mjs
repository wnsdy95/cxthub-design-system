#!/usr/bin/env node
// Renders the film frame by frame. See README.md.
//   node render.mjs stills 3,9.5,30 [--out out/stills]
//   node render.mjs rough            960x540, 30 fps
//   node render.mjs rough --from 20 --to 26    a part of it
//   node render.mjs master           1920x1080, 60 fps
//   node render.mjs portrait         1080x1350, 60 fps
//   node render.mjs captions         out/cxthub-launch.srt
// With --film handoff or --film research each of them makes that demo instead.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';

const here = fileURLToPath(new URL('.', import.meta.url)), root = join(here, '..', '..');
const [mode = 'rough', arg] = process.argv.slice(2), option = (name, other) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? other : process.argv[i + 1]; };
const film = option('film', 'launch');
if (!['launch', 'handoff', 'research'].includes(film)) throw new Error('--film is launch, handoff or research');
const out = join(here, 'out');
mkdirSync(out, { recursive: true });

// The demo's file also draws, so only its lines are read from it.
const { LINES, END } = film === 'launch' ? await import('./src/story.js') : await import(`./src/${film}-story.js`);

if (mode === 'captions') {
  const stamp = (s) => { const ms = Math.round(s * 1000), p = (v, n = 2) => String(v).padStart(n, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
  // A line that is added to the one before it gets a time of its own; the one before it ends there.
  const list = LINES.map((l, i) => ({ ...l, to: LINES[i + 1] && LINES[i + 1].from < l.to ? LINES[i + 1].from : l.to }));
  writeFileSync(join(out, `cxthub-${film}.srt`), list.map((l, i) => `${i + 1}\n${stamp(l.from)} --> ${stamp(l.to)}\n${l.text}\n`).join('\n'));
  process.exit(0);
}

const FORMATS = { rough: { w: 1920, h: 1080, scale: 0.5, fps: 30, quality: 0.5, crf: 23 }, master: { w: 1920, h: 1080, scale: 1, fps: 60, quality: 1, crf: 14 }, portrait: { w: 1080, h: 1350, scale: 1, fps: 60, quality: 1, crf: 14 } };
const f = FORMATS[mode] ?? { ...FORMATS.master, w: Number(option('w', 1920)), h: Number(option('h', 1080)) };

// Playwright is not a dependency: use the one that is installed on the machine.
let playwright;
try { playwright = createRequire(import.meta.url)('playwright'); } catch { throw new Error('Playwright was not found: set NODE_PATH to where it is installed.'); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2' };
const waiting = new Map();
const server = createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  if (request.method === 'POST') {
    const parts = [];
    request.on('data', (d) => parts.push(d)).on('end', () => { waiting.get(path)?.(Buffer.concat(parts)); waiting.delete(path); response.end(); });
    return;
  }
  try {
    const file = path.startsWith('/tokens/') ? join(root, normalize(path)) : join(here, normalize(path === '/' ? '/index.html' : path));
    const body = readFileSync(file);
    response.setHeader('content-type', TYPES[extname(file)] ?? 'application/octet-stream'); response.end(body);
  } catch { response.statusCode = 404; response.end(); }
});
await new Promise((done) => server.listen(0, '127.0.0.1', done));
const base = `http://127.0.0.1:${server.address().port}`;

async function open() {
  const browser = await playwright.chromium.launch(), page = await browser.newPage({ viewport: { width: 1200, height: 800 } });
  page.on('pageerror', (e) => { console.error(e); process.exit(1); });
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('404')) console.error(m.text()); });
  await page.goto(`${base}/?film=${film}&w=${f.w}&h=${f.h}`);
  await page.waitForFunction(() => window.shoot);
  let n = 0;
  const id = Math.random().toString(36).slice(2);
  const shoot = async (t) => {
    const to = `/${id}/${n++}`, got = new Promise((done) => waiting.set(to, done));
    await page.evaluate(([...a]) => window.shoot(...a), [t, 1 / f.fps, f.quality, f.scale, to]);
    return got;
  };
  return { browser, page, shoot };
}

if (mode === 'stills') {
  const dir = option('out', join(out, 'stills')); mkdirSync(dir, { recursive: true });
  const { browser, shoot } = await open();
  for (const t of arg.split(',')) writeFileSync(join(dir, `${Number(t).toFixed(2).padStart(5, '0')}.png`), await shoot(Number(t)));
  await browser.close();
} else {
  const from = Math.round(Number(option('from', 0)) * f.fps), frames = Math.round(Number(option('to', END)) * f.fps), workers = Number(option('workers', availableParallelism())), size = Math.ceil((frames - from) / (workers * 6));
  const chunks = []; for (let a = from; a < frames; a += size) chunks.push([a, Math.min(frames, a + size)]);
  const dir = join(out, `parts-${film}-${mode}`); rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  let next = 0, done = 0;
  const began = Date.now();
  await Promise.all(Array.from({ length: workers }, async () => {
    const { browser, page, shoot } = await open();
    if (mode !== 'rough' && !(await page.evaluate(() => window.activityIsReal))) throw new Error('src/activity.js has no activity.local.json, so the calendar shows placeholder days');
    while (next < chunks.length) {
      const i = next++, [a, b] = chunks[i];
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'png', '-r', String(f.fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-qp', '0', '-pix_fmt', 'yuv444p', join(dir, `${String(i).padStart(3, '0')}.mkv`)], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let n = a; n < b; n++) { const png = await shoot(n / f.fps); if (!ff.stdin.write(png)) await new Promise((ok) => ff.stdin.once('drain', ok)); done++; }
      ff.stdin.end(); await new Promise((ok) => ff.on('close', ok));
      console.log(`${done}/${frames - from} frames, ${Math.round((Date.now() - began) / 1000)} s`);
    }
    await browser.close();
  }));
  writeFileSync(join(dir, 'list.txt'), chunks.map((_, i) => `file '${String(i).padStart(3, '0')}.mkv'`).join('\n'));
  const color = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv'];
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-i', join(dir, 'list.txt'), '-vf', 'scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', String(f.crf), '-profile:v', 'high', '-r', String(f.fps), ...color, '-movflags', '+faststart', '-an', join(out, `cxthub-${film}-${mode}.mp4`)], { stdio: 'inherit' });
  await new Promise((ok) => ff.on('close', ok));
}
server.close();

// node picture.mjs: out/x-experiment.png, 2400x1350, from experiment.html
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url)), root = join(here, '..', '..');
const { chromium } = createRequire(import.meta.url)('playwright');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2' };
const server = createServer(async (request, response) => {
  try {
    const path = normalize(new URL(request.url, 'http://x').pathname);
    response.setHeader('content-type', TYPES[extname(path)] ?? 'application/octet-stream');
    response.end(await readFile(join(root, path)));
  } catch { response.statusCode = 404; response.end(); }
}).listen(0, '127.0.0.1');
await new Promise((ready) => server.once('listening', ready));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 800, height: 450 }, deviceScaleFactor: 3, colorScheme: 'light' });
await page.goto(`http://127.0.0.1:${server.address().port}/explorations/2026-12-launch-video/experiment.html`);
await page.evaluate(() => document.fonts.ready);
await mkdir(join(here, 'out'), { recursive: true });
await page.screenshot({ path: join(here, 'out', 'x-experiment.png') });
if (await page.evaluate(() => document.documentElement.scrollHeight) > 450) throw new Error('the picture is taller than 450');
await browser.close(); server.close();

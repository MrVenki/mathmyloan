// Screenshots and layout checks at the three sizes the owner cares about: phone, 14" laptop, desktop.
//   node src/build.js && node scripts/team/screens.mjs OUT_DIR /credit-cards/ /credit-cards/guides/
// Needs Playwright with Chromium (already installed in Claude Code cloud sessions).
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { ROOT } from '../../src/data.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...urls] = process.argv.slice(2);
if (!out || !urls.length) {
  console.error('Usage: node scripts/team/screens.mjs OUT_DIR /page/ [/page/...]');
  process.exit(1);
}
const DIST = path.join(ROOT, 'dist');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
  let f = path.join(DIST, path.normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)));
  if (f.endsWith(path.sep)) f = path.join(f, 'index.html');
  if (!f.startsWith(DIST) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] ?? 'application/octet-stream' }).end(fs.readFileSync(f));
}).listen(0);
await new Promise((r) => server.once('listening', r));
const base = `http://localhost:${server.address().port}`;
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let bad = 0;
for (const [size, viewport] of Object.entries({ phone: { width: 390, height: 844 }, laptop: { width: 1366, height: 650 }, desktop: { width: 1536, height: 730 } })) {
  // The page asks browsers to upgrade http to https, which a local server cannot answer.
  const ctx = await browser.newContext({ viewport, bypassCSP: true });
  await ctx.route((u) => u.hostname !== 'localhost', (r) => r.abort());
  for (const url of urls) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const res = await page.goto(base + url, { waitUntil: 'load' });
    if (res.status() !== 200) errors.push(`status ${res.status()}`);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (over > 0) errors.push(`page is ${over}px wider than the screen`);
    const file = path.join(out, `${url.replace(/^\/|\/$/g, '').replace(/\//g, '_') || 'home'}-${size}.png`);
    await page.screenshot({ path: file, fullPage: true });
    console.log(`${errors.length ? 'PROBLEM' : 'ok'} ${size} ${url} ${errors.join('; ')} ${file}`);
    bad += errors.length;
    await page.close();
  }
}
await browser.close();
server.close();
process.exitCode = bad ? 1 : 0;

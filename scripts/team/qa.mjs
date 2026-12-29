// Site checks for the QA role, run on the built site: npm run qa
// Problems make the run fail. Warnings are listed for a person or agent to judge.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson } from '../../src/data.js';
import { readGuides, checkGuide, typedFigures, SOURCE_NAMES } from '../../src/guides.js';

const DIST = path.join(ROOT, 'dist');
const cfg = readJson('config.json');
const cards = readJson('data/cards.json').cards;
const redirects = readJson('data/redirects.json');
const DAY = 86400000;
const coBranded = cards.map((c) => c.name).filter((n) => SOURCE_NAMES.test(n)).sort((a, b) => b.length - a.length);
const problems = [];
const warnings = [];
const some = (list, n = 8) => `${list.slice(0, n).join(', ')}${list.length > n ? ` and ${list.length - n} more` : ''}`;

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const pages = new Map();
for (const f of walk(DIST).filter((x) => x.endsWith('index.html') && !x.includes(`${path.sep}admin${path.sep}`))) {
  pages.set(`/${path.relative(DIST, path.dirname(f)).split(path.sep).filter(Boolean).join('/')}/`.replace('//', '/'), fs.readFileSync(f, 'utf8'));
}

const linked = new Set(['/']);
const titles = new Map();
const broken = new Map();
const longTitle = [], oddDesc = [];
for (const [url, html] of pages) {
  // Only an address listed in data/redirects.json may be a redirect; its target must be a real, listed page.
  const refresh = /<meta http-equiv="refresh" content="0; url=([^"]*)"/.exec(html)?.[1];
  if (redirects[url] || refresh != null) {
    if (!redirects[url] || refresh !== cfg.basePath + redirects[url] || !html.includes(`<link rel="canonical" href="${cfg.siteUrl}${redirects[url]}">`)) problems.push(`${url} is not the redirect data/redirects.json asks for`);
    continue;
  }
  const noindex = /<meta name="robots" content="noindex/.test(html);
  const title = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
  const desc = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1 && !url.startsWith('/embed/')) problems.push(`${url} has ${h1s} main headings, needs 1`);
  if (!noindex) {
    titles.set(title, [...(titles.get(title) ?? []), url]);
    if (title.length > 70) longTitle.push(url);
    if (desc.length < 70 || desc.length > 200) oddDesc.push(url);
  }
  for (const [, ld] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(ld); } catch { problems.push(`${url} has broken structured data`); }
  }
  const visible = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '');
  // Some cards are co-branded with a comparison site, so card names are taken out before looking for sources.
  const text = coBranded.reduce((t, n) => t.replaceAll(n, ''), visible.replace(/<[^>]+>/g, ' '));
  if (url.startsWith('/credit-card') && SOURCE_NAMES.test(text)) problems.push(`${url} names a source: ${SOURCE_NAMES.exec(text)[0]}`);
  for (const [, h] of visible.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"/g)) {
    const target = h.slice(cfg.basePath.length).split(/[?#]/)[0];
    if (target !== url) linked.add(target);
    const file = path.join(DIST, target);
    if (!(target.endsWith('/') ? pages.has(target) || fs.existsSync(path.join(file, 'index.html')) : fs.existsSync(file))) broken.set(target, url);
  }
}
for (const [target, from] of broken) problems.push(`broken link to ${target} (on ${from})`);
for (const [t, urls] of titles) if (urls.length > 1) problems.push(`same title "${t}" on ${some(urls, 3)}`);
const sitemap = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(cfg.siteUrl.length));
for (const u of sitemap) if (!pages.has(u)) problems.push(`sitemap lists ${u}, which is not built`);
for (const [from, to] of Object.entries(redirects)) {
  if (!pages.has(from)) problems.push(`redirect ${from} is not built`);
  if (!sitemap.includes(to)) problems.push(`redirect ${from} goes to ${to}, which is not in the sitemap`);
  if (sitemap.includes(from)) problems.push(`sitemap lists the redirect ${from}`);
  if (linked.has(from)) problems.push(`a page links to the moved address ${from}`);
}
const orphans = sitemap.filter((u) => !linked.has(u));
if (orphans.length) warnings.push(`${orphans.length} page(s) nothing links to: ${some(orphans)}`);
if (longTitle.length) warnings.push(`${longTitle.length} title(s) over 70 characters: ${some(longTitle)}`);
if (oddDesc.length) warnings.push(`${oddDesc.length} description(s) under 70 or over 200 characters: ${some(oddDesc)}`);

const guides = readGuides();
for (const g of guides) {
  for (const p of checkGuide(g, cards)) problems.push(`guide ${g.slug}: ${p}`);
  const age = Math.floor((Date.now() - Date.parse(g.updated)) / DAY);
  if (age > 120) warnings.push(`guide ${g.slug} was last updated ${age} days ago`);
  const typed = typedFigures(g);
  if (typed.length) warnings.push(`guide ${g.slug}: ${typed.length} figure(s) typed by hand, check each against its sources: ${[...new Set(typed)].join(', ')}`);
}

// Bad entries already stop the build (checkPageAnswer); this only reminds the team to check sources again.
for (const [k, a] of Object.entries(readJson('data/page-answers.json'))) {
  for (const [id, s] of Object.entries(a.sources)) {
    const age = Math.floor((Date.now() - Date.parse(s.checkedOn)) / DAY);
    if (age > 90) warnings.push(`page answer ${k}: source ${id} was last checked ${age} days ago`);
  }
}

// Cards disappear from the site when their check date is older than maxAgeDays.
const left = (c) => cfg.maxAgeDays - Math.floor((Date.now() - Date.parse(c.retrievedOn)) / DAY);
const oldest = [...cards].sort((a, b) => a.retrievedOn.localeCompare(b.retrievedOn));
const soon = cards.filter((c) => left(c) <= 30);
if (soon.length) warnings.push(`${soon.length} of ${cards.length} cards drop off the site within 30 days unless re-checked`);
console.log(`Re-check next (oldest check date first; first one drops off in ${left(oldest[0])} days): ${oldest.slice(0, 20).map((c) => c.slug).join(' ')}\n`);

console.log(`${pages.size} pages, ${sitemap.length} in the sitemap, ${guides.length} guide(s)`);
for (const w of warnings) console.log(`warning: ${w}`);
for (const p of problems) console.log(`PROBLEM: ${p}`);
console.log(problems.length ? `\n${problems.length} problem(s) to fix` : '\nNo problems');
process.exitCode = problems.length ? 1 : 0;

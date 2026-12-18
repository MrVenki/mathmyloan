// Fills in bank logos that fetch-logos-wiki.mjs has no file title for: takes the logo named in the infobox of each
// bank's English Wikipedia article, as the original SVG or PNG, into
// assets/logos/. Banks that already have a logo are skipped unless named on the command line.
// Check every new file by eye before publishing.
// Run: node scripts/fetch-logos-pageimage.mjs [slug ...]
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'assets', 'logos');
const MANIFEST = path.join(OUT, 'manifest.json');
const UA = { 'user-agent': 'MathMyLoanBot/0.1 (https://mathmyloan.com/; logo download)' };

// Card issuer slug -> Wikipedia article title.
const ARTICLES = {
  'american-express': 'American Express',
  'au-small-finance-bank': 'AU Small Finance Bank',
  'bandhan-bank': 'Bandhan Bank',
  'bank-of-india': 'Bank of India',
  'city-union-bank': 'City Union Bank',
  'csb-bank': 'CSB Bank',
  'dbs-bank': 'DBS Bank',
  'dhanlaxmi-bank': 'Dhanlaxmi Bank',
  'equitas-small-finance-bank': 'Equitas Small Finance Bank',
  hsbc: 'HSBC',
  'idbi-bank': 'IDBI Bank',
  'indian-overseas-bank': 'Indian Overseas Bank',
  'indusind-bank': 'IndusInd Bank',
  'karur-vysya-bank': 'Karur Vysya Bank',
  'rbl-bank': 'RBL Bank',
  'sbi-card': 'SBI Card',
  'sbm-bank-india': 'SBM Bank (India)',
  'slice-small-finance-bank': 'Slice (company)',
  'south-indian-bank': 'South Indian Bank',
  'standard-chartered': 'Standard Chartered',
  'suryoday-small-finance-bank': 'Suryoday Small Finance Bank',
  'unity-small-finance-bank': 'Unity Small Finance Bank',
  'utkarsh-small-finance-bank': 'Utkarsh Small Finance Bank',
};

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) : {};
const only = process.argv.slice(2);
const todo = Object.entries(ARTICLES).filter(([slug]) => (only.length ? only.includes(slug) : !manifest[slug]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Few, batched API calls: Wikipedia rate-limits busy shared addresses.
async function api(params) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(`https://en.wikipedia.org/w/api.php?format=json&formatversion=2&${params}`, { headers: UA });
    const text = await res.text();
    if (res.ok && text.startsWith('{')) return JSON.parse(text);
    await sleep(15000 * (i + 1));
  }
  throw new Error('Wikipedia API kept refusing');
}

// 1. The infobox "logo" field of every article, in one call.
const pages = (await api(`action=query&redirects=1&prop=revisions&rvprop=content&rvslots=main&titles=${encodeURIComponent(todo.map(([, t]) => t).join('|'))}`)).query;
const norm = new Map();
for (const n of [...(pages.normalized ?? []), ...(pages.redirects ?? [])]) norm.set(n.from, n.to);
const resolve = (t) => { let x = t; for (let i = 0; i < 3 && norm.has(x); i++) x = norm.get(x); return x; };
const logoOf = {};
for (const [slug, title] of todo) {
  const page = pages.pages.find((p) => p.title === resolve(title));
  const text = page?.revisions?.[0]?.slots?.main?.content ?? '';
  const m = text.match(/\|\s*logo\s*=\s*(?:\[\[)?(?:File:|Image:)?([^|\]\n<{]+?\.(?:svg|png|jpg|jpeg))/i);
  // Some infoboxes put the logo in "image" instead; check those files by eye.
  const m2 = m ?? text.match(/\|\s*image\s*=\s*(?:\[\[)?(?:File:|Image:)?([^|\]\n<{]+?\.(?:svg|png|jpg|jpeg))/i);
  if (m2) logoOf[slug] = m2[1].trim(); else console.log(`skip ${slug}: no logo in the infobox`);
}

// 2. A 256px-wide rendering of every logo file, in one call.
const files = Object.values(logoOf).map((f) => `File:${f}`);
const info = files.length ? (await api(`action=query&prop=imageinfo&iiprop=url|size&iiurlwidth=256&titles=${encodeURIComponent(files.join('|'))}`)).query : { pages: [] };
const fnorm = new Map((info.normalized ?? []).map((n) => [n.from, n.to]));

// 3. Download each image.
for (const [slug, file] of Object.entries(logoOf)) {
  try {
    const t = fnorm.get(`File:${file}`) ?? `File:${file}`;
    const ii = info.pages.find((p) => p.title === t)?.imageinfo?.[0];
    if (!ii?.url) throw new Error(`no image info for ${file}`);
    // The original file (SVG or PNG) from upload.wikimedia.org, retried while rate limited.
    let res;
    for (let i = 0; i < 5; i++) { res = await fetch(ii.url, { headers: UA }); if (res.status !== 429) break; await sleep(10000 * (i + 1)); }
    const type = res.headers.get('content-type') ?? '';
    if (!res.ok || !/^image\/(png|jpeg|svg\+xml)/.test(type)) throw new Error(`HTTP ${res.status} ${type}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length > 200_000) throw new Error(`too large (${buf.length})`);
    const out = `${slug}.${type.includes('svg') ? 'svg' : type.includes('png') ? 'png' : 'jpg'}`;
    for (const old of fs.readdirSync(OUT).filter((f) => f.startsWith(`${slug}.`) && f !== out)) fs.rmSync(path.join(OUT, old));
    fs.writeFileSync(path.join(OUT, out), buf);
    manifest[slug] = {
      file: out,
      source: ii.descriptionurl,
      width: ii.width,
      height: ii.height,
      fetchedOn: new Date().toISOString().slice(0, 10),
      note: 'Bank trademark, shown only to identify the bank.',
    };
    console.log(`ok   ${slug}: ${file} ${ii.width}x${ii.height} (${buf.length} bytes)`);
  } catch (e) {
    console.log(`skip ${slug}: ${e.message}`);
  }
  await sleep(1500);
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

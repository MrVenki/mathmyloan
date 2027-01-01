import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '..');
const dist = (p) => path.join(ROOT, 'dist', p);

test('build produces the keyword-target pages with no broken values', () => {
  execFileSync(process.execPath, [path.join(ROOT, 'src', 'build.js')], { cwd: ROOT, stdio: 'pipe' });
  const required = [
    'index.html',
    'home-loan/index.html',
    'home-loan/sbi/index.html',
    'home-loan-emi-calculator/index.html',
    'home-loan-eligibility-calculator/index.html',
    'home-loan-prepayment-calculator/index.html',
    'home-loan-balance-transfer-calculator/index.html',
    'home-loan-amortization-schedule/index.html',
    'calculators/index.html',
    'loan-interest-rates/index.html',
    'embed/index.html',
    'embed/emi/index.html',
    'stamp-duty-calculator/index.html',
    'stamp-duty-in-maharashtra/index.html',
    'pdf.js',
    'credit-card-charges/index.html',
    'credit-card-charges/rent-payment/index.html',
    'credit-card-charges/hdfc-bank/index.html',
    'credit-card-charges/hdfc-bank/utility-bill-payment/index.html',
  ];
  for (const f of required) assert.ok(fs.existsSync(dist(f)), `missing ${f}`);

  const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
  for (const file of walk(dist('')).filter((f) => f.endsWith('.html'))) {
    const html = fs.readFileSync(file, 'utf8');
    assert.ok(!/NaN|undefined|\[object Object\]|(?<!Neu )Infinity/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')), `bad value in ${file}`);
    assert.ok(/<title>[^<]{10,}<\/title>/.test(html), `missing title in ${file}`);
  }

  const sitemap = fs.readFileSync(dist('sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('/home-loan-eligibility-calculator/'));
  assert.ok(!sitemap.includes('/embed/emi/'), 'embed frame must not be in the sitemap');
  // A loan hub is in the sitemap only when it has at least one bank rate to show.
  const products = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'products.json'), 'utf8'));
  for (const loan of JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'loans.json'), 'utf8'))) {
    const listed = sitemap.includes(`/${loan.slug}/<`);
    assert.equal(listed, products.some((p) => p.loan === loan.slug && !p.review), `${loan.slug} hub sitemap entry`);
  }
  assert.ok(fs.readFileSync(dist('embed/emi/index.html'), 'utf8').includes('noindex'));
});

test('the pros list words a fee waiver the way the card does', () => {
  const cards = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'cards.json'), 'utf8')).cards;
  for (const c of cards.filter((x) => x.annualFee && x.waiverSpend != null && /more than|over|above/i.test(x.feeWaiver ?? ''))) {
    const f = dist(`credit-cards/${c.issuer}/${c.slug}/index.html`);
    if (fs.existsSync(f)) assert.match(fs.readFileSync(f, 'utf8'), /Annual fee waived if you spend more than ₹/, c.slug);
  }
});

test('every page carries the security policy and inline data cannot close its script tag', () => {
  if (!fs.existsSync(dist('index.html'))) execFileSync(process.execPath, [path.join(ROOT, 'src', 'build.js')], { cwd: ROOT, stdio: 'pipe' });
  for (const p of ['index.html', 'home-loan/index.html', 'credit-cards/index.html', 'embed/emi/index.html', 'loan-against-fd/index.html']) {
    const html = fs.readFileSync(dist(p), 'utf8');
    assert.match(html, /<meta http-equiv="Content-Security-Policy" content="default-src 'self';[^"]*object-src 'none'/, p);
    for (const [, js] of html.matchAll(/<script(?: type="application\/ld\+json")?>([\s\S]*?)<\/script>/g)) assert.ok(!js.includes('<'), `${p}: raw "<" inside an inline script`);
  }
  const admin = fs.readFileSync(dist('admin/index.html'), 'utf8');
  assert.match(admin, /script-src 'self';[^"]*connect-src https:\/\/api\.github\.com/);
  assert.doesNotMatch(fs.readFileSync(dist('admin/admin.js'), 'utf8'), /__REPO__|__BRANCH__/);
});

const json = (...p) => JSON.parse(fs.readFileSync(path.join(ROOT, ...p), 'utf8'));
const cfg = json('config.json');
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ensureBuilt = () => { if (!fs.existsSync(dist('index.html'))) execFileSync(process.execPath, [path.join(ROOT, 'src', 'build.js')], { cwd: ROOT, stdio: 'pipe' }); };
const pageFile = (url) => dist(`${url.slice(1)}index.html`);
const cardPath = (c) => `/credit-cards/${c.issuer}/${c.slug}/`;
// Cards drop off the site as their check dates age, so these tests only look at cards that were built.
const liveCards = () => json('data', 'cards.json').cards.filter((c) => fs.existsSync(pageFile(cardPath(c))));

test('moved pages send readers and search engines to the new address', () => {
  ensureBuilt();
  const lists = ['sitemap.xml', 'search-index.json', 'urls.json', 'cards-data.json'].map((f) => [f, fs.readFileSync(dist(f), 'utf8')]);
  for (const [from, to] of Object.entries(json('data', 'redirects.json'))) {
    assert.ok(from.startsWith('/') && from.endsWith('/') && to.startsWith('/') && to.endsWith('/'), `${from}: both addresses start and end with "/"`);
    // A target that has dropped off the site gets no redirect.
    if (!fs.existsSync(pageFile(to))) continue;
    const html = fs.readFileSync(pageFile(from), 'utf8');
    assert.ok(html.includes(`<meta http-equiv="refresh" content="0; url=${cfg.basePath}${to}">`), `${from}: refresh`);
    assert.ok(html.includes(`<link rel="canonical" href="${cfg.siteUrl}${to}">`), `${from}: canonical`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${from}: one h1`);
    assert.match(html, /<meta http-equiv="Content-Security-Policy" content="default-src 'self';/, `${from}: security policy`);
    assert.doesNotMatch(html, /noindex/, `${from}: noindex would stop the old page passing on its ranking`);
    const slug = from.split('/').at(-2);
    for (const [f, text] of lists) assert.ok(!text.includes(from) && !text.includes(`"${slug}"`), `${f} still lists ${from}`);
  }
});

test('card review titles fit a search result, lead with the card name and are unique', () => {
  ensureBuilt();
  const seen = new Map();
  for (const c of liveCards()) {
    const title = /<title>([^<]*)<\/title>/.exec(fs.readFileSync(pageFile(cardPath(c)), 'utf8'))[1];
    assert.ok(title.length <= 70, `${c.slug}: title is ${title.length} characters`);
    assert.ok(title.startsWith(escHtml(c.name)), `${c.slug}: "${title}" does not start with the card name`);
    assert.ok(!seen.has(title), `${c.slug} and ${seen.get(title)} share the title "${title}"`);
    seen.set(title, c.slug);
  }
});

test('the South Indian Bank page links to its co-branded cards from other issuers', () => {
  ensureBuilt();
  const page = pageFile('/credit-cards/south-indian-bank/');
  if (!fs.existsSync(page)) return;
  const html = fs.readFileSync(page, 'utf8');
  for (const c of liveCards().filter((x) => x.issuer !== 'south-indian-bank' && x.name.startsWith('South Indian Bank '))) {
    assert.ok(html.includes(`<a href="${cfg.basePath}${cardPath(c)}">`), `no link to ${c.slug}`);
  }
});

// The cards in a page's lists, read from the built HTML.
const listedCards = (html) => [...html.matchAll(/<a class="ccard" href="([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g)].map(([, link, attrs, body]) => ({
  path: link.slice(cfg.basePath.length), body, fee: Number(/data-fee="([^"]*)"/.exec(attrs)[1]), waive: /data-waive="([^"]*)"/.exec(attrs)?.[1] ?? null,
}));
const hasWaiver = (c) => c.annualFee > 0 && c.waiverSpend != null;
const feeOptions = (html) => [...(/<select data-cb-fee>([\s\S]*?)<\/select>/.exec(html)?.[1] ?? '').matchAll(/<option value="([^"]*)"/g)].map((m) => m[1]);
const feeMatch = () => {
  const src = /function feeMatch\([\s\S]*?\n  \}/.exec(fs.readFileSync(path.join(ROOT, 'src', 'client.js'), 'utf8'));
  assert.ok(src, 'feeMatch is missing from src/client.js');
  return new Function(`return ${src[0]}`)();
};

test('card lists show the yearly spend that waives the fee, only where fee and target are known', () => {
  ensureBuilt();
  const rows = new Map(listedCards(fs.readFileSync(pageFile('/credit-cards/'), 'utf8')).map((r) => [r.path, r]));
  for (const c of liveCards()) {
    const row = rows.get(cardPath(c));
    assert.ok(row, `${c.slug} is not on the hub`);
    const line = /<span class="cc-waive">([^<]*)<\/span>/.exec(row.body)?.[1] ?? null;
    const spend = `₹${c.waiverSpend?.toLocaleString('en-IN')}`;
    const wording = /\b(more than|over|above)\b/i.test(c.feeWaiver ?? '') ? `more than ${spend}` : `${spend} or more`;
    assert.equal(line, hasWaiver(c) ? `Annual fee waived if you spend ${wording} in a year` : null, c.slug);
    assert.equal(row.waive, hasWaiver(c) ? String(c.waiverSpend) : null, `${c.slug}: data-waive`);
  }
});

test('the annual fee filter matches the cards whose data fits each option', () => {
  ensureBuilt();
  const html = fs.readFileSync(pageFile('/credit-cards/'), 'utf8');
  const match = feeMatch(), rows = listedCards(html), live = liveCards();
  const options = feeOptions(html);
  for (const o of ['', '0', '1000', '5000']) assert.ok(options.includes(o), `option "${o}" is missing`);
  for (const o of options) {
    const fits = (c) => (o === '' ? true : o.startsWith('w') ? hasWaiver(c) && c.waiverSpend <= Number(o.slice(1)) : c.annualFee != null && c.annualFee <= Number(o));
    assert.deepEqual(rows.filter((r) => match(o, r.fee, r.waive)).map((r) => r.path).sort(), live.filter(fits).map(cardPath).sort(), `option "${o}"`);
  }
  // Fixed examples, so the rule is tested whatever cards are live.
  assert.ok(match('w100000', 500, '100000'));
  assert.ok(!match('w100000', 500, '100001'));
  assert.ok(!match('w100000', 0, null));
  assert.ok(!match('1000', -1, '50000'), 'an unknown fee matches no fee option');
});

test('each card list offers exactly the waiver options that match a card on it', () => {
  ensureBuilt();
  const match = feeMatch();
  const pages = fs.readdirSync(dist('credit-cards'), { recursive: true }).filter((f) => path.basename(f) === 'index.html');
  let lists = 0;
  for (const f of pages) {
    const html = fs.readFileSync(dist(path.join('credit-cards', f)), 'utf8');
    const parts = html.split('data-cbrowse>').slice(1);
    for (const part of parts) {
      lists++;
      const rows = listedCards(part.split('data-cb-more')[0]);
      const want = ['w50000', 'w100000', 'w200000', 'w300000'].filter((o) => rows.some((r) => match(o, r.fee, r.waive)));
      assert.deepEqual(feeOptions(part).filter((o) => o.startsWith('w')), want, f);
      assert.equal(part.includes('<optgroup label="Fee waived if you spend">'), want.length > 0, `${f}: option group`);
    }
  }
  assert.ok(lists > 0, 'no filterable card list was found');
});

test('a card whose points have one use says so instead of the general redemption text', () => {
  ensureBuilt();
  for (const c of liveCards().filter((x) => x.transfer?.only)) {
    const section = /<h2 id="transfer">[\s\S]*?(?=<h2|<\/section>)/.exec(fs.readFileSync(pageFile(cardPath(c)), 'utf8'))[0];
    assert.ok(section.includes(`Points can be redeemed only as ${escHtml(c.transfer.only)}.`), c.slug);
    assert.doesNotMatch(section, /statement credit/, c.slug);
    assert.ok(fs.readFileSync(pageFile(cardPath(c)), 'utf8').includes(`Points have one use: ${escHtml(c.transfer.only)}`), `${c.slug} cons`);
    assert.doesNotMatch(fs.readFileSync(pageFile(cardPath(c)), 'utf8'), /data-ccvalue/, `${c.slug}: no yearly value in rupees`);
  }
  const apollo = json('data', 'cards.json').cards.find((c) => c.name === 'Apollo SBI Card SELECT');
  if (apollo) assert.match(apollo.transfer?.only ?? '', /Apollo Health Credits/);
});

const sitePage = (p) => { ensureBuilt(); return fs.readFileSync(pageFile(p), 'utf8'); };

test('the value calculator starts empty, with a message, when a card has no known value back', () => {
  const src = /function valueBack\([\s\S]*?\n  \}/.exec(fs.readFileSync(path.join(ROOT, 'src', 'client.js'), 'utf8'));
  assert.ok(src, 'valueBack is missing from src/client.js');
  const valueBack = new Function(`return ${src[0]}`)();
  for (const [raw, want] of [['', null], ['abc', null], ['0', 0], ['1', 1], ['-2', 0], ['1,000', 1000]]) assert.equal(valueBack(raw), want, `"${raw}"`);

  const box = (html) => /<div class="card" data-ccvalue data-ask="([^"]+)">[\s\S]*?name="rpct" value="([^"]*)"[\s\S]*?<div class="out" aria-live="polite">([^<]*)<\/div>/.exec(html).slice(1);
  let empty = 0;
  for (const c of liveCards()) {
    const html = sitePage(cardPath(c));
    if (!html.includes('data-ccvalue')) continue;
    const [ask, value, out] = box(html), known = c.baseRewardPct ?? c.rewardRatePct;
    assert.equal(value, String(known ?? ''), c.slug);
    if (known == null) { empty++; assert.match(ask, /We don.*t have one value-back figure/, c.slug); }
    assert.equal(out, known == null ? ask : '', c.slug);
    assert.equal(/Enter your monthly spending and the value back you expect/.test(html), known == null, c.slug);
  }
  assert.ok(empty > 0, 'no card without a known value was tested');
  const play = sitePage('/credit-cards/rbl-bank/rbl-bank-play-credit-card/');
  assert.equal(box(play)[1], '');
  assert.ok(!play.includes('NaN'));
  for (const p of ['/credit-cards/rbl-bank/rbl-bank-indianoil-xtra-credit-card/', '/credit-card-rewards-calculator/']) assert.deepEqual(box(sitePage(p)), ['Enter a value back to see the yearly value.', '1', ''], p);
});

test('no page says caps are monthly for every card', () => {
  ensureBuilt();
  for (const f of fs.readdirSync(dist(''), { recursive: true }).filter((x) => x.endsWith('.html'))) assert.ok(!fs.readFileSync(dist(f), 'utf8').includes('before monthly caps and excluded'), f);
});

test('the UPI charges answer is on its page only, near the top, with no sources shown', () => {
  const a = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'page-answers.json'), 'utf8')).upi;
  const html = sitePage('/credit-cards/rupay-upi/');
  const at = (s) => { assert.equal(html.split(s).length, 2, `${s} should appear once`); return html.indexOf(s); };
  const order = ['<div class="answer">', 'id="compare"', 'id="by-type"', 'id="charges"', 'id="top-picks"'].map(at);
  assert.deepEqual(order, [...order].sort((x, y) => x - y));
  for (const l of a.links) at(` id="${l.href.slice(1)}"`);
  // Box, FAQ and structured data all carry the same answer.
  assert.equal(html.split(`<p>${escHtml(a.short.text)}</p>`).length, 3);
  assert.ok(html.includes(JSON.stringify(a.short.text)), 'structured data');
  for (const s of Object.values(a.sources)) for (const x of [s.url, s.supports, escHtml(s.supports)]) assert.ok(!html.includes(x), x);
  for (const f of fs.readdirSync(dist('credit-cards'), { recursive: true }).filter((x) => x.endsWith('index.html') && x !== path.join('rupay-upi', 'index.html'))) {
    assert.ok(!fs.readFileSync(dist(path.join('credit-cards', f)), 'utf8').includes('id="charges"'), f);
  }
});

test('cards that are no longer issued have no apply link, and no wrong redemption text', () => {
  const stopped = liveCards().filter((c) => c.status);
  assert.ok(stopped.length);
  for (const c of stopped) assert.doesNotMatch(fs.readFileSync(pageFile(cardPath(c)), 'utf8'), /Apply on /, c.slug);
  const noCatalogue = liveCards().filter((x) => x.catalogue === false);
  assert.ok(noCatalogue.length);
  for (const c of noCatalogue) {
    assert.doesNotMatch(fs.readFileSync(pageFile(cardPath(c)), 'utf8'), /rewards catalogue for vouchers/, c.slug);
  }
});

test('pages of cards with a status drop how to get the card and keep the review', () => {
  for (const c of liveCards().filter((x) => x.status)) {
    const html = sitePage(cardPath(c));
    for (const gone of ['>Eligibility<', 'Documents you need', 'Is it worth it for you?', 'Eligibility:', 'data-ccvalue']) assert.ok(!html.includes(gone), `${c.slug}: ${gone}`);
    for (const kept of [`<p class="warn-box">${escHtml(c.status)}.</p>`, 'id="rating"', 'id="rewards"', 'id="transfer"', 'Compare with other cards']) assert.ok(html.includes(kept), `${c.slug}: ${kept}`);
    const faq = html.slice(html.indexOf('<h2>Frequently asked questions'), html.indexOf('<h2>', html.indexOf('<h2>Frequently asked questions') + 4));
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join();
    assert.doesNotMatch(faq + ld, /eligib|how to apply|documents/i, c.slug);
  }
  const open = sitePage(cardPath(liveCards().find((c) => !c.status && c.annualFee != null && !c.transfer?.only)));
  for (const kept of ['id="eligibility"', 'Documents you need', 'Is it worth it for you?']) assert.ok(open.includes(kept), kept);
});

test('the finder is described with the count of open cards, and card lists with all of them', () => {
  const all = liveCards(), open = all.filter((c) => !c.status);
  const banks = new Set(open.map((c) => c.issuer)).size;
  const home = sitePage('/');
  assert.ok(home.includes(`We rank ${open.length} cards from ${banks} banks, leave out closed ones, and`));
  assert.ok(home.includes(`<b>${all.length} cards</b>`));
  const finder = sitePage('/credit-cards/card-finder/');
  assert.ok(finder.includes(`${open.length} cards, some by invitation only, each list`) && finder.includes(`which of ${open.length} cards match best`));
  assert.ok(!finder.includes(`${all.length} cards`));
  for (const html of [home, finder]) {
    const blocks = [...html.matchAll(/<section class="bf"[\s\S]*?<\/section>/g)].map((m) => m[0]).join();
    assert.ok(blocks);
    for (const c of all.filter((x) => x.status)) assert.ok(!blocks.includes(cardPath(c)), c.slug);
  }
  const data = JSON.parse(fs.readFileSync(dist('cards-data.json'), 'utf8')).cards;
  assert.equal(data.length, all.length, 'compare still offers every card');
  assert.match(fs.readFileSync(path.join(ROOT, 'src', 'client.js'), 'utf8'), /CARDS = \(d\.cards \|\| \[\]\)\.filter\(function \(c\) \{ return !c\.status; \}\)/);
});

test('hotel lines are not shown as a movie benefit', () => {
  const html = sitePage('/credit-cards/movies/');
  // A line that names Marriott may appear only when it is really about movies or entertainment.
  const lines = [/<span class="dl">Movie benefit: <\/span>([^<]*)/g, /<b>Movie benefit:<\/b>([^<]*)/g, /<\/span><\/td><td>([^<]*)<\/td>/g, /\d\/5 · ([^<]*)/g].flatMap((re) => [...html.matchAll(re)].map((m) => m[1]));
  assert.ok(lines.length > 10);
  for (const b of lines.filter((x) => /marriott/i.test(x))) assert.match(b, /movie|entertainment/i);
});

test('the rewards calculator has its own note and the others keep theirs', () => {
  const general = 'Use the monthly interest rate and minimum due rule';
  const html = sitePage('/credit-card-rewards-calculator/');
  assert.ok(html.includes("The figures filled in are examples. Use your own card's numbers."));
  assert.ok(!html.includes(general));
  for (const p of ['interest', 'minimum-due', 'emi']) assert.ok(sitePage(`/credit-card-${p}-calculator/`).includes(general), p);
});

test('a fee that starts after some free years is never shown as a fee every year', () => {
  const later = liveCards().filter((c) => c.feeFreeYears);
  assert.ok(later.length);
  for (const c of later) {
    const html = sitePage(cardPath(c)), fee = `₹${c.annualFee.toLocaleString('en-IN')}`, from = `from year ${c.feeFreeYears + 1}`;
    assert.doesNotMatch(html, /every year/, c.slug);
    for (const s of [`<td>${fee} + GST ${from}</td>`, `Annual fee of ${fee} plus GST ${from}`, `There is no annual fee for the first ${c.feeFreeYears} years. From year ${c.feeFreeYears + 1} it is ${fee} plus GST.`, `For the first ${c.feeFreeYears} years, enter 0 as the annual fee.`, `annual fee ${fee} ${from}`]) assert.ok(html.includes(s), `${c.slug}: ${s}`);
    assert.ok(sitePage(`/credit-cards/${c.issuer}/`).includes(`<b>${fee} ${from}</b>`));
    assert.equal(JSON.parse(fs.readFileSync(dist('cards-data.json'), 'utf8')).cards.find((x) => x.slug === c.slug).feeFrom, ` ${from}`);
  }
  const fixed = liveCards().find((c) => !c.feeFreeYears && c.annualFee > 0 && c.annualFee < 5000 && c.waiverSpend == null);
  assert.match(sitePage(cardPath(fixed)), /plus GST every year/);
});

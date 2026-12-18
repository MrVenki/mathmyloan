// Credit card section: hub, category pages, card pages, card calculators and a guide.
// Card facts come only from data/cards.json (see publishableCard in src/data.js). Sources are kept in
// the data for maintenance but, at the owner's request, are not shown on the site. Unknown fees are
// left out rather than shown as unknown.
import { CARD_CATEGORIES } from './data.js';
import { PRIORITIES, PRIORITY_GROUPS, strength, bestFor, cardsForClient, feeSum, ratingOf, ratingParts } from './finder.js';

export const CARD_HUB = '/credit-cards/';
export const CARD_GUIDE = '/credit-cards/how-credit-card-interest-works/';
export const CARD_FINDER = '/credit-cards/card-finder/';
export const CARD_COMPARE = '/credit-cards/compare/';
export const CARD_BANKS = '/credit-cards/banks/';
export const CARDS_DATA = '/cards-data.json';

export const CARD_TOOLS = [
  { url: '/credit-card-interest-calculator/', name: 'Credit card interest calculator', short: 'Interest calculator', q: 'What will my unpaid balance cost?', desc: 'Interest and GST on a balance you carry to next month, and what it adds up to over a year.' },
  { url: '/credit-card-minimum-due-calculator/', name: 'Minimum due calculator', short: 'Minimum due calculator', q: 'What if I only pay the minimum?', desc: 'How long paying only the minimum due takes to clear the bill, and the interest it costs.' },
  { url: '/credit-card-emi-calculator/', name: 'Credit card EMI calculator', short: 'EMI conversion calculator', q: 'Should I convert to EMI?', desc: 'EMI, interest, processing fee and GST on a purchase converted to EMI, against carrying it as a balance.' },
  { url: '/credit-card-rewards-calculator/', name: 'Credit card rewards calculator', short: 'Rewards calculator', q: 'Is the annual fee worth it?', desc: 'What a card gives back in a year on your spending, after its annual fee.' },
];

export const CATEGORY_INFO = {
  'lifetime-free': { name: 'Lifetime free credit cards', short: 'Lifetime free', blurb: 'Cards with no joining fee and no annual fee.' },
  cashback: { name: 'Cashback credit cards', short: 'Cashback', blurb: 'Cards that pay back a share of what you spend as a statement credit.' },
  rewards: { name: 'Rewards credit cards', short: 'Rewards', blurb: 'Cards that earn reward points you can redeem for vouchers, miles or products.' },
  'lounge-access': { name: 'Credit cards with lounge access', short: 'Lounge access', blurb: 'Cards that include airport lounge visits, either free or after a spend target.' },
  travel: { name: 'Travel credit cards', short: 'Travel', blurb: 'Cards with air miles, lounge access or lower foreign currency markup.' },
  fuel: { name: 'Fuel credit cards', short: 'Fuel', blurb: 'Cards with a fuel surcharge waiver or extra rewards at fuel stations.' },
  shopping: { name: 'Shopping credit cards', short: 'Shopping', blurb: 'Cards with extra rewards on online shopping or partner brands.' },
  premium: { name: 'Premium credit cards', short: 'Premium', blurb: 'Higher-fee cards with richer rewards, lounge access and other benefits.' },
};

const CARD_ICON = '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 9.5h19M6 15h4"/>';
const TOOL_ICONS = [
  '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
  '<path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/>',
];

export function cardSite(h) {
  const { layout, esc, href, field, faqLd, faqHtml, fmtDate, monthOf, write, avatar, cfg, cards, today, feeLink = () => '' } = h;
  const svg = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
  const fee = (n) => (n == null ? '—' : n === 0 ? 'Free' : `₹${Math.round(n).toLocaleString('en-IN')}`);
  const inrTxt = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const cardUrl = (c) => `/credit-cards/${c.issuer}/${c.slug}/`;
  const catUrl = (k) => `/credit-cards/${k}/`;
  const inCat = (k) => cards.filter((c) => c.categories.includes(k));
  const liveCats = CARD_CATEGORIES.filter((k) => inCat(k).length);
  const latest = cards.map((c) => c.retrievedOn).sort().at(-1) ?? null;
  const byFee = (list) => [...list].sort((a, b) => feeSum(a) - feeSum(b) || a.name.localeCompare(b.name));
  // Every card list on the site is shown highest rated first; equal ratings go to the lower yearly fee.
  const byRating = (list) => [...list].sort((a, b) => ratingOf(b) - ratingOf(a) || feeSum(a) - feeSum(b) || a.name.localeCompare(b.name));
  const bankUrl = (slug) => `/credit-cards/${slug}/`;
  const issuers = [...new Map(cards.map((c) => [c.issuer, c.issuerInfo])).values()]
    .map((i) => ({ ...i, list: cards.filter((c) => c.issuer === i.slug) }))
    .sort((a, b) => b.list.length - a.list.length || a.name.localeCompare(b.name));
  const stars = (r, big = false) => `<span class="rating${big ? ' big' : ''}"><span class="stars" style="--r:${(r / 5) * 100}%" role="img" aria-label="Rated ${r} out of 5"></span><b>${r.toFixed(1)}</b><span class="small">/5</span></span>`;
  const basePct = (c) => c.baseRewardPct ?? c.rewardRatePct ?? null;
  const TERMS_NOTE = 'Card features, fees and offers change from time to time. Confirm the current terms with the card issuer before you apply.';

  const toolCards = (tools = CARD_TOOLS) =>
    `<div class="grid">${tools.map((t) => `<a class="tcard" href="${href(t.url)}"><span class="ico">${svg(TOOL_ICONS[CARD_TOOLS.indexOf(t)])}</span><b>${esc(t.q)}</b><span class="d">${esc(t.desc)}</span><span class="go">${esc(t.name)}</span></a>`).join('\n')}</div>`;
  const toolChips = (except) => `<p class="chips">${CARD_TOOLS.filter((t) => t.url !== except).map((t) => `<a href="${href(t.url)}">${esc(t.name)}</a>`).join('')}<a href="${href(CARD_GUIDE)}">How card interest works</a></p>`;

  // Menu entries for the header.
  const P = Object.fromEntries(PRIORITIES.map((p) => [p.key, p.icon]));
  const MENU_ICONS = {
    finder: ['<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>', '#00897B', '#4DB6AC'],
    compare: ['<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/><path d="M6.5 9h0M17.5 9h0"/>', '#1A3A5C', '#90A4C0'],
    all: [CARD_ICON, '#C4520A', '#E8650A'],
    banks: ['<path d="M3 21h18M4 10h16M12 3l9 5H3zM6 10v9M10 10v9M14 10v9M18 10v9"/>', '#1A3A5C', '#90A4C0'],
    'lifetime-free': [P.nofee, '#00897B', '#4DB6AC'],
    cashback: [P.cashback, '#C4520A', '#E8650A'],
    rewards: [P.rewards, '#B8941F', '#D4AF37'],
    travel: [P.travel, '#1A3A5C', '#90A4C0'],
    'lounge-access': ['<path d="M4 18v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 18h16M6 18v2M18 18v2M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>', '#00897B', '#4DB6AC'],
    fuel: [P.fuel, '#C4520A', '#E8650A'],
    shopping: [P.online, '#00897B', '#4DB6AC'],
    premium: [P.premium, '#B8941F', '#D4AF37'],
    guide: ['<path d="M4 4h6a3 3 0 0 1 3 3v13a2.5 2.5 0 0 0-2.5-2.5H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2.5 2.5 0 0 1 2.5-2.5H20z"/>', '#1A3A5C', '#90A4C0'],
  };
  const mi = (k) => { const [ic, c, d] = MENU_ICONS[k]; return `<svg class="li" viewBox="0 0 24 24" aria-hidden="true" style="--c:${c};--cd:${d}">${ic}</svg>`; };
  const toolIcon = (i) => `<svg class="li" viewBox="0 0 24 24" aria-hidden="true" style="--c:#C4520A;--cd:#E8650A">${TOOL_ICONS[i]}</svg>`;
  // Menu entries for the header.
  const navMenu = () =>
    `<details class="nav-more"><summary>${svg(CARD_ICON).replace('<svg ', '<svg class="li" style="--c:#C4520A;--cd:#E8650A" ')}Credit cards</summary><div class="nav-menu"><a href="${href(CARD_FINDER)}">${mi('finder')}Card finder: match my top 5</a><a href="${href(CARD_COMPARE)}">${mi('compare')}Compare cards side by side</a><a href="${href(CARD_HUB)}">${mi('all')}All credit cards</a><a href="${href(CARD_BANKS)}">${mi('banks')}Credit cards by bank</a>${liveCats.map((k) => `<a href="${href(catUrl(k))}">${mi(k)}${esc(CATEGORY_INFO[k].name)}</a>`).join('')}<a href="${href(CARD_GUIDE)}">${mi('guide')}How card interest works</a></div></details><details class="nav-more"><summary>Card calculators</summary><div class="nav-menu">${CARD_TOOLS.map((t, i) => `<a href="${href(t.url)}">${toolIcon(i)}${esc(t.name)}</a>`).join('')}</div></details>`;
  const footerLinks = () => [[CARD_FINDER, 'Credit card finder'], [CARD_COMPARE, 'Compare cards side by side'], [CARD_HUB, 'All credit cards'], [CARD_BANKS, 'Credit cards by bank'], ...liveCats.map((k) => [catUrl(k), CATEGORY_INFO[k].name]), ...CARD_TOOLS.map((t) => [t.url, t.name]), [CARD_GUIDE, 'How card interest works']];

  // One card in a list.
  const cardRow = (c) => `<a class="ccard" href="${href(cardUrl(c))}" data-bank="${c.issuer}" data-fee="${c.joiningFee === 0 && c.annualFee === 0 ? 0 : c.annualFee ?? -1}" data-cats="${c.categories.join(' ')}" data-name="${esc(`${c.name} ${c.issuerInfo.short}`.toLowerCase())}">
<span class="cc-top">${avatar(c.issuerInfo.short, c.issuer)}<span><b>${esc(c.name)}</b><span class="small">${esc(c.issuerInfo.name)}</span></span></span>
${stars(ratingOf(c))}
<span class="cc-fees">${c.joiningFee != null ? `<span><i>Joining fee</i><b>${fee(c.joiningFee)}</b></span>` : ''}${c.annualFee != null ? `<span><i>Annual fee</i><b>${fee(c.annualFee)}</b></span>` : ''}${c.forexMarkupPct != null ? `<span><i>Forex</i><b>${c.forexMarkupPct}%</b></span>` : ''}</span>
${c.rewards ? `<span class="cc-perk">${esc(c.rewards)}</span>` : ''}
${c.status ? `<span class="cc-warn">${esc(c.status)}</span>` : ''}</a>`;
  const cardList = (list) => `<div class="cgrid">${byRating(list).map(cardRow).join('\n')}</div>`;
  // A filterable list: search box, bank, fee and type filters (the script shows 24 at a time).
  const cardBrowser = (list, { bank = true } = {}) => {
    const banks = [...new Set(list.map((c) => c.issuer))].map((k) => list.find((c) => c.issuer === k).issuerInfo).sort((a, b) => a.name.localeCompare(b.name));
    const cats = CARD_CATEGORIES.filter((k) => list.some((c) => c.categories.includes(k)));
    return `<div class="cbrowse" data-cbrowse>
<div class="cb-bar" hidden><label class="cb-q"><span class="sr">Search cards</span><input type="search" placeholder="Search ${list.length} cards by name or bank" data-cb-q autocomplete="off"></label>
${bank && banks.length > 1 ? `<label><span class="sr">Bank</span><select data-cb-bank><option value="">All banks</option>${banks.map((i) => `<option value="${i.slug}">${esc(i.name)}</option>`).join('')}</select></label>` : ''}
<label><span class="sr">Annual fee</span><select data-cb-fee><option value="">Any annual fee</option><option value="0">Lifetime free</option><option value="1000">Up to ₹1,000</option><option value="5000">Up to ₹5,000</option></select></label>
${cats.length > 1 ? `<label><span class="sr">Card type</span><select data-cb-cat><option value="">Any type</option>${cats.map((k) => `<option value="${k}">${esc(CATEGORY_INFO[k].short)}</option>`).join('')}</select></label>` : ''}
</div>
<p class="cb-count small" aria-live="polite"></p>
${cardList(list)}
<p class="cb-more-wrap"><button type="button" class="btn-lg ghost" data-cb-more hidden>Show more cards</button></p>
</div>`;
  };
  const trust = () => `<p class="note-line">${TERMS_NOTE}</p>`;

  // ---------- review: pros, cons and exclusions worked out from the card's facts ----------
  const prosOf = (c) => {
    const p = [];
    if (c.joiningFee === 0 && c.annualFee === 0) p.push('No joining fee and no annual fee');
    else if (c.joiningFee === 0 && c.annualFee != null) p.push('No joining fee');
    if (c.annualFee && c.waiverSpend != null) p.push(`Annual fee waived if you spend ${inrTxt(c.waiverSpend)} or more in a year`);
    if (c.lounge) p.push(`Airport lounge access: ${c.lounge}`);
    if (c.forexMarkupPct === 0) p.push('No foreign currency markup on spends abroad');
    else if (c.forexMarkupPct != null && c.forexMarkupPct <= 2) p.push(`Low foreign currency markup of ${c.forexMarkupPct}%`);
    const f = c.features ?? {};
    if (f.upi >= 0.6) p.push('RuPay card that you can link to UPI apps and pay by scanning QR codes');
    if (f.easy >= 0.9) p.push('Issued against a fixed deposit, so it suits people with no credit history');
    if (f.rail >= 0.8) p.push('Benefits on IRCTC train bookings');
    if (f.insurance >= 0.6) p.push('Earns rewards on insurance premiums, within a monthly cap');
    if (f.education >= 0.6) p.push('Earns rewards on school fees');
    const strong = PRIORITIES.filter((x) => !['nofee', 'forex', 'travel', 'upi', 'easy', 'rail', 'rewards', 'premium', 'insurance', 'education', 'govt'].includes(x.key) && (f[x.key] ?? 0) >= 0.8).slice(0, 2);
    if (strong.length) p.push(`Extra rewards on ${strong.map((x) => x.label.toLowerCase()).join(' and ')}`);
    if (c.transfer?.partners) p.push(`Points transfer to ${c.transfer.partners.length} airline and hotel programmes`);
    const seen = p.join(' ').toLowerCase();
    for (const x of c.perks ?? []) if (!(/annual fee waived|lounge/i.test(x) && /annual fee waived|lounge/.test(seen) && (/lounge/i.test(x) ? /lounge/.test(seen) : /annual fee waived/.test(seen)))) p.push(x);
    const base = basePct(c);
    if (base != null && base >= 1) p.push(`Solid base reward of about ${base}% on everyday spends`);
    // Fill from the card's own reward facts until pros outnumber cons.
    const need = consOf(c).length + 1;
    const facts = (c.rewardBullets ?? c.highlights ?? []).filter((b) => !(c.baseReward && b.startsWith(c.baseReward)) && !/markup|lifetime free|no annual fee|^no /i.test(b) && !p.some((x) => x.toLowerCase() === b.toLowerCase()));
    for (const b of facts) { if (p.length >= Math.max(need, 3)) break; p.push(b); }
    return [...new Set(p)];
  };
  const consOf = (c) => {
    const k = [];
    if (c.status) k.push(c.status);
    k.push(...(c.cons ?? []));
    if (c.annualFee >= 5000) k.push(`High annual fee of ${inrTxt(c.annualFee)} plus GST, worth it only if you use the benefits`);
    else if (c.annualFee > 0 && c.waiverSpend == null) k.push(`Annual fee of ${inrTxt(c.annualFee)} plus GST every year`);
    if (c.forexMarkupPct != null && c.forexMarkupPct >= 3) k.push(`Foreign currency markup of ${c.forexMarkupPct}% makes it costly abroad`);
    if (c.note) k.push(`Eligibility: ${c.note}`);
    if (c.interestMonthlyPct != null && c.interestMonthlyPct >= 3.5) k.push(`Interest of ${c.interestMonthlyPct}% a month if you carry a balance`);
    return k;
  };
  const COMMON_EXCL = ['Fuel (most cards give a surcharge waiver instead of rewards)', 'Rent payments', 'Wallet loads', 'Income tax and other government payments', 'Insurance premiums, on many cards', 'School and college fees, on many cards', 'EMI conversions and cash withdrawals'];
  const reviewHtml = (c) => {
    const pros = prosOf(c), cons = consOf(c);
    const bullets = c.rewardBullets ?? c.highlights ?? (c.rewards ? [c.rewards] : []);
    const excl = c.exclusions ?? [];
    const rp = ratingParts(c), r = ratingOf(c);
    const pct = (x) => `${Math.round(x * 100)}%`;
    const elig = [...(c.eligibility ?? ['Age 18 or older', 'Indian resident with a regular income from salary or business']), 'A good credit history; a score of 750 or more improves your chances'];
    const tr = c.transfer;
    const transferHtml = tr?.partners
      ? `<p>${esc(c.name)} earns ${esc(tr.programme)}, which you can move to these airline and hotel programmes:</p><p class="chips static">${tr.partners.map((x) => `<span>${esc(x)}</span>`).join('')}</p>${tr.note ? `<p class="small">${esc(tr.note)} Transfer rates differ by partner and are shown in the bank's rewards portal.</p>` : `<p class="small">Transfer rates differ by partner and are shown in the bank's rewards portal.</p>`}`
      : tr?.direct
        ? `<p>This is a co-branded card: what you earn goes straight into your <b>${esc(tr.direct)}</b> account, so there is nothing to transfer. Use it for flights, stays or upgrades with that programme.</p>`
        : (c.features?.cashback ?? 0) >= 0.8 && !/point|miles|neucoin/i.test((c.rewardBullets ?? []).join(' ') + (c.rewards ?? ''))
          ? `<p>This card pays cashback rather than points, so there are no points to transfer. Cashback is credited to your card statement.</p>`
          : `<p>Points are redeemed through ${esc(c.issuerInfo.name)}'s rewards catalogue for vouchers, products, travel bookings or statement credit. This card has no airline or hotel points transfer.</p>`;
    return `<h2 id="rating">Our rating</h2>
<div class="rate-box">${stars(r, true)}<ul class="rate-parts"><li><span>Value back</span><i style="--w:${pct(rp.value)}"></i></li><li><span>Fees</span><i style="--w:${pct(rp.cost)}"></i></li><li><span>Travel</span><i style="--w:${pct(rp.travel)}"></i></li><li><span>Other benefits</span><i style="--w:${pct(rp.perks)}"></i></li></ul></div>
<details class="small rate-how"><summary>How we rate cards</summary><p>Every card is scored the same way: value back on spending (35%), what it costs each year after any fee waiver (25%), travel benefits such as lounges, forex markup and points transfer (20%), and other benefits such as welcome gifts, insurance and add-ons (20%). The total is turned into a rating out of 5. No bank pays for a rating.</p></details>
<h2 id="review">Review: pros and cons</h2>
<div class="pc">${pros.length ? `<div class="pc-col pc-pro"><h3>Pros</h3><ul>${pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}<div class="pc-col pc-con"><h3>Cons</h3><ul>${(cons.length ? cons : ['Rewards are usually limited on rent, fuel, wallet loads and similar spends']).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
${bullets.length ? `<h2>Rewards and benefits</h2><ul class="ticks">${bullets.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
<h2>${excl.length ? 'Spends that earn no rewards' : 'Spends that often earn no rewards'}</h2>
${excl.length
  ? `<ul class="crosses">${excl.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">The card's reward terms have the full list.</p>`
  : `<ul class="crosses">${COMMON_EXCL.filter((x) => !(/insurance/i.test(x) && (c.features?.insurance ?? 0) >= 0.5) && !(/school/i.test(x) && (c.features?.education ?? 0) >= 0.5) && !(/fuel/i.test(x) && (c.features?.fuel ?? 0) >= 0.7)).map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">These are commonly left out of rewards on Indian credit cards. The card's reward terms have the full list.</p>`}
<h2 id="transfer">Points transfer</h2>
${transferHtml}
<h2 id="eligibility">Eligibility</h2>
<ul class="ticks">${elig.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h3>Documents you need</h3>
<ul><li>Identity proof: PAN card, plus Aadhaar, passport, voter ID or driving licence</li><li>Address proof: Aadhaar, passport, driving licence or a recent utility bill</li><li>Income proof: latest salary slips or ITR, and recent bank statements</li><li>A recent passport-size photo</li></ul>
<p class="small">The bank decides approval and your credit limit from your income, existing loans and credit history.</p>`;
  };

  // Facts from the RBI Master Direction on credit and debit cards (2022), linked on each page that uses them.
  const RBI_URL = 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12300';
  const rights = `<div class="steps">
<div class="step"><em>1</em><b>Close any time</b><span>The issuer must act on a request to close your card within seven working days, once dues are paid.</span></div>
<div class="step"><em>2</em><b>Late fee only after 3 days</b><span>A payment is reported as past due, and penal charges apply, only when it is more than three days late.</span></div>
<div class="step"><em>3</em><b>No interest on unpaid fees</b><span>Unpaid charges, levies and taxes cannot be added to the balance to charge interest on them.</span></div>
</div><p class="small">From the <a rel="noopener" href="${RBI_URL}">RBI Master Direction on credit and debit cards</a>. Read the full rules there.</p>`;

  const calcNote = '<p class="note-line">Use the monthly interest rate and minimum due rule printed on your card statement or the issuer\'s fee page. The defaults are examples only.</p>';

  // ---------- card finder ----------
  const picon = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>`;
  const finderWidget = ({ heading = 'h2' } = {}) => cards.length ? `<div class="finder" data-finder data-src="${href(CARDS_DATA)}" data-compare="${href(CARD_COMPARE)}">
<div class="fd-head"><span class="fd-k">Card finder</span><${heading} class="fd-h">What matters most to you?</${heading}><p class="fd-sub">Tap up to <b>5 priorities</b>, most important first. We find the 5 of all ${cards.length} cards that match best and show them highest rated first.</p></div>
${PRIORITY_GROUPS.map((g) => `<div class="fd-group"><p class="fd-gl">${esc(g.label)}</p><div class="fd-chips" role="group" aria-label="${esc(g.label)}">${PRIORITIES.filter((p) => p.group === g.key).map((p) => `<button type="button" class="fd-chip" data-p="${p.key}" aria-pressed="false"${p.note ? ` data-note="${esc(p.note)}"` : ''}><span class="fd-n" aria-hidden="true"></span>${picon(p)}<span class="fd-l">${esc(p.label)}</span></button>`).join('')}</div></div>`).join('')}
<div class="fd-bar"><p class="fd-order" aria-live="polite">Pick your first priority.</p><button type="button" class="fd-reset" data-reset hidden>Start again</button></div>
<p class="fd-note" hidden></p>
<ol class="fd-results" aria-live="polite"></ol>
<noscript><p class="small">The finder needs JavaScript. Every card is listed on the <a href="${href(CARD_HUB)}">credit cards page</a> and by <a href="${href(CARD_BANKS)}">bank</a>.</p></noscript>
</div>` : '';

  // Static "best for" lists (crawlable, and the no-script version of the finder).
  // Headings worded the way people search ("best cashback credit cards"), linked to the matching list page.
  const BEST_HEADINGS = {
    lounge: ['Best credit cards with lounge access', 'lounge-access'],
    nofee: ['Best lifetime free credit cards', 'lifetime-free'], cashback: ['Best cashback credit cards', 'cashback'], rewards: ['Best reward points credit cards', 'rewards'],
    welcome: ['Best credit cards with a welcome bonus'], easy: ['Best credit cards for beginners'], online: ['Best credit cards for online shopping', 'shopping'],
    dining: ['Best credit cards for dining and food delivery'], bills: ['Best credit cards for groceries and bills'], upi: ['Best RuPay credit cards for UPI'],
    fuel: ['Best fuel credit cards', 'fuel'], movies: ['Best credit cards for movies'], travel: ['Best travel credit cards', 'travel'],
    forex: ['Best credit cards for international use (low forex markup)'], rail: ['Best credit cards for IRCTC train tickets'], premium: ['Best premium credit cards', 'premium'],
    insurance: ['Best credit cards for insurance premiums'], education: ['Best credit cards for school and college fees'], govt: ['Best credit cards for tax and government payments'],
  };
  const LOUNGE = { key: 'lounge', label: 'Lounge access', icon: '<path d="M4 18v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M4 18h16M6 18v2M18 18v2M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3"/>' };
  // Cards with airport lounge visits (the lounge-access category), ranked like travel cards.
  const loungeBest = (n = 3) => bestFor(inCat('lounge-access'), 'travel', n);
  // List pages for priorities with no card category of their own, so every "best for" heading has a page.
  const USE_PAGES = {
    welcome: { slug: 'welcome-bonus', name: 'Credit cards with a welcome bonus', blurb: 'Cards that give vouchers, points or cashback when you join or make your first spends.' },
    easy: { slug: 'for-beginners', name: 'Credit cards for beginners', blurb: 'Easier-to-get cards for a first credit card, including cards against a fixed deposit.' },
    dining: { slug: 'dining', name: 'Credit cards for dining and food delivery', blurb: 'Cards with extra rewards or discounts on restaurants and food delivery apps.' },
    bills: { slug: 'groceries-and-bills', name: 'Credit cards for groceries and bills', blurb: 'Cards with extra rewards on groceries, utility bills and recharges.' },
    upi: { slug: 'rupay-upi', name: 'RuPay credit cards for UPI', blurb: 'RuPay credit cards you can link to UPI apps and pay by scanning QR codes.' },
    movies: { slug: 'movies', name: 'Credit cards for movies', blurb: 'Cards with free or discounted movie tickets and entertainment offers.' },
    forex: { slug: 'low-forex-markup', name: 'Credit cards with low forex markup', blurb: 'Cards that charge less on spends in foreign currency, for travel and shopping abroad.' },
    rail: { slug: 'irctc', name: 'Credit cards for IRCTC train tickets', blurb: 'Cards with rewards or lower fees on train tickets booked through IRCTC.' },
    insurance: { slug: 'insurance-payments', name: 'Credit cards for insurance premiums', blurb: 'Cards known to give rewards on insurance premium payments.' },
    education: { slug: 'education-fees', name: 'Credit cards for school and college fees', blurb: 'Cards known to give rewards on education fee payments.' },
    govt: { slug: 'tax-payments', name: 'Credit cards for tax and government payments', blurb: 'Cards known to give rewards on income tax and government payments.' },
  };
  const useUrl = (k) => `/credit-cards/${USE_PAGES[k].slug}/`;
  const useList = (k) => cards.map((c) => ({ c, s: strength(c, k) })).filter((x) => x.s >= 0.5)
    .sort((a, b) => b.s - a.s || (a.c.sourceType === 'official' ? 0 : 1) - (b.c.sourceType === 'official' ? 0 : 1) || feeSum(a.c) - feeSum(b.c) || a.c.name.localeCompare(b.c.name)).map((x) => x.c);
  const liveUses = Object.keys(USE_PAGES).filter((k) => useList(k).length);
  const bfHead = (p) => {
    const [t, cat] = BEST_HEADINGS[p.key] ?? [`Best credit cards with ${p.label.toLowerCase()}`];
    const url = cat && liveCats.includes(cat) ? catUrl(cat) : liveUses.includes(p.key) ? useUrl(p.key) : null;
    return url ? `<a href="${href(url)}">${esc(t)}</a>` : esc(t);
  };
  const bestForBlocks = () => {
    const blocks = PRIORITIES.map((p) => [p, byRating(bestFor(cards, p.key, 3))]);
    const lounge = byRating(loungeBest());
    if (lounge.length) blocks.splice(blocks.findIndex(([p]) => p.key === 'travel') + 1, 0, [LOUNGE, lounge]);
    return blocks.filter(([, l]) => l.length).map(([p, l]) => `<section class="bf" id="best-${p.key}"><h3><span class="bf-i">${picon(p)}</span>${bfHead(p)}</h3><ol>${l.map((c) => `<li><a href="${href(cardUrl(c))}">${esc(c.name)}</a><span class="small">${c.annualFee == null ? '' : c.annualFee ? ` · ${fee(c.annualFee)} a year` : ' · no annual fee'}${c.forexMarkupPct != null && p.key === 'forex' ? ` · ${c.forexMarkupPct}% forex markup` : ''}${(p.key === 'travel' || p.key === 'lounge') && c.lounge ? ` · ${esc(c.lounge)}` : ''}</span></li>`).join('')}</ol></section>`).join('\n');
  };
  const goodFor = (c) => PRIORITIES.filter((p) => strength(c, p.key) >= 0.6);
  // Bank tiles (all banks page and home page).
  const bankGrid = (list = issuers) => `<div class="bgrid">${list.map((i) => `<a class="btile" href="${href(bankUrl(i.slug))}">${avatar(i.short, i.slug)}<span><b>${esc(i.name)}</b><span class="small">${i.list.length} credit card${i.list.length > 1 ? 's' : ''}</span></span></a>`).join('')}</div>`;

  // ---------- calculators ----------
  // Interest the Indian way: once the bill is not paid in full, interest runs on every purchase from its
  // transaction date until it is paid, at the monthly rate x 12 / 365 a day, with GST on the interest.
  const interestWidget = () => `<div class="card" data-ccint>
<div class="row">${field('Statement balance (₹)', 'amount', 50000)}${field('Amount you pay by the due date (₹)', 'lump', 40000)}${field('Monthly interest rate (%)', 'mrate', 3.75, '0.05')}</div>
<div class="row">${field('New spends before the next statement (₹)', 'extraM', 0)}${field('GST on interest (%)', 'gst', 18, '1')}</div>
<details class="small"><summary>Dates used (change if you know yours)</summary><div class="row">${field('Average days from purchase to due date', 'd1', 35, '1')}${field('Days from due date to next statement', 'd2', 10, '1')}${field('Average days new spends are on the card', 'd3', 15, '1')}</div></details>
<div class="out" aria-live="polite"></div></div>`;
  const minWidget = () => `<div class="card" data-ccmin>
<div class="row">${field('Card balance (₹)', 'amount', 50000)}${field('Monthly interest rate (%)', 'mrate', 3.5, '0.05')}${field('GST on interest (%)', 'gst', 18, '1')}</div>
<div class="row">${field('Minimum due (% of balance)', 'minpct', 5, '0.5')}${field('Minimum due at least (₹)', 'fees', 200)}${field('Or I can pay every month (₹)', 'extraM', 5000)}</div>
<div class="out" aria-live="polite"></div></div>`;
  const emiWidget = () => `<div class="card" data-ccemi>
<div class="row">${field('Purchase amount (₹)', 'amount', 60000)}${field('EMI interest rate (% a year)', 'rate', 15, '0.25')}${field('Tenure (months)', 'months', 12, '1')}</div>
<div class="row">${field('Processing fee (₹)', 'fees', 199)}${field('GST (%)', 'gst', 18, '1')}${field('Card monthly interest rate if not converted (%)', 'mrate', 3.5, '0.05')}</div>
<div class="out" aria-live="polite"></div></div>`;
  const rewardsWidget = (c) => `<div class="card" data-ccvalue>
<div class="row">${field('Your monthly card spend (₹)', 'income', 30000)}${field('Value back on spend (%)', 'rpct', c ? basePct(c) ?? 1 : 1, '0.05')}${field('Annual fee (₹)', 'existing', c ? c.annualFee : 500)}</div>
<div class="row">${field('Fee waived if yearly spend is at least (₹, 0 if none)', 'outstanding', c?.waiverSpend ?? 0)}${field('GST on the fee (%)', 'gst', 18, '1')}</div>
<div class="out" aria-live="polite"></div></div>`;

  function calcPage({ tool, title, desc, h1, lead, widget, how, qa }) {
    return layout({
      title, desc, url: tool.url,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: tool.short, url: tool.url }],
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url: cfg.siteUrl + tool.url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
      updated: today,
      body: `<div class="h1row"><span class="ltile big" style="--c:#C4520A;--t:#FFF0E5">${svg(TOOL_ICONS[CARD_TOOLS.indexOf(tool)])}</span><h1>${esc(h1)}</h1></div>
<p class="lead">${lead}</p>
${widget}
${calcNote}
<h2>How it works</h2>
${how}
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
<h2>More credit card calculators</h2>
${toolChips(tool.url)}`,
    });
  }

  // Same maths as the page script, for the worked example on the page.
  const partialInterest = ({ B, P, m, N = 0, d1 = 35, d2 = 10, d3 = 15 }) => { const r = (m * 12) / 100 / 365; return B * r * d1 + Math.max(B - P, 0) * r * d2 + N * r * d3; };
  const pagesList = [];
  const add = (rel, html) => pagesList.push([rel, html]);

  add('credit-card-interest-calculator/index.html', () => {
    const ex = { B: 50000, P: 40000, m: 3.75 };
    const exI = partialInterest(ex), exG = exI * 0.18;
    const rows = [[45000, 'Pay ₹45,000 (₹5,000 left)'], [40000, 'Pay ₹40,000 (₹10,000 left)'], [25000, 'Pay ₹25,000 (₹25,000 left)'], [2500, 'Pay only the minimum due (₹2,500)']];
    const yr = (m) => ((1 + m / 100) ** 12 - 1) * 100;
    return calcPage({
      tool: CARD_TOOLS[0],
      title: 'Credit Card Interest Calculator India: Partial Payment and GST',
      desc: 'Indian credit card interest calculator: see the interest and 18% GST when you pay only part of your bill, why interest runs from the purchase date, and what a monthly rate costs in a year.',
      h1: 'Credit card interest calculator (India)',
      lead: 'Paid only part of your credit card bill? Indian banks charge interest on the whole bill from the day of each purchase, not just on what you leave unpaid. See what it costs you, with GST.',
      widget: interestWidget(),
      how: `<p>Card interest in India works differently from a loan. As long as you pay the full statement balance by the due date, purchases are interest free. If you pay anything less, even ₹1 less, three things happen:</p>
<ol class="steps-list"><li><b>Interest on the whole bill, from the purchase date.</b> Every purchase on the statement is charged interest from the day you made it until the day you pay, including the part you did pay.</li>
<li><b>Interest on what is left, until it is paid.</b> The unpaid balance keeps collecting interest every day.</li>
<li><b>No interest-free period on new spends.</b> New purchases are charged interest from their date too, until you clear the balance in full.</li></ol>
<p>Banks quote a monthly rate and charge it by the day: the monthly rate times 12, divided by 365. GST of 18% is added on the interest. Cash withdrawals are charged interest from the day you take them, whether or not you pay in full.</p>
<h2>Why paying part of the bill costs so much</h2>
<p>A ${inrTxt(ex.B)} bill at ${ex.m}% a month, with ${inrTxt(ex.P)} paid on the due date, leaves ${inrTxt(ex.B - ex.P)} unpaid. The next statement carries about <b>${inrTxt(exI)}</b> of interest plus <b>${inrTxt(exG)}</b> of GST: around ${Math.round(((exI + exG) / (ex.B - ex.P)) * 100)}% of the amount left unpaid, in one month. Most of it is interest on the ${inrTxt(ex.P)} you did pay, for the days before you paid it.</p>
<div class="scroll"><table><thead><tr><th>On a ₹50,000 bill at 3.75% a month</th><th>Interest + GST next month</th></tr></thead><tbody><tr><td>Pay the full ₹50,000</td><td>₹0</td></tr>${rows.map(([P, t]) => { const x = partialInterest({ B: 50000, P, m: 3.75 }); return `<tr><td>${t}</td><td>${inrTxt(x * 1.18)}</td></tr>`; }).join('')}</tbody></table></div>
<p class="small">Assumes purchases were made on average 35 days before the due date, the next statement is 10 days after it, and no new spends. Your card's own dates change the figure a little.</p>
<h2>Monthly rate and what it means in a year</h2>
<div class="scroll"><table><thead><tr><th>Monthly rate</th><th>Yearly rate</th><th>Yearly, with interest on interest</th></tr></thead><tbody>${[2.5, 3, 3.5, 3.75, 3.99].map((m) => `<tr><td>${m}%</td><td>${(m * 12).toFixed(1)}%</td><td>${yr(m).toFixed(1)}%</td></tr>`).join('')}</tbody></table></div>
<p>Your card's rate is on your monthly statement and in its key fact statement. Some banks set the rate for each customer, so two people with the same card can pay different rates.</p>
<h2>How to stop paying card interest</h2>
<ul class="ticks"><li>Pay the full statement balance, not the minimum due, by the due date.</li><li>If you can't, pay as much as you can as early as you can: interest runs by the day, so paying earlier cuts it.</li><li>For a large balance, a card EMI or a personal loan usually costs far less than a monthly card rate. Compare with the <a href="${href(CARD_TOOLS[2].url)}">credit card EMI calculator</a>.</li><li>Avoid cash withdrawals on a credit card: interest starts the same day, and there is a withdrawal fee too.</li></ul>`,
      qa: [
        ['How is credit card interest calculated in India?', 'If you do not pay the full bill by the due date, interest is charged on each purchase from its transaction date until you pay, then on the unpaid balance until it is cleared. The daily rate is the monthly rate times 12, divided by 365, and 18% GST is added on the interest.'],
        ['Is interest charged on the full amount or only the unpaid amount?', 'On the full amount, for the days before you paid it. Paying part of the bill does not protect the part you paid: it is charged interest from the purchase date to the payment date.'],
        ['Is there interest if I pay the full bill?', 'No interest on purchases if you pay the full statement balance by the due date. Cash withdrawals are charged interest from the day you take them even if you pay in full.'],
        ['Does paying the minimum due stop interest?', 'No. Paying the minimum due avoids the late payment fee, but interest is still charged on the whole bill from the purchase dates and on everything left unpaid. See the minimum due calculator for how long a balance takes to clear.'],
        ['Is GST charged on credit card interest?', 'Yes. GST of 18% is charged on interest, fees and other charges on a credit card.'],
        ['Why is the yearly rate higher than 12 times the monthly rate?', 'Unpaid interest is added to what you owe, so the next month you pay interest on it too. Over twelve months, 3.75% a month adds up to about 55% a year.'],
        ['When do I get the interest-free period back?', 'Once you pay the full outstanding balance. Until then, new purchases are charged interest from the date you make them.'],
      ],
    });
  });

  add('credit-card-minimum-due-calculator/index.html', () => calcPage({
    tool: CARD_TOOLS[1],
    title: 'Credit Card Minimum Due Calculator: Time and Interest',
    desc: 'See how many months paying only the minimum due takes to clear a credit card bill and how much interest and GST it costs, against paying a fixed amount each month.',
    h1: 'Credit card minimum due calculator',
    lead: 'Paying only the minimum due keeps your card in good standing, but the rest of the bill keeps collecting interest. See how long it takes and what it costs.',
    widget: minWidget(),
    how: `<p>Each month the calculator adds interest and GST on the balance, then takes off your payment: the minimum due (a share of the balance, with a floor in rupees) or the fixed amount you entered. It assumes no new spending on the card.</p>
<p>Issuers set their own minimum due rule, and it often also includes fees, taxes and any EMIs due. Check your statement for your card's rule.</p>`,
    qa: [
      ['What happens if I pay only the minimum due?', 'You avoid a late payment fee, but interest is charged on the rest of the bill, and many issuers also start charging interest on new purchases from the date you make them until the balance is cleared.'],
      ['How is the minimum amount due calculated?', 'Each issuer sets its own rule, usually a percentage of the balance with a minimum in rupees, plus fees, taxes and EMIs due. It is printed on your statement and in the card\'s terms.'],
      ['Does paying the minimum due hurt my credit score?', 'Paying at least the minimum on time means the account is not reported as past due. Carrying a large balance keeps your credit usage high, which can weigh on your score.'],
    ],
  }));

  add('credit-card-emi-calculator/index.html', () => calcPage({
    tool: CARD_TOOLS[2],
    title: 'Credit Card EMI Calculator with Processing Fee and GST',
    desc: 'Convert a credit card purchase to EMI: monthly EMI, total interest, processing fee and GST, compared with paying the same amount each month as a carried balance.',
    h1: 'Credit card EMI calculator',
    lead: 'Turning a large purchase into EMIs is usually cheaper than carrying it as a balance. See the full cost, with the processing fee and GST.',
    widget: emiWidget(),
    how: `<p>The EMI is worked out on a reducing balance at the yearly rate the issuer quotes for the EMI plan. GST is added on the interest in each EMI and on the processing fee. The comparison pays the same amount every month against the purchase left on the card at its normal monthly rate.</p>
<p>Some plans are sold as "no cost EMI": the interest is given back as a discount, but a processing fee and GST on the interest may still apply.</p>`,
    qa: [
      ['Is converting a credit card purchase to EMI a good idea?', 'If you cannot pay the full bill, an EMI plan usually costs much less than carrying the balance at the card\'s normal monthly rate. Compare the total cost, including the processing fee and GST.'],
      ['Is GST charged on credit card EMIs?', 'Yes, GST is charged on the interest part of each EMI and on the processing fee. Check the rate on your issuer\'s fee page.'],
      ['Does an EMI conversion block my credit limit?', 'Usually the unpaid part of the EMI amount stays blocked from your limit and is released as you pay each EMI. Your issuer\'s terms explain how it works for your card.'],
    ],
  }));

  add('credit-card-rewards-calculator/index.html', () => calcPage({
    tool: CARD_TOOLS[3],
    title: 'Credit Card Rewards Calculator: Is the Annual Fee Worth It?',
    desc: 'Work out what a credit card gives back in a year on your spending, after the annual fee and GST, and the spend at which the fee pays for itself.',
    h1: 'Credit card rewards calculator',
    lead: 'A card with a fee can still be the better deal if you spend enough on it. Enter your spending and the card\'s value back to see the net gain for a year.',
    widget: rewardsWidget(null),
    how: `<p>Value back is what the card returns per ₹100 spent, as cashback or as reward points at the value the issuer gives them. Reward points are often worth different amounts depending on how you redeem them, so use the value for the way you will redeem.</p>
<p>The annual fee is counted with GST, unless your yearly spend reaches the waiver level you enter.</p>`,
    qa: [
      ['How do I compare a free card with a paid card?', 'Work out the yearly value back on your own spending for each card, then subtract its annual fee and GST. The card with the higher net value is the better deal for you.'],
      ['How much are reward points worth?', 'It depends on the card and how you redeem them. The issuer\'s page states the value for each redemption option, such as vouchers, air miles or statement credit.'],
      ['Is the annual fee waived?', 'Many cards waive the next year\'s fee if you spend a set amount in a year. The rule is on the issuer\'s fee page.'],
    ],
  }));

  // ---------- guide ----------
  const guideQa = [
    ['What is the interest-free period on a credit card?', 'It is the time between a purchase and the payment due date during which no interest is charged, provided you pay the full bill by the due date. Its length depends on when in the billing cycle you buy.'],
    ['What happens if I pay my credit card bill late?', 'Under RBI rules, a card account is reported as past due, and penal charges can be levied, only when the payment is more than three days past the due date.'],
    ['Can interest be charged on unpaid fees and taxes?', 'No. RBI rules say unpaid charges, levies and taxes shall not be capitalised for charging or compounding interest.'],
    ['How quickly must a bank close my credit card?', 'RBI rules say a closure request must be honoured within seven working days, provided all dues are cleared.'],
  ];
  add(`${CARD_GUIDE.slice(1)}index.html`, () => layout({
    title: titledGuide('How Credit Card Interest Works in India'),
    desc: 'How credit card interest, the interest-free period, minimum due, late fees and EMI conversion work in India, with the RBI rules every cardholder should know.',
    url: CARD_GUIDE,
    crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'How card interest works', url: CARD_GUIDE }],
    jsonld: [faqLd(guideQa)],
    updated: today,
    toc: true,
    body: `<h1>How credit card interest works in India</h1>
<div class="answer"><p class="k">Quick answer</p><p>Pay the <b>full statement balance</b> by the due date and purchases cost no interest. Leave any part unpaid and interest is charged at your card's monthly rate, with GST on top, and usually on new purchases too until the balance is cleared.</p></div>
<h2>The interest-free period</h2>
<p>Purchases made during a billing cycle appear on the next statement, which has a due date some weeks later. If you pay the whole statement balance by then, no interest is charged on those purchases. Buy early in the cycle and you get the longest wait before payment; buy just before the statement date and you get the shortest.</p>
<h2>When interest starts</h2>
<p>Interest is charged when you carry part of the bill past the due date. Issuers quote it as a monthly rate. Many also charge interest on new purchases from the date you make them for as long as a balance is carried, and on cash withdrawals from the day you take them. The exact rules for your card are in its most important terms and conditions (MITC) on the issuer's site. Try the <a href="${href(CARD_TOOLS[0].url)}">credit card interest calculator</a> to see what a balance costs.</p>
<h2>The minimum amount due</h2>
<p>The minimum due is the smallest payment that keeps your account in good standing. Paying it avoids a late fee, but the rest of the bill keeps collecting interest. The <a href="${href(CARD_TOOLS[1].url)}">minimum due calculator</a> shows how long paying only the minimum takes.</p>
<h2>Converting a bill to EMI</h2>
<p>Most issuers let you turn a large purchase or the whole bill into EMIs at a yearly rate that is usually far lower than the card's normal rate, plus a processing fee and GST. Compare the total in the <a href="${href(CARD_TOOLS[2].url)}">credit card EMI calculator</a>.</p>
<h2>Your rights under RBI rules</h2>
${rights}
<h2>Frequently asked questions</h2>
${faqHtml(guideQa)}
<h2>Credit card calculators</h2>
${toolChips('')}`,
  }));
  function titledGuide(s) { return s.length + cfg.siteName.length + 3 <= 65 ? `${s} | ${cfg.siteName}` : s; }

  // ---------- hub, categories and cards ----------
  const month = latest ? monthOf(latest) : '';
  const hubQa = [
    ['Which credit card is best?', 'The best card depends on where you spend. Work out the yearly value back on your own spending for each card you are considering, then subtract the annual fee and GST. Our rewards calculator does this for you.'],
    ['Are lifetime free credit cards really free?', 'They have no joining or annual fee. Interest, late fees, cash withdrawal fees and foreign currency markup can still apply, so check the card\'s fee page.'],
    ['Do card fees and benefits change?', 'Yes. Banks revise fees, reward rates and offers from time to time, so confirm the current terms with the bank before you apply.'],
    ['How do I see all credit cards of one bank?', 'Pick the bank in the filter above the card list, or open the credit cards by bank page, which has a page for every bank with all of its cards.'],
  ];
  add('credit-cards/index.html', () => layout({
    title: titledGuide(`All Credit Cards in India${month ? ` ${month}` : ''}: Fees, Rewards, Reviews`),
    desc: `Every credit card from ${issuers.length} banks in India, ${cards.length} cards with joining and annual fees, rewards, pros and cons. Filter by bank and fee, compare up to 3, or let the finder pick.`,
    url: CARD_HUB,
    crumbs: [{ name: 'Credit cards', url: CARD_HUB }],
    jsonld: [faqLd(hubQa), ...(cards.length ? [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: byRating(cards).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }] : [])],
    updated: latest ?? today,
    body: `<div class="h1row"><span class="ltile big" style="--c:#C4520A;--t:#FFF0E5">${svg(CARD_ICON)}</span><h1>Compare credit cards in India</h1></div>
<p class="lead">${cards.length} cards from ${issuers.length} banks, each with fees, rewards, pros and cons. Filter by bank or fee, or let the finder rank them for you.</p>
<p class="chips"><a href="${href(CARD_BANKS)}">All banks</a>${issuers.slice(0, 8).map((i) => `<a href="${href(bankUrl(i.slug))}">${esc(i.short)} (${i.list.length})</a>`).join('')}</p>
${liveCats.length ? `<p class="chips">${liveCats.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)} (${inCat(k).length})</a>`).join('')}<a href="${href(CARD_COMPARE)}">Compare side by side</a></p>` : ''}
${liveUses.length ? `<p class="chips">${liveUses.map((k) => `<a href="${href(useUrl(k))}">${esc(USE_PAGES[k].name)} (${useList(k).length})</a>`).join('')}</p>` : ''}
${finderWidget()}
${cards.length
  ? `<h2 id="all-cards">All credit cards</h2>${cardBrowser(cards)}<h2>Best cards for each priority</h2><div class="bf-grid">${bestForBlocks()}</div>`
  : `<div class="answer"><p class="k">Card listings</p><p>Cards will appear here soon. Meanwhile, the calculators below work with the numbers on your own card statement.</p></div>`}
<h2>Credit card calculators</h2>
${toolCards()}
<h2>Know your rights as a cardholder</h2>
${rights}
<h2>Frequently asked questions</h2>
${faqHtml(hubQa)}
${cards.length ? trust(cards) : ''}`,
  }));

  // Lounge category: what each card gives, so the page answers "which card gives how many visits".
  const loungeTable = (list) => {
    return `<h2>Lounge visits on each card</h2>
<p>${list.length} cards include airport lounge visits. Many banks now give the visits only after you spend a set amount, often in the previous quarter, so check the condition before you count on it.</p>
<div class="scroll"><table><thead><tr><th>Card</th><th>Lounge access</th><th>Annual fee</th></tr></thead><tbody>${byFee(list).map((c) => `<tr><td><a href="${href(cardUrl(c))}">${esc(c.name)}</a></td><td>${esc(c.lounge)}</td><td>${c.annualFee == null ? '' : fee(c.annualFee)}</td></tr>`).join('')}</tbody></table></div>`;
  };
  for (const k of liveCats) {
    const list = inCat(k);
    const info = CATEGORY_INFO[k];
    add(`${catUrl(k).slice(1)}index.html`, () => layout({
      title: titledGuide(`${info.name} in India${month ? ` ${month}` : ''}`),
      desc: `${info.blurb} Compare ${list.length} card${list.length > 1 ? 's' : ''} by fees and rewards, with pros and cons for each card.`,
      url: catUrl(k),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: info.short, url: catUrl(k) }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: byRating(list).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: `<h1>${esc(info.name)}</h1>
<p class="lead">${esc(info.blurb)} Sorted by our rating, highest first.</p>
${list.length > 12 ? cardBrowser(list) : cardList(list)}
${k === 'lounge-access' ? loungeTable(list) : ''}
<h2>Work out the value for your spending</h2>
${toolChips('')}
${trust(list)}`,
    }));
  }

  for (const k of liveUses) {
    const list = useList(k);
    const info = USE_PAGES[k];
    const p = PRIORITIES.find((x) => x.key === k);
    add(`${useUrl(k).slice(1)}index.html`, () => layout({
      title: titledGuide(`${info.name} in India${month ? ` ${month}` : ''}`),
      desc: `${info.blurb} ${list.length} card${list.length > 1 ? 's' : ''} ranked by how well they fit, with fees, pros and cons.`,
      url: useUrl(k),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: info.name.replace(/^Credit cards (for|with) /, '').replace(/^./, (x) => x.toUpperCase()), url: useUrl(k) }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: `<h1>${esc(info.name)}</h1>
<p class="lead">${esc(info.blurb)}</p>
${p?.note ? `<p class="note-line">${esc(p.note)}</p>` : ''}
<h2>Top picks</h2>
<ol class="toplist">${list.slice(0, 3).map((c) => `<li><a href="${href(cardUrl(c))}">${esc(c.name)}</a><span class="small">${c.annualFee == null ? '' : c.annualFee ? ` · ${fee(c.annualFee)} a year` : ' · no annual fee'}</span></li>`).join('')}</ol>
<h2>All ${list.length} card${list.length > 1 ? 's' : ''}</h2>
${list.length > 12 ? cardBrowser(list) : cardList(list)}
<p class="note-line">Want a ranking for more than one need? The <a href="${href(CARD_FINDER)}">card finder</a> ranks every card by your own top priorities.</p>
<h2>Work out the value for your spending</h2>
${toolChips('')}
${trust(list)}`,
    }));
  }

  for (const c of cards) {
    const rows = [
      c.joiningFee != null && ['Joining fee', fee(c.joiningFee) + (c.joiningFee ? ' + GST' : '')],
      c.annualFee != null && ['Annual fee', fee(c.annualFee) + (c.annualFee ? ' + GST' : '')],
      c.feeWaiver && ['Annual fee waiver', esc(c.feeWaiver)],
      basePct(c) != null && ['Base reward', `${basePct(c)}% on everyday spends`],
      c.interestMonthlyPct != null && ['Interest on unpaid balance', `${c.interestMonthlyPct}% a month`],
      c.forexMarkupPct != null && ['Foreign currency markup', `${c.forexMarkupPct}%`],
      c.lounge && ['Lounge access', esc(c.lounge)],
    ].filter(Boolean);
    const feeAns = c.annualFee == null ? null
      : `${c.annualFee === 0 ? 'There is no annual fee' : `The annual fee is ${fee(c.annualFee)} plus GST`}${c.joiningFee == null ? '' : c.joiningFee ? `, and the joining fee is ${fee(c.joiningFee)} plus GST` : ', and no joining fee'}.${c.feeWaiver ? ` ${c.feeWaiver}.` : ''}`;
    const pros = prosOf(c);
    const qa = [
      ...(feeAns ? [[`What is the annual fee of the ${c.name}?`, feeAns]] : []),
      ...(pros.length ? [[`What are the benefits of the ${c.name}?`, `${pros.slice(0, 3).join('. ')}.`]] : []),
      ...(c.interestMonthlyPct != null ? [[`What is the interest rate on the ${c.name}?`, `${c.interestMonthlyPct}% a month on unpaid balances, plus GST.`]] : []),
    ];
    const siblings = byRating(cards.filter((x) => x.issuer === c.issuer && x.slug !== c.slug)).slice(0, 6);
    // Only ever the bank's own card page, as an "apply" link.
    const link = c.officialUrl ?? (c.sourceType === 'official' ? c.applyUrl ?? c.sourceUrl : null);
    add(`${cardUrl(c).slice(1)}index.html`, () => layout({
      title: titledGuide(`${c.name} Review: Fees, Rewards, Pros and Cons`),
      desc: `${c.name} by ${c.issuerInfo.name}${c.joiningFee != null ? `: joining fee ${fee(c.joiningFee)}` : ''}${c.annualFee != null ? `, annual fee ${fee(c.annualFee)}` : ''}${c.rewards ? `, ${c.rewards}` : ''}. Review with pros, cons and exclusions.`.slice(0, 300),
      url: cardUrl(c),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: c.issuerInfo.short, url: bankUrl(c.issuer) }, { name: c.name, url: cardUrl(c) }],
      // Our own editorial review of the card (no user ratings, so no AggregateRating).
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'Product', name: c.name, brand: { '@type': 'Brand', name: c.issuerInfo.name }, category: 'Credit card', url: cfg.siteUrl + cardUrl(c),
        review: { '@type': 'Review', author: { '@type': 'Organization', name: cfg.siteName, url: `${cfg.siteUrl}/` }, datePublished: c.retrievedOn, reviewBody: `${pros.slice(0, 3).join('. ')}.`, reviewRating: { '@type': 'Rating', ratingValue: ratingOf(c), bestRating: 5, worstRating: 1 } } }],
      updated: c.retrievedOn,
      body: `<div class="h1row">${avatar(c.issuerInfo.short, c.issuer)}<h1>${esc(c.name)}</h1></div>
<p class="meta-line"><a href="#rating">${stars(ratingOf(c))}</a><span>Updated ${esc(fmtDate(c.retrievedOn))}</span><span><a href="${href(bankUrl(c.issuer))}">All ${esc(c.issuerInfo.short)} cards</a></span></p>
${c.status ? `<p class="warn-box">${esc(c.status)}.</p>` : ''}
<div class="scroll"><table class="kv"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
${goodFor(c).length ? `<p class="goodfor"><span class="small">Good for</span> ${goodFor(c).map((p) => `<span class="pill">${esc(p.label)}</span>`).join(' ')}</p>` : ''}
<p class="ctas">${link ? `<a class="btn-lg primary" rel="nofollow noopener" href="${esc(link)}">Apply on ${esc(c.issuerInfo.short)}'s website</a>` : ''}<a class="btn-lg ${link ? 'ghost' : 'primary'}" href="${href(CARD_COMPARE)}#c=${c.slug}">Compare with other cards</a></p>
${reviewHtml(c)}
${c.annualFee != null ? `<h2>Is it worth it for you?</h2>
<p>Enter your monthly spending to see the yearly value of this card after its fee.</p>
${rewardsWidget(c)}` : ''}
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
${siblings.length ? `<h2>More ${esc(c.issuerInfo.short)} credit cards</h2><p class="chips">${siblings.map((x) => `<a href="${href(cardUrl(x))}">${esc(x.name)}</a>`).join('')}<a href="${href(bankUrl(c.issuer))}">All ${cards.filter((x) => x.issuer === c.issuer).length} ${esc(c.issuerInfo.short)} cards</a></p>` : ''}
<p class="note-line">Weighing it up against other cards? The <a href="${href(CARD_FINDER)}">card finder</a> ranks every card we list by your own top priorities.</p>
${c.categories.length ? `<h2>Similar cards</h2><p class="chips">${c.categories.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)}</a>`).join('')}</p>` : ''}
${trust([c])}`,
    }));
  }

  // ---------- bank pages ----------
  for (const i of issuers) {
    const list = byRating(i.list);
    const free = list.filter((c) => c.joiningFee === 0 && c.annualFee === 0);
    const bankQa = [
      [`How many credit cards does ${i.name} offer?`, `We list ${list.length} ${i.name} credit card${list.length > 1 ? 's' : ''}. Banks add and withdraw cards often, so check ${i.name}'s website for the current range.`],
      ...(free.length ? [[`Which ${i.name} credit cards are lifetime free?`, `${free.slice(0, 6).map((c) => c.name).join(', ')}${free.length > 6 ? ` and ${free.length - 6} more` : ''} have no joining or annual fee.`]] : []),
      [`Which ${i.name} credit card is best?`, `It depends on where you spend. Use the card finder to rank ${i.name} cards and others by your top priorities, or compare up to three side by side.`],
    ];
    add(`${bankUrl(i.slug).slice(1)}index.html`, () => layout({
      title: titledGuide(`${i.name} Credit Cards${month ? ` ${month}` : ''}: All ${list.length} Compared`),
      desc: `All ${list.length} ${i.name} credit cards with joining fee, annual fee, rewards, pros and cons${free.length ? `, including ${free.length} lifetime free` : ''}. Compare up to 3 side by side.`,
      url: bankUrl(i.slug),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'Banks', url: CARD_BANKS }, { name: i.short, url: bankUrl(i.slug) }],
      jsonld: [faqLd(bankQa), { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((c, n) => ({ '@type': 'ListItem', position: n + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: `<div class="h1row">${avatar(i.short, i.slug)}<h1>${esc(i.name)} credit cards</h1></div>
<p class="lead">All ${list.length} ${esc(i.name)} credit cards we list, sorted by our rating, highest first${free.length ? `. ${free.length} of them are lifetime free` : ''}. Open any card for its review, pros and cons.</p>
${list.length > 12 ? cardBrowser(list, { bank: false }) : cardList(list)}
<p class="ctas"><a class="btn-lg primary" href="${href(CARD_COMPARE)}#c=${list.slice(0, 3).map((c) => c.slug).join(',')}">Compare ${esc(i.short)} cards</a><a class="btn-lg ghost" href="${href(CARD_BANKS)}">Cards from other banks</a></p>
${feeLink(i.slug)}
<h2>Frequently asked questions</h2>
${faqHtml(bankQa)}
${trust(list)}`,
    }));
  }
  if (issuers.length) {
    add(`${CARD_BANKS.slice(1)}index.html`, () => layout({
      title: titledGuide(`Credit Cards by Bank in India: ${issuers.length} Banks, ${cards.length} Cards`),
      desc: `Pick a bank to see all its credit cards: ${issuers.slice(0, 6).map((i) => i.short).join(', ')} and more. Fees, rewards, pros and cons for ${cards.length} cards.`,
      url: CARD_BANKS,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'Banks', url: CARD_BANKS }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: issuers.map((i, n) => ({ '@type': 'ListItem', position: n + 1, name: `${i.name} credit cards`, url: cfg.siteUrl + bankUrl(i.slug) })) }],
      updated: latest,
      body: `<h1>Credit cards by bank</h1>
<p class="lead">Choose a bank to see every credit card it offers, with fees, rewards, pros and cons.</p>
${bankGrid()}
<p class="note-line">Want cards from any bank that fit you? Try the <a href="${href(CARD_FINDER)}">card finder</a>.</p>`,
    }));
  }

  // ---------- finder page ----------
  if (cards.length) {
    const finderQa = [
      ['How does the card finder rank cards?', 'Your first priority counts five times, the second four times, down to one for the fifth. Each card gets a match score from its fees, cashback, rewards, lounges, forex markup and other benefits. The five best matches are then shown highest rated first.'],
      ['Is the top match the best card for me?', 'It is the closest match to what you picked. Before you apply, check the fees and terms on the issuer\'s site and work out the value on your own spending with the rewards calculator.'],
      ['Do you get paid for showing these cards?', 'No issuer pays for its position in the finder. Cards are ranked only by how they match your priorities.'],
    ];
    add(`${CARD_FINDER.slice(1)}index.html`, () => layout({
      title: titledGuide('Credit Card Finder: Match Cards to Your Top 5 Priorities'),
      desc: `Pick what matters most, like no annual fee, cashback, UPI, insurance or lounges, and see which of ${cards.length} credit cards in India match best.`,
      url: CARD_FINDER,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'Card finder', url: CARD_FINDER }],
      jsonld: [faqLd(finderQa), { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Credit card finder', url: cfg.siteUrl + CARD_FINDER, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
      updated: latest,
      body: `<h1>Find the credit card that fits you</h1>
<p class="lead">Choose up to five things you want from a card, in order. Cards that do best on your top priorities rise to the top.</p>
${finderWidget()}
<h2>Best cards for each priority</h2>
<p class="sub">From all ${cards.length} cards we list, each list shown highest rated first.</p>
<div class="bf-grid">${bestForBlocks()}</div>
<h2>Frequently asked questions</h2>
${faqHtml(finderQa)}
${trust(cards)}`,
    }));

    // ---------- compare page ----------
    // The table is drawn by the page script from /cards-data.json for the (up to 3) cards picked.
    // Without the script, it shows a default pair so the page still makes sense.
    const cmpRows = [
      ['Our rating', (c) => stars(ratingOf(c))],
      ['Bank', (c) => esc(c.issuerInfo.name)],
      ['Joining fee', (c) => fee(c.joiningFee)],
      ['Annual fee', (c) => fee(c.annualFee)],
      ['Fee waiver', (c) => (c.feeWaiver ? esc(c.feeWaiver) : c.annualFee === 0 ? 'Not needed' : '—')],
      ['Rewards', (c) => ((c.rewardBullets ?? [c.rewards]).filter(Boolean).slice(0, 4).map(esc).join('<br>') || '—')],
      ['Base reward', (c) => (basePct(c) != null ? `${basePct(c)}%` : '—')],
      ['Forex markup', (c) => (c.forexMarkupPct != null ? `${c.forexMarkupPct}%` : '—')],
      ['Lounge access', (c) => esc(c.lounge ?? '—')],
      ['Interest on unpaid balance', (c) => (c.interestMonthlyPct != null ? `${c.interestMonthlyPct}% a month` : '—')],
      ['Good for', (c) => goodFor(c).map((p) => `<span class="pill">${esc(p.short)}</span>`).join(' ') || '—'],
    ];
    const cmpQa = [
      ['How many cards can I compare?', 'Up to three at once, so the table stays easy to read on a phone. Change any of the three to compare others.'],
      ['How do I compare two credit cards?', 'Line up the joining and annual fees, the spend needed to waive the fee, what each card gives back where you spend most, and the forex markup if you travel. Then work out the yearly value on your own spending.'],
      ['Which matters more, the annual fee or the rewards?', 'Both. A card with a fee can be the better deal if its rewards on your spending are worth more than the fee plus GST, or if you will spend enough to get the fee waived.'],
    ];
    const defaults = byFee(cards.filter((c) => c.sourceType === 'official')).slice(0, 2); // well-known lifetime-free pair
    const slot = (i) => `<div class="cmp-slot"><span class="small">Card ${i + 1}${i === 2 ? ' (optional)' : ''}</span>
<select data-bank-of="${i}" aria-label="Bank for card ${i + 1}"><option value="">Any bank</option>${issuers.map((x) => `<option value="${x.slug}">${esc(x.name)} (${x.list.length})</option>`).join('')}</select>
<select data-slot="${i}" aria-label="Card ${i + 1}"><option value="">${i === 2 ? 'Add a third card' : 'Choose a card'}</option>${issuers.map((x) => `<optgroup label="${esc(x.name)}" data-bank="${x.slug}">${byRating(x.list).map((c) => `<option value="${c.slug}">${esc(c.name)}</option>`).join('')}</optgroup>`).join('')}</select></div>`;
    add(`${CARD_COMPARE.slice(1)}index.html`, () => layout({
      title: titledGuide('Compare Credit Cards Side by Side: Up to 3 Cards'),
      desc: `Put up to 3 of ${cards.length} credit cards side by side: joining and annual fees, fee waivers, rewards, forex markup, lounges and more.`,
      url: CARD_COMPARE,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'Compare', url: CARD_COMPARE }],
      jsonld: [faqLd(cmpQa)],
      updated: latest,
      body: `<h1>Compare credit cards side by side</h1>
<p class="lead">Pick up to three cards. Choose a bank first to shorten the list.</p>
<div class="cmp-pick" data-cmp-pick data-src="${href(CARDS_DATA)}">${[0, 1, 2].map(slot).join('')}</div>
<div class="scroll cmp-wrap"><table class="cmp few" data-cmp><thead><tr><th scope="col">Card</th>${defaults.map((c) => `<th scope="col">${avatar(c.issuerInfo.short, c.issuer)}<a href="${href(cardUrl(c))}">${esc(c.name)}</a></th>`).join('')}</tr></thead>
<tbody>${cmpRows.map(([k, f]) => `<tr><th scope="row">${k}</th>${defaults.map((c) => `<td>${f(c)}</td>`).join('')}</tr>`).join('\n')}</tbody></table></div>
<p class="note-line">Not sure where to start? Use the <a href="${href(CARD_FINDER)}">card finder</a> to rank cards by your own priorities.</p>
<h2>Frequently asked questions</h2>
${faqHtml(cmpQa)}`,
    }));
  }

  // Home page block: card categories (or the hub while no card is verified yet) and the calculators.
  const homeTiles = () =>
    liveCats.length
      ? `<div class="grid">${liveCats.map((k) => `<a class="rcard" href="${href(catUrl(k))}"><span class="k"><span class="ltile sm" style="--c:#C4520A;--t:#FFF0E5">${svg(CARD_ICON)}</span>${esc(CATEGORY_INFO[k].short)}</span><span class="v">${inCat(k).length}</span><span class="s">${esc(CATEGORY_INFO[k].blurb)}</span><span class="go">Compare ${esc(CATEGORY_INFO[k].name.toLowerCase())}</span></a>`).join('\n')}</div>`
      : '';

  return {
    navMenu, footerLinks, toolCards, homeTiles, finderWidget, bestForBlocks, rights, interestWidget, minWidget, cards, liveCats, cardList, bankGrid, issuers,
    writeAll: () => {
      for (const [rel, render] of pagesList) write(rel, render());
      if (cards.length) write(CARDS_DATA.slice(1), JSON.stringify({ priorities: PRIORITIES.map(({ key, short, label }) => ({ key, short, label })), cards: cardsForClient(byRating(cards), cardUrl, href) }));
    },
  };
}

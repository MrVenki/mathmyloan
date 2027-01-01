// Credit card section: hub, category pages, card pages, card calculators and a guide.
// Card facts come only from data/cards.json (see publishableCard in src/data.js). Sources are kept in
// the data for maintenance but, at the owner's request, are not shown on the site. Unknown fees are
// left out rather than shown as unknown.
import { CARD_CATEGORIES, readJson, checkPageAnswer } from './data.js';
import { SOURCE_NAMES } from './guides.js';
import { PRIORITIES, PRIORITY_GROUPS, strength, bestFor, cardsForClient, feeSum, ratingOf, ratingParts, openCards, feeFrom, goodTransfer } from './finder.js';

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
  const { layout, esc, href, field, faqLd, faqHtml, fmtDate, monthOf, write, avatar, cfg, cards, today, feeLink = () => '', guidesUrl = null } = h;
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
  // Value back in % for one reward bullet, worked out in scripts/cards/build_cards.py.
  const rateOf = (c, text) => (c.rewardRates ?? []).find((r) => r.text === text) ?? null;
  const pointWorth = (c) => `₹${Number.isInteger(c.pointValue) ? c.pointValue : c.pointValue.toFixed(2)} a ${/miles?/i.test((c.rewardRates ?? []).find((r) => r.fromPoints)?.text ?? '') ? 'mile' : 'point'}${c.pointValueNote ? ` ${c.pointValueNote}` : ''}`;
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
    `<details class="nav-more"><summary>${svg(CARD_ICON).replace('<svg ', '<svg class="li" style="--c:#C4520A;--cd:#E8650A" ')}Credit cards</summary><div class="nav-menu"><a href="${href(CARD_FINDER)}">${mi('finder')}Card finder: match my top 5</a><a href="${href(CARD_COMPARE)}">${mi('compare')}Compare cards side by side</a><a href="${href(CARD_HUB)}">${mi('all')}All credit cards</a><a href="${href(CARD_BANKS)}">${mi('banks')}Credit cards by bank</a>${liveCats.map((k) => `<a href="${href(catUrl(k))}">${mi(k)}${esc(CATEGORY_INFO[k].name)}</a>`).join('')}${['students', 'easy', 'upi'].filter((k) => liveUses.includes(k)).map((k) => `<a href="${href(useUrl(k))}">${mi(k === 'upi' ? 'finder' : 'lifetime-free')}${esc(USE_PAGES[k].name)}</a>`).join('')}<a href="${href(CARD_GUIDE)}">${mi('guide')}How card interest works</a>${guidesUrl ? `<a href="${href(guidesUrl)}">${mi('guide')}Credit card guides</a>` : ''}</div></details><details class="nav-more"><summary>Card calculators</summary><div class="nav-menu">${CARD_TOOLS.map((t, i) => `<a href="${href(t.url)}">${toolIcon(i)}${esc(t.name)}</a>`).join('')}</div></details>`;
  const footerLinks = () => [[CARD_FINDER, 'Credit card finder'], [CARD_COMPARE, 'Compare cards side by side'], [CARD_HUB, 'All credit cards'], [CARD_BANKS, 'Credit cards by bank'], ...liveCats.map((k) => [catUrl(k), CATEGORY_INFO[k].name]), ...['students', 'easy', 'upi'].filter((k) => liveUses.includes(k)).map((k) => [useUrl(k), USE_PAGES[k].name]), ...CARD_TOOLS.map((t) => [t.url, t.name]), [CARD_GUIDE, 'How card interest works']];

  // The yearly spend that waives the fee; null when the card is free or a figure is unknown.
  const waiverText = (c) => (!c.annualFee || c.waiverSpend == null ? null
    : /\b(more than|over|above)\b/i.test(c.feeWaiver ?? '') ? `Annual fee waived if you spend more than ${inrTxt(c.waiverSpend)} in a year` : `Annual fee waived if you spend ${inrTxt(c.waiverSpend)} or more in a year`);
  const WAIVER_STEPS = [[50000, '₹50,000'], [100000, '₹1 lakh'], [200000, '₹2 lakh'], [300000, '₹3 lakh']];

  // One card in a list.
  const cardRow = (c) => `<a class="ccard" href="${href(cardUrl(c))}" data-bank="${c.issuer}" data-fee="${c.joiningFee === 0 && c.annualFee === 0 ? 0 : c.annualFee ?? -1}"${waiverText(c) ? ` data-waive="${c.waiverSpend}"` : ''} data-cats="${c.categories.join(' ')}" data-name="${esc(`${c.name} ${c.issuerInfo.short}`.toLowerCase())}">
<span class="cc-top">${avatar(c.issuerInfo.short, c.issuer)}<span><b>${esc(c.name)}</b><span class="small">${esc(c.issuerInfo.name)}</span></span></span>
${stars(ratingOf(c))}
<span class="cc-fees">${c.joiningFee != null ? `<span><i>Joining fee</i><b>${fee(c.joiningFee)}</b></span>` : ''}${c.annualFee != null ? `<span><i>Annual fee</i><b>${fee(c.annualFee)}${feeFrom(c)}</b></span>` : ''}${c.forexMarkupPct != null ? `<span><i>Forex</i><b>${c.forexMarkupPct}%</b></span>` : ''}</span>
${waiverText(c) ? `<span class="cc-waive">${waiverText(c)}</span>
` : ''}${c.rewards ? `<span class="cc-perk">${esc(c.rewards)}</span>` : ''}
${c.status ? `<span class="cc-warn">${esc(c.status)}</span>` : ''}</a>`;
  const cardList = (list) => `<div class="cgrid">${byRating(list).map(cardRow).join('\n')}</div>`;
  // A filterable list: search box, bank, fee and type filters (the script shows 24 at a time).
  const cardBrowser = (list, { bank = true } = {}) => {
    const banks = [...new Set(list.map((c) => c.issuer))].map((k) => list.find((c) => c.issuer === k).issuerInfo).sort((a, b) => a.name.localeCompare(b.name));
    const cats = CARD_CATEGORIES.filter((k) => list.some((c) => c.categories.includes(k)));
    const steps = WAIVER_STEPS.filter(([n]) => list.some((c) => waiverText(c) && c.waiverSpend <= n));
    return `<div class="cbrowse" data-cbrowse>
<div class="cb-bar" hidden><label class="cb-q"><span class="sr">Search cards</span><input type="search" placeholder="Search ${list.length} cards by name or bank" data-cb-q autocomplete="off"></label>
${bank && banks.length > 1 ? `<label><span class="sr">Bank</span><select data-cb-bank><option value="">All banks</option>${banks.map((i) => `<option value="${i.slug}">${esc(i.name)}</option>`).join('')}</select></label>` : ''}
${cats.length > 1 ? `<label><span class="sr">Card type</span><select data-cb-cat><option value="">Any type</option>${cats.map((k) => `<option value="${k}">${esc(CATEGORY_INFO[k].short)}</option>`).join('')}</select></label>` : ''}
<label class="cb-fee"><span class="sr">Annual fee</span><select data-cb-fee><option value="">Any annual fee</option><option value="0">Lifetime free</option><option value="1000">Up to ₹1,000</option><option value="5000">Up to ₹5,000</option>${steps.length ? `<optgroup label="Fee waived if you spend">${steps.map(([n, t]) => `<option value="w${n}">Waived at ${t} or less</option>`).join('')}</optgroup>` : ''}</select></label>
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
    const waiver = waiverText(c);
    if (waiver) p.push(waiver);
    if (c.lounge) p.push(`${/railway/i.test(c.lounge) && !/airport/i.test(c.lounge) ? 'Railway' : 'Airport'} lounge access: ${c.lounge}`);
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
    if (goodTransfer(c)) { const n = c.transfer.partners.length; p.push(`Points transfer to ${n} airline ${n > 1 ? 'and hotel programmes' : 'or hotel programme'}`); }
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
    if (c.transfer?.only) k.push(`Points have one use: ${c.transfer.only}`);
    if (c.annualFee >= 5000) k.push(`High annual fee of ${inrTxt(c.annualFee)} plus GST${feeFrom(c)}, worth it only if you use the benefits`);
    else if (c.annualFee > 0 && c.waiverSpend == null) k.push(`Annual fee of ${inrTxt(c.annualFee)} plus GST${feeFrom(c) || ' every year'}`);
    if (c.forexMarkupPct != null && c.forexMarkupPct >= 3) k.push(`Foreign currency markup of ${c.forexMarkupPct}% makes it costly abroad`);
    if (c.note && !c.status) k.push(`Eligibility: ${c.note}`);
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
    const elig = [...(c.eligibility ?? ['Age 18 or older', 'Indian resident with a regular income from salary or business']), ...((c.features?.easy ?? 0) >= 0.9 ? [] : ['A good credit history; a score of 750 or more improves your chances'])];
    const tr = c.transfer;
    const transferHtml = tr?.partners
      ? `<p>${esc(c.name)} earns ${esc(tr.programme)}, which you can move to ${tr.partners.length === 1 ? 'this airline or hotel programme' : 'these airline and hotel programmes'}:</p><p class="chips static">${tr.partners.map((x) => `<span>${esc(x)}</span>`).join('')}</p>${tr.note ? `<p class="small">${esc(tr.note)} Transfer rates differ by partner and are shown in the bank's rewards portal.</p>` : `<p class="small">Transfer rates differ by partner and are shown in the bank's rewards portal.</p>`}`
      : tr?.direct
        ? `<p>This is a co-branded card: what you earn goes straight into your <b>${esc(tr.direct)}</b> account, so there is nothing to transfer. Use it for flights, stays or upgrades with that programme.</p>`
        : tr?.only
          ? `<p>Points can be redeemed only as ${esc(tr.only)}. This card has no airline or hotel points transfer.</p>`
        : (c.features?.cashback ?? 0) >= 0.8 && !/point|miles|neucoin/i.test((c.rewardBullets ?? []).join(' ') + (c.rewards ?? ''))
          ? `<p>This card pays cashback rather than points, so there are no points to transfer. Cashback is credited to your card statement.</p>`
          : c.catalogue === false ? '<p>This card has no airline or hotel points transfer.</p>'
          : `<p>Points are redeemed through ${esc(c.issuerInfo.name)}'s rewards catalogue for vouchers, products, travel bookings or statement credit. This card has no airline or hotel points transfer.</p>`;
    return `<h2 id="rating">Our rating</h2>
<div class="rate-box">${stars(r, true)}<ul class="rate-parts"><li><span>Value back</span><i style="--w:${pct(rp.value)}"></i></li><li><span>Fees</span><i style="--w:${pct(rp.cost)}"></i></li><li><span>Travel</span><i style="--w:${pct(rp.travel)}"></i></li><li><span>Other benefits</span><i style="--w:${pct(rp.perks)}"></i></li></ul></div>
<details class="small rate-how"><summary>How we rate cards</summary><p>Every card is scored the same way: value back on spending in rupees (45%), what it costs each year after any fee waiver (20%), travel benefits such as lounges, forex markup and points transfer at a fair rate (20%), and other benefits such as welcome gifts, insurance and add-ons (15%). Points are counted at what they are worth when redeemed, so 10X points at ₹0.25 a point count as 1.25% back, not 10%. The total is turned into a rating out of 5. No bank pays for a rating.</p></details>
<h2 id="review">Review: pros and cons</h2>
<div class="pc">${pros.length ? `<div class="pc-col pc-pro"><h3>Pros</h3><ul>${pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}<div class="pc-col pc-con"><h3>Cons</h3><ul>${(cons.length ? cons : ['Rewards are usually limited on rent, fuel, wallet loads and similar spends']).map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
${bullets.length ? `<h2 id="rewards">Rewards and benefits</h2><ul class="ticks">${bullets.map((x) => { const r = rateOf(c, x); return `<li>${r ? `<b class="ret">${esc(r.label)} back</b> ` : ''}${esc(x)}</li>`; }).join('')}</ul>${c.pointValue != null ? `<p class="small">% back is worked out at ${esc(pointWorth(c))}. Caps and excluded spends can lower it.</p>` : (c.rewardRates ?? []).length ? '<p class="small">% back is before caps and excluded spends.</p>' : ''}` : ''}
<h2>${excl.length ? 'Spends that earn no rewards' : 'Spends that often earn no rewards'}</h2>
${excl.length
  ? `<ul class="crosses">${excl.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">The card's reward terms have the full list.</p>`
  : `<ul class="crosses">${COMMON_EXCL.filter((x) => !(/insurance/i.test(x) && (c.features?.insurance ?? 0) >= 0.5) && !(/school/i.test(x) && (c.features?.education ?? 0) >= 0.5) && !(/fuel/i.test(x) && (c.features?.fuel ?? 0) >= 0.7)).map((x) => `<li>${esc(x)}</li>`).join('')}</ul><p class="small">These are commonly left out of rewards on Indian credit cards. The card's reward terms have the full list.</p>`}
<h2 id="transfer">Points transfer</h2>
${transferHtml}${c.status ? '' : `
<h2 id="eligibility">Eligibility</h2>
<ul class="ticks">${elig.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h3>Documents you need</h3>
<ul><li>Identity proof: PAN card, plus Aadhaar, passport, voter ID or driving licence</li><li>Address proof: Aadhaar, passport, driving licence or a recent utility bill</li><li>Income proof: latest salary slips or ITR, and recent bank statements</li><li>A recent passport-size photo</li></ul>
<p class="small">The bank decides approval and your credit limit from your income, existing loans and credit history.</p>`}`;
  };

  // Facts from the RBI's 2025 card issuance and conduct directions, paras 19, 23(2) and 23(5), checked 25 Dec 2026:
  // commercial banks (rbi.org.in notification 13155), small finance banks (13123) and NBFCs (master direction 12956).
  // They replaced the 2022 Master Direction. Sources are not linked on the site (team/rules.md).
  const rights = `<div class="steps">
<div class="step"><em>1</em><b>Close any time</b><span>The issuer must close your card within seven working days of your request, once dues are paid. See <a href="${href('/credit-cards/guides/how-to-close-a-credit-card/')}">how to close a credit card</a>.</span></div>
<div class="step"><em>2</em><b>Late fee only after 3 days</b><span>Your bank can charge a late fee, or report your payment as late, only when a payment is more than three days late. The days are then counted from the due date.</span></div>
<div class="step"><em>3</em><b>No interest on unpaid fees</b><span>Unpaid charges, levies and taxes cannot be added to the balance to charge interest on them.</span></div>
</div><p class="small">From the RBI's current credit card rules.</p>`;

  const calcNote = '<p class="note-line">Use the monthly interest rate and minimum due rule printed on your card statement or the issuer\'s fee page. The defaults are examples only.</p>';

  // ---------- card finder ----------
  const picon = (p) => `<svg viewBox="0 0 24 24" aria-hidden="true">${p.icon}</svg>`;
  // Two columns on wide screens: priorities on the left, the five matches on the right, so the whole
  // finder fits one laptop screen. `head` replaces the default heading (the home page puts its h1 there).
  const finderWidget = ({ heading = 'h2', head = null, cls = '' } = {}) => cards.length ? `<div class="finder${cls ? ` ${cls}` : ''}" data-finder data-src="${href(CARDS_DATA)}" data-compare="${href(CARD_COMPARE)}">
<div class="fd-pick">
${head ?? `<div class="fd-head"><span class="fd-k">Card finder</span><${heading} class="fd-h">What matters most to you?</${heading}><p class="fd-sub">Tap up to <b>5 priorities</b>, most important first. From ${openCards(cards).length} cards, some by invitation only, we find the 5 that match best and show them highest rated first.</p></div>`}
${PRIORITY_GROUPS.map((g) => `<div class="fd-group"><p class="fd-gl">${esc(g.label)}</p><div class="fd-chips" role="group" aria-label="${esc(g.label)}">${PRIORITIES.filter((p) => p.group === g.key).map((p) => `<button type="button" class="fd-chip" data-p="${p.key}" data-s="${esc(p.short ?? p.label)}" aria-pressed="false"${p.note ? ` data-note="${esc(p.note)}"` : ''}><span class="fd-n" aria-hidden="true"></span>${picon(p)}<span class="fd-l">${esc(p.label)}</span></button>`).join('')}</div></div>`).join('')}
<div class="fd-bar"><p class="fd-order" aria-live="polite">Pick your first priority.</p><button type="button" class="fd-reset" data-reset hidden>Start again</button><button type="button" class="fd-jump" data-jump hidden>See matches ↓</button></div>
<p class="fd-note" hidden></p>
</div>
<div class="fd-out">
<div class="fd-ohr"><p class="fd-oh">Highest rated cards</p><a class="fd-cta" href="${href(CARD_COMPARE)}" data-cmp hidden>Compare top 3 →</a></div>
<ol class="fd-results" aria-live="polite"></ol>
<noscript><p class="small">The finder needs JavaScript. Every card is listed on the <a href="${href(CARD_HUB)}">credit cards page</a> and by <a href="${href(CARD_BANKS)}">bank</a>.</p></noscript>
</div>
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
    students: { slug: 'for-students', name: 'Credit cards for students', blurb: 'Cards a student can get from age 18 without income proof, issued against a fixed deposit.', filter: (c) => (c.features?.easy ?? 0) >= 0.9 && !(c.eligibility ?? []).some((x) => /age 21|₹|salaried|self-employed|income|for street|government|defence/i.test(x)) },
    easy: { slug: 'for-beginners', name: 'Credit cards for beginners', blurb: 'Easier-to-get cards for a first credit card, including cards against a fixed deposit.' , filter: (c) => (c.features?.easy ?? 0) >= 0.5 && !(c.eligibility ?? []).some((x) => /for street|government|defence/i.test(x)) },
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
  // Every card that fits the use, highest rated first (the standing sort rule for card lists).
  const useList = (k) => byRating(cards.filter(USE_PAGES[k].filter ?? ((c) => strength(c, k) >= 0.5)));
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
    return blocks.filter(([, l]) => l.length).map(([p, l]) => `<section class="bf" id="best-${p.key}"><h3><span class="bf-i">${picon(p)}</span>${bfHead(p)}</h3><ol>${l.map((c) => `<li><a href="${href(cardUrl(c))}">${esc(c.name)}</a><span class="small">${[c.annualFee == null ? '' : c.annualFee ? `${fee(c.annualFee)} a year${feeFrom(c)}` : 'No annual fee', c.forexMarkupPct != null && p.key === 'forex' ? `${c.forexMarkupPct}% forex markup` : '', (p.key === 'travel' || p.key === 'lounge') && c.lounge ? esc(c.lounge) : ''].filter(Boolean).join(' · ')}</span></li>`).join('')}</ol></section>`).join('\n');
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
  // Cards with no known value back start empty: the page says so instead of guessing a figure.
  const ASK_VALUE = 'Enter a value back to see the yearly value.';
  const NO_VALUE = "We don't have one value-back figure for everyday spends on this card. Enter your own estimate to see the yearly value. The bank's app or reward terms show what its rewards are worth: ₹1 back on ₹100 is 1%.";
  const noValue = (c) => !!c && basePct(c) == null;
  const rewardsWidget = (c) => `<div class="card" data-ccvalue data-ask="${esc(noValue(c) ? NO_VALUE : ASK_VALUE)}">
<div class="row">${field('Your monthly card spend (₹)', 'income', 30000)}${field('Value back on spend (%)', 'rpct', c ? basePct(c) ?? '' : 1, '0.05')}${field('Annual fee (₹)', 'existing', c ? c.annualFee : 500)}</div>
<div class="row">${field('Fee waived if yearly spend is at least (₹, 0 if none)', 'outstanding', c?.waiverSpend ?? 0)}${field('GST on the fee (%)', 'gst', 18, '1')}</div>
<div class="out" aria-live="polite">${noValue(c) ? esc(NO_VALUE) : ''}</div></div>`;

  function calcPage({ tool, title, desc, h1, lead, widget, how, qa, note = calcNote }) {
    return layout({
      title, desc, url: tool.url,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: tool.short, url: tool.url }],
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url: cfg.siteUrl + tool.url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
      updated: today,
      body: `<div class="h1row"><span class="ltile big" style="--c:#C4520A;--t:#FFF0E5">${svg(TOOL_ICONS[CARD_TOOLS.indexOf(tool)])}</span><h1>${esc(h1)}</h1></div>
<p class="lead">${lead}</p>
${widget}
${note}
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
    note: '<p class="note-line">The figures filled in are examples. Use your own card\'s numbers.</p>',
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
    ['What happens if I pay my credit card bill late?', 'Under RBI rules, your bank can charge a late fee, or report your payment as late, only when a payment is more than three days late. The late fee is then worked out from the due date, and only on the amount still unpaid.'],
    ['Can interest be charged on unpaid fees and taxes?', 'No. Under RBI rules, a bank can\'t charge interest on unpaid fees and taxes.'],
    ['How quickly must a bank close my credit card?', 'Within seven working days, once all your dues are paid. If the bank is late and you owe nothing on the card, it must pay you ₹500 for each calendar day of delay.'],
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
<p>Purchases made during a <a href="${href('/credit-cards/guides/credit-card-billing-cycle-due-date/')}">billing cycle</a> appear on the next statement, which has a due date some weeks later. If you pay the whole statement balance by then, no interest is charged on those purchases. Buy early in the cycle and you get the longest wait before payment; buy just before the statement date and you get the shortest.</p>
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
  // Longest review title that fits a search result. Measured escaped, as the page source and QA count it.
  function reviewTitle(c) {
    const options = ['Review: Fees, Rewards, Pros and Cons', 'Review: Fees & Rewards', 'Review'].map((x) => `${c.name} ${x}`);
    return titledGuide(options.find((t) => esc(t).length <= 70) ?? options.at(-1));
  }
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
<p class="lead">${cards.length} cards from ${issuers.length} banks, each with fees, rewards, pros and cons. Filter by bank or fee, or let the finder pick for you.</p>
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
<div class="scroll"><table><thead><tr><th>Card</th><th>Lounge access</th><th>Annual fee</th></tr></thead><tbody>${byRating(list).map((c) => `<tr><td><a href="${href(cardUrl(c))}">${esc(c.name)}</a></td><td>${esc(c.lounge)}</td><td>${c.annualFee == null ? '' : fee(c.annualFee) + feeFrom(c)}</td></tr>`).join('')}</tbody></table></div>`;
  };
  // ---------- deep "best ... credit cards" pages ----------
  // Search-style guide pages: quick comparison, top picks with reasons, best by type, how to choose and FAQs.
  // Every list is highest rated first. Wording is general; card facts come only from the card data.
  const yearFee = (c) => (c.annualFee == null ? '' : c.annualFee === 0 ? (c.joiningFee === 0 ? 'Lifetime free' : 'No annual fee') : `${fee(c.annualFee)} + GST${feeFrom(c)}${c.waiverSpend != null ? `<span class="small">, waived on ${inrTxt(c.waiverSpend)} spend</span>` : ''}`);
  const bullet = (c, re) => (c.rewardBullets ?? c.highlights ?? []).find((b) => (typeof re === 'function' ? re(b) : re.test(b)));
  const GENERIC = /^(lifetime free|no joining|no annual|secured|issued against|rupay card)/i;
  const mainBenefit = (c) => (c.rewardBullets ?? []).find((b) => !GENERIC.test(b)) ?? (c.rewards && !GENERIC.test(c.rewards) ? c.rewards : null) ?? (c.highlights ?? []).find((b) => !GENERIC.test(b)) ?? '';
  const FUEL_RE = /fuel|hpcl|bpcl|indianoil|jio-bp|petrol|litres/i;
  const FUEL_BRANDS = [['HPCL', /hpcl/i], ['BPCL', /bpcl/i], ['IndianOil', /indianoil|iocl/i], ['Jio-bp', /jio-bp/i]];
  const isIntl = (c) => /international|priority pass|worldwide|abroad/i.test(c.lounge ?? '');
  // Best by type: the highest rated card that passes the test and is not already named in an earlier row.
  let usedPicks = new Set();
  const firstBy = (list, test, reuse = false) => { const c = byRating(list).find((x) => test(x) && (reuse || !usedPicks.has(x.slug))); if (c) usedPicks.add(c.slug); return c; };
  const whoCan = (c) => (c.eligibility ?? []).filter((x) => !/fixed deposit/i.test(x)).join(', ') || 'Anyone 18 or older with a fixed deposit';
  const simpleLtf = () => byRating(cards.filter((c) => c.joiningFee === 0 && c.annualFee === 0 && /1% back on all spends/i.test((c.rewardBullets ?? []).join(' '))));
  const linkCard = (c) => `<a href="${href(cardUrl(c))}">${esc(c.name)}</a>`;
  // Sourced answers for some of these pages (data/page-answers.json); the sources stay in the data file.
  const answers = readJson('data/page-answers.json');
  const DEEP = {
    fuel: {
      title: 'Best Fuel Credit Cards in India',
      h1: 'Best fuel credit cards in India',
      col: ['Fuel benefit', (c) => bullet(c, FUEL_RE) ?? c.rewards ?? ''],
      intro: (l) => `${l.length} cards give extra value on fuel. Cards co-branded with an oil company (HPCL, BPCL, IndianOil or Jio-bp) return the most, but only at that company's pumps. Other cards mostly waive the 1% fuel surcharge. Below, every card is ranked by our rating, highest first.`,
      types: (l) => [
        ['Best fuel card overall', firstBy(l, () => true)],
        ...FUEL_BRANDS.map(([b, re]) => [`Best for ${b} pumps`, firstBy(l, (c) => re.test(c.name), true)]),
        ['Best lifetime free card with fuel benefits', firstBy(l, (c) => c.joiningFee === 0 && c.annualFee === 0)],
      ],
      picked: ['We include cards whose main benefits include extra rewards or cashback on fuel, free fuel, or a fuel surcharge waiver.', 'Each card is rated on the same four parts as every card on the site: value back, yearly cost, travel benefits and other benefits.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'],
      choose: `<ol class="steps-list">
<li><b>Match the card to your pump.</b> A co-branded card pays its high rate only at its partner's pumps. If you fill up at HPCL, an HPCL card beats a higher-rated BPCL card for you.</li>
<li><b>Check the monthly cap.</b> Most fuel cards cap the fuel reward each month. At ₹5,000 of fuel a month, 5% back is ₹250 a month, or ₹3,000 a year, if the cap allows it.</li>
<li><b>Set the savings against the fee.</b> A ₹500 annual fee is easily covered by ₹3,000 a year of fuel savings, and many fuel cards waive the fee once you spend a set amount in a year.</li>
<li><b>Know how the surcharge waiver works.</b> Pumps add a surcharge of about 1% on card payments. Cards refund it only on transactions within a set range and up to a monthly limit, and GST on the surcharge is usually not refunded.</li>
<li><b>Look at the rest of your spending.</b> Many fuel cards also reward groceries, bills or dining. A card that pays well on both can be worth more than a fuel-only card.</li></ol>`,
      example: () => `<h2>What a fuel card can save you</h2><div class="scroll"><table><thead><tr><th>Monthly fuel spend</th><th>At 2.5% back</th><th>At 4% back</th><th>At 5% back</th></tr></thead><tbody>${[3000, 5000, 8000].map((m) => `<tr><td>${inrTxt(m)}</td>${[2.5, 4, 5].map((p) => `<td>${inrTxt(m * 12 * p / 100)} a year</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="small">Before monthly caps and the annual fee. Rewards are usually given as points or cashback at the stated value.</p>`,
      qa: (l) => {
        const top = byRating(l)[0], ltf = byRating(l).filter((c) => c.joiningFee === 0 && c.annualFee === 0);
        return [
          ['Which is the best fuel credit card in India?', `By our rating, the ${top.name} is the best fuel credit card right now. The right card for you depends on which oil company's pumps you use, because co-branded cards pay their best rate only at their partner's pumps.`],
          ['What is a fuel surcharge waiver?', 'Petrol pumps add a surcharge of about 1% when you pay by card. A surcharge waiver refunds it, usually only on transactions within a set range and up to a monthly limit. GST on the surcharge is usually not refunded.'],
          ['Can I use a fuel credit card at any petrol pump?', 'Yes, you can pay at any pump that takes cards. The high fuel reward applies only at the partner company\'s pumps. At other pumps you usually get the surcharge waiver at most.'],
          ['Is a fuel credit card worth it?', 'Usually yes if you spend ₹3,000 or more a month on fuel at one company\'s pumps. At 5% back that is ₹1,800 or more a year, above the typical ₹500 annual fee, and many cards waive the fee on a yearly spend target.'],
          ...(ltf.length ? [['Is there a lifetime free fuel credit card?', `Yes. ${ltf.slice(0, 3).map((c) => c.name).join(', ')} ${ltf.length > 1 ? 'have' : 'has'} no joining or annual fee and include fuel benefits. Co-branded fuel cards with higher fuel rewards usually charge a small annual fee.`]] : []),
          ['Do fuel rewards have a monthly limit?', 'Almost always. Each card caps the fuel points or cashback it gives in a month or a statement cycle. Check the cap on the card\'s review before you choose.'],
        ];
      },
      related: ['cashback', 'groceries-and-bills', 'lifetime-free'],
    },
    'lounge-access': {
      title: 'Best Credit Cards with Lounge Access in India',
      h1: 'Best credit cards with lounge access in India',
      col: ['Lounge access', (c) => c.lounge ?? ''],
      intro: (l) => { const ltf = l.filter((c) => c.joiningFee === 0 && c.annualFee === 0).length, intl = l.filter(isIntl).length; return `${l.length} cards include airport lounge visits${ltf ? `, ${ltf} of them lifetime free` : ''}${intl ? `, and ${intl} cover lounges abroad as well as in India` : ''}. Many banks now give the visits only after you spend a set amount, so check the condition next to each card. Every list is ranked by our rating, highest first.`; },
      types: (l) => [
        ['Best for lounge access overall', firstBy(l, () => true)],
        ['Best lifetime free card with lounge access', firstBy(l, (c) => c.joiningFee === 0 && c.annualFee === 0)],
        ['Best for international lounges', firstBy(l, isIntl)],
        ['Best for unlimited lounge visits', firstBy(l, (c) => /unlimited/i.test(c.lounge))],
        ['Best low-fee card with lounge access', firstBy(l, (c) => c.annualFee != null && c.annualFee > 0 && c.annualFee <= 1000)],
      ],
      lists: (l) => [
        ['Lifetime free credit cards with lounge access', l.filter((c) => c.joiningFee === 0 && c.annualFee === 0)],
        ['Credit cards with international lounge access', l.filter(isIntl)],
        ['Credit cards with unlimited lounge access', l.filter((c) => /unlimited/i.test(c.lounge))],
      ],
      picked: ['We include every card whose benefits include airport lounge visits in India or abroad.', 'Each card is rated on value back, yearly cost, travel benefits and other benefits. Lounge visits, low forex markup and points transfer at a fair rate all count towards travel.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'],
      choose: `<ol class="steps-list">
<li><b>Count the visits you will really use.</b> Two or three trips a year are covered by most cards with 4 to 8 domestic visits. Frequent flyers should look at cards with unlimited visits.</li>
<li><b>Read the spend condition.</b> Many cards now unlock lounge visits only after a set spend, often in the previous quarter. If you will not reach it, the visits are worth nothing to you.</li>
<li><b>Domestic or international.</b> If you fly abroad, pick a card that covers lounges outside India, often through a membership such as Priority Pass.</li>
<li><b>Guests and add-on cards.</b> Some cards let a guest in or give add-on cardholders their own visits. Others do not, and you pay the lounge's charge for a guest.</li>
<li><b>Set the fee against what you get.</b> Lounges charge a walk-in fee to people without access, so a few free visits a year can cover a mid-range annual fee if you would otherwise pay to get in.</li></ol>`,
      qa: (l) => {
        const top = byRating(l)[0], ltf = byRating(l).filter((c) => c.joiningFee === 0 && c.annualFee === 0), intl = byRating(l).filter(isIntl);
        return [
          ['Which credit card gives the best airport lounge access?', `By our rating, the ${top.name} is the best card with lounge access right now (${top.lounge}). For frequent flyers, cards with unlimited visits are worth a look even with a higher fee.`],
          ...(ltf.length ? [['Which lifetime free credit card has lounge access?', `${ltf.slice(0, 3).map((c) => c.name).join(', ')} ${ltf.length > 1 ? 'are' : 'is'} lifetime free and include airport lounge visits. In all, ${ltf.length} lifetime free cards in our list do.`]] : []),
          ...(intl.length ? [['Which credit cards give international lounge access?', `${intl.length} cards in our list cover lounges abroad. The highest rated are ${intl.slice(0, 3).map((c) => c.name).join(', ')}.`]] : []),
          ['Do I need to spend to get lounge access?', 'On many cards, yes. Banks increasingly give lounge visits only after a set spend, often in the previous quarter. Each card in the table shows its condition.'],
          ['Can I take a guest into the lounge with my credit card?', 'Only if the card includes guest visits. Otherwise the lounge charges the guest. Check the lounge details of the card before you travel.'],
          ['What is Priority Pass?', 'Priority Pass is a lounge membership programme that gives entry to airport lounges around the world. Some premium Indian credit cards include it.'],
        ];
      },
      related: ['travel', 'premium', 'low-forex-markup'],
    },
    'lifetime-free': {
      title: 'Best Lifetime Free Credit Cards in India',
      h1: 'Best lifetime free credit cards in India',
      col: ['Main benefit', mainBenefit],
      intro: (l) => { const lg = l.filter((c) => c.categories.includes('lounge-access')).length, upi = l.filter((c) => (c.features?.upi ?? 0) >= 0.8).length; return `${l.length} cards have no joining fee and no annual fee${upi ? `. ${upi} of them are RuPay cards that work with UPI` : ''}${lg ? `, and ${lg} include airport lounge visits` : ''}. Every list is ranked by our rating, highest first.`; },
      types: (l) => [
        ['Best lifetime free card overall', firstBy(l, () => true)],
        ['Best lifetime free card for cashback', firstBy(l, (c) => (c.features?.cashback ?? 0) >= 0.8)],
        ['Best lifetime free card for online shopping', firstBy(l, (c) => (c.features?.online ?? 0) >= 0.9)],
        ['Best lifetime free card for UPI', firstBy(l, (c) => (c.features?.upi ?? 0) >= 0.9)],
        ['Best lifetime free card with lounge access', firstBy(l, (c) => c.categories.includes('lounge-access'))],
        ['Best lifetime free card for a first card', firstBy(l, (c) => (c.features?.easy ?? 0) >= 0.9)],
      ],
      lists: (l) => [
        ['Lifetime free RuPay cards for UPI', l.filter((c) => (c.features?.upi ?? 0) >= 0.8)],
        ['Lifetime free cards with lounge access', l.filter((c) => c.categories.includes('lounge-access'))],
        ['Lifetime free cards against a fixed deposit', l.filter((c) => (c.features?.easy ?? 0) >= 0.9)],
      ],
      picked: ['We include every card with no joining fee and no annual fee as standard, not just as a limited-time offer.', 'Each card is rated on value back, yearly cost, travel benefits and other benefits. All of these cards score full marks on cost, so value back and benefits decide the order.', 'Lists are sorted by that rating, highest first.'],
      choose: `<ol class="steps-list">
<li><b>Lifetime free, not first-year free.</b> A first-year-free card starts charging from the second year. A lifetime free card has no joining or annual fee as long as you hold it.</li>
<li><b>Pick by where you spend.</b> With no fee to recover, the card that pays most on your biggest spends wins: online shopping, <a href="${href(useUrl('upi'))}">UPI</a>, dining or bills.</li>
<li><b>Other charges still apply.</b> Interest on unpaid balances, late payment fees, cash withdrawal fees and forex markup apply on free cards too. Pay the full bill on time.</li>
<li><b>Check the reward value.</b> Points can be worth as little as ₹0.20 each. Cards that state their value back in rupees or percent are easier to compare.</li>
<li><b>No credit history?</b> Cards issued against a fixed deposit are often lifetime free and are the easiest way to build a credit score.</li></ol>`,
      qa: (l) => {
        const top = byRating(l)[0], upi = byRating(l).filter((c) => (c.features?.upi ?? 0) >= 0.9), fd = byRating(l).filter((c) => (c.features?.easy ?? 0) >= 0.9);
        return [
          ['Which is the best lifetime free credit card in India?', `By our rating, the ${top.name} is the best lifetime free credit card right now. ${byRating(l).slice(1, 3).map((c) => `The ${c.name}`).join(' and ')} come next.`],
          ['Are lifetime free credit cards really free?', 'They have no joining fee and no annual fee. Interest on unpaid balances, late payment fees, cash withdrawal fees and forex markup still apply, so they cost nothing only if you pay the full bill on time.'],
          ['What is the difference between lifetime free and first year free?', 'A lifetime free card never charges a joining or annual fee. A first year free card waives the fee only in the first year and charges it every year after that, unless you meet a spend target.'],
          ...(upi.length ? [['Which lifetime free credit card is best for UPI?', `${upi.slice(0, 3).map((c) => c.name).join(', ')} ${upi.length > 1 ? 'are' : 'is'} lifetime free RuPay cards you can link to UPI apps.`]] : []),
          ...(fd.length ? [['Can I get a lifetime free credit card with no credit history?', `Yes. Cards issued against a fixed deposit, such as the ${fd.slice(0, 2).map((c) => c.name).join(' and the ')}, are lifetime free and need no credit history.`]] : []),
          ['Can a bank start charging a fee on a lifetime free card?', 'A bank can change its charges, but it must tell you in advance. If a fee is added, you can close the card at no cost once your dues are paid.'],
        ];
      },
      related: ['for-beginners', 'rupay-upi', 'cashback'],
    },
    students: {
      title: 'Best Credit Cards for Students in India',
      h1: 'Best credit cards for students in India',
      col: ['Who can apply', whoCan],
      intro: (l) => `Most banks issue credit cards only to people with a salary or business income. A student's best route is a card issued against a fixed deposit: no income proof and no credit history needed, and ${l.filter((c) => c.joiningFee === 0 && c.annualFee === 0).length} of these ${l.length} cards are lifetime free. Every list is ranked by our rating, highest first.`,
      types: (l) => [
        ['Best credit card for students overall', firstBy(l, () => true)],
        ['Best for UPI payments', firstBy(l, (c) => (c.features?.upi ?? 0) >= 0.8)],
        ['Best for cashback', firstBy(l, (c) => (c.features?.cashback ?? 0) >= 0.8)],
        ['Best for online shopping', firstBy(l, (c) => (c.features?.online ?? 0) >= 0.8)],
        ['Best for spends abroad', firstBy(l, (c) => c.forexMarkupPct === 0 || /zero markup/i.test((c.rewardBullets ?? []).join(' ')))],
      ],
      lists: (l) => [['Lifetime free cards students can get', l.filter((c) => c.joiningFee === 0 && c.annualFee === 0)]],
      picked: ['We include cards issued against a fixed deposit that are open to applicants from 18 years of age, with no income or credit history needed.', 'Each card is rated on value back, yearly cost, travel benefits and other benefits, the same way as every card on the site.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'],
      choose: `<ol class="steps-list">
<li><b>Start with a fixed deposit card.</b> Open a fixed deposit with the bank, from your savings or with a parent's help, and the bank issues a card against it. Your limit is usually a large share of the deposit, and the deposit keeps earning interest.</li>
<li><b>Or ask for an add-on card.</b> A parent with a credit card can get you an add-on card on their account. It is quick, but it builds their credit history, not yours.</li>
<li><b>Pick a lifetime free card.</b> As a student you will not spend enough to justify an annual fee. Most fixed deposit cards are lifetime free.</li>
<li><b>Use it to build your credit score.</b> Spend a little each month, keep it well under your limit, and pay the full bill by the due date. After 6 to 12 months of this, you have a credit history that helps with your first regular card and later loans.</li>
<li><b>Avoid the costly habits.</b> Never pay only the minimum due, and avoid cash withdrawals: both are charged interest at the card's monthly rate.</li></ol>`,
      qa: (l) => {
        const top = byRating(l)[0];
        return [
          ['Which is the best credit card for students in India?', `By our rating, the ${top.name} is the best credit card for students right now. It is issued against a fixed deposit, so a student without income can get it.`],
          ['Can a student get a credit card without income?', 'Yes, against a fixed deposit. The bank holds the deposit as security, so it needs no income proof and no credit history. You must be at least 18.'],
          ['What is the minimum age for a credit card in India?', 'You need to be 18 for your own card. Some banks set 21 as the minimum for cards that are not secured by a deposit.'],
          ['Does a student credit card build a credit score?', 'Yes. A card in your own name, including one against a fixed deposit, is reported to credit bureaus. Paying the full bill on time every month builds a good score.'],
          ['Is an add-on card better for a student?', 'An add-on card is easy to get, but the account is your parent\'s, so it does not build your own credit history. A fixed deposit card in your own name does.'],
          ['How much fixed deposit do I need for a credit card?', 'It depends on the bank. Some start from very small deposits. Your credit limit is usually a large share of the deposit amount.'],
        ];
      },
      related: ['for-beginners', 'lifetime-free', 'rupay-upi'],
    },
    easy: {
      title: 'Best Credit Cards for Beginners in India',
      h1: 'Best credit cards for beginners in India',
      col: ['Main benefit', mainBenefit],
      intro: (l) => `If this is your first credit card, the easiest one to get is a card issued against a fixed deposit: no credit history needed, and approval is quick. ${l.length} such cards are ranked below by our rating, highest first, along with simple lifetime free cards to move up to once you have a credit score.`,
      types: (l) => [
        ['Best first credit card overall', firstBy(l, () => true)],
        ['Best lifetime free first card', firstBy(l, (c) => c.joiningFee === 0 && c.annualFee === 0)],
        ['Best first card for UPI', firstBy(l, (c) => (c.features?.upi ?? 0) >= 0.8)],
        ['Best first card for cashback', firstBy(l, (c) => (c.features?.cashback ?? 0) >= 0.8)],
      ],
      lists: () => [['Simple lifetime free cards for your next step', simpleLtf()]],
      picked: ['We include cards made for people with no credit history, mostly cards issued against a fixed deposit.', 'Each card is rated on value back, yearly cost, travel benefits and other benefits, the same way as every card on the site.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'],
      choose: `<ol class="steps-list">
<li><b>No credit history? Start secured.</b> A fixed deposit card is approved on the deposit, not on your credit score, so it is the surest way in.</li>
<li><b>Keep it free.</b> A first card should not charge an annual fee. Pick a lifetime free card and spend on it only what you would spend anyway.</li>
<li><b>Simple rewards beat complex ones.</b> A flat 1% back on everything is easier to use than points with caps and partner rules.</li>
<li><b>Pay in full, every month.</b> Interest on credit cards is charged by the month and adds up quickly. Paying the full bill keeps the card free and builds your score.</li>
<li><b>Move up after a year.</b> With 6 to 12 months of on-time payments, you can apply for an unsecured card with better rewards.</li></ol>`,
      qa: (l) => {
        const top = byRating(l)[0];
        return [
          ['Which is the best credit card for beginners in India?', `By our rating, the ${top.name} is the best first credit card right now. It needs no credit history.`],
          ['Which credit card is easiest to get approved for?', 'A card issued against a fixed deposit. The deposit secures the card, so banks approve it without a credit score or income proof.'],
          ['Can I get a credit card with no credit score?', 'Yes. Cards against a fixed deposit are made for this. Some banks also issue unsecured cards to new-to-credit customers with a steady salary.'],
          ['How long does it take to build a credit score with my first card?', 'A score usually appears after about 6 months of card use. Paying every bill in full and on time, and using a small share of your limit, builds it fastest.'],
          ['Should a beginner take a card with an annual fee?', 'Usually not. A first card is for building credit history, and many good first cards are lifetime free.'],
        ];
      },
      related: ['for-students', 'lifetime-free', 'cashback'],
    },
    upi: {
      title: 'Best RuPay Credit Cards for UPI: Charges and Limits',
      desc: 'Paying a shop QR with a RuPay credit card? See who pays the UPI charges, what ₹2,000 means, which payments fail, and the best cards for UPI.',
      h1: 'Best RuPay credit cards for UPI in India',
      col: ['What it pays', (c) => bullet(c, /^(?=.*\d)(?=.*(upi|qr))/i) ?? bullet(c, /^(?!.*works (on|with) upi).*(upi|qr)/i) ?? (/\d/.test(mainBenefit(c) ?? '') ? `Main reward: ${mainBenefit(c)}` : null) ?? bullet(c, /upi|qr/i) ?? mainBenefit(c)],
      intro: (l) => `Only RuPay credit cards work on UPI. We rate ${l.length} of them, and ${l.filter((c) => c.joiningFee === 0 && c.annualFee === 0).length} are lifetime free.`,
      types: (l) => [
        ['Best RuPay card for UPI overall', firstBy(l, () => true)],
        ['Best lifetime free card for UPI', firstBy(l, (c) => c.joiningFee === 0 && c.annualFee === 0)],
        ['Best for flat cashback on UPI', firstBy(l, (c) => /1% back on all spends|cashback/i.test((c.rewardBullets ?? []).join(' ')) && c.annualFee === 0)],
        ['Best UPI card with lounge access', firstBy(l, (c) => c.categories.includes('lounge-access'))],
        ['Best UPI card with no credit history needed', firstBy(l, (c) => (c.features?.easy ?? 0) >= 0.9)],
      ],
      lists: (l) => [
        ['Lifetime free RuPay credit cards for UPI', l.filter((c) => c.joiningFee === 0 && c.annualFee === 0)],
        ['UPI credit cards used through an app', l.filter((c) => /\bapp\b/i.test((c.rewardBullets ?? []).join(' ')))],
      ],
      picked: ['We include RuPay credit cards that can be linked to UPI apps.', 'Each card is rated on value back, yearly cost, travel benefits and other benefits, the same way as every card on the site.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'],
      choose: `<ol class="steps-list">
<li><b>It must be RuPay.</b> Visa and Mastercard credit cards cannot be linked to UPI. If you want a second card just for UPI, start with a <a href="${href(catUrl('lifetime-free'))}">lifetime free card</a>.</li>
<li><b>Check the UPI reward.</b> A card can pay less on UPI than on other spends. Where we have it, the table shows the UPI reward, and otherwise the card's main reward. Work out what it is worth to you with the <a href="${href('/credit-card-rewards-calculator/')}">rewards calculator</a>.</li>
<li><b>Know the app.</b> Some cards work in any UPI app, others are built into one app. If you already use one UPI app every day, a card made for it can pay more.</li>
<li><b>Buying fuel?</b> A fuel surcharge can apply when you pay on UPI too. Compare the <a href="${href(catUrl('fuel'))}">best credit cards for fuel</a> before you pick one.</li>
<li><b>It is still a credit card bill.</b> Your UPI payments go on your monthly card statement. Pay it in full by the due date to avoid interest, or see <a href="${href('/credit-card-interest-calculator/')}">what it would cost</a>.</li></ol>
<p>Not sure which one suits you? The <a href="${href(CARD_FINDER)}">card finder</a> matches cards to what matters most to you.</p>`,
      qa: (l) => {
        const top = byRating(l)[0], ltf = byRating(l).filter((c) => c.joiningFee === 0 && c.annualFee === 0);
        return [
          ['Which is the best credit card for UPI payments?', `By our rating, the ${top.name} is the best RuPay credit card for UPI right now.${ltf[0] === top ? ' It is also lifetime free.' : ltf.length ? ` The best lifetime free one is the ${ltf[0].name}.` : ''}`],
          // The same text as the answer box, so the two can't disagree.
          ...(answers.upi ? [['Is there a charge for RuPay credit card UPI payments above ₹2,000?', answers.upi.short.text]] : []),
          ['Can a shop add a fee when I pay by credit card on UPI?', 'Fuel pumps and a few other merchants can add a surcharge. It is set by the merchant, and it is not a UPI fee. If the amount is more than your bill, ask why before you enter your PIN, or pay from your bank account.'],
          ['Why did my RuPay credit card UPI payment fail at a small shop?', 'The shop may be using a personal-type QR. UPI treats it like paying a person, so a credit card does not work. The bill may also be above your UPI limit, or the shop may not have turned on credit cards for bigger bills. Pay from your bank account instead.'],
          ['Can I pay a friend from my credit card on UPI?', 'No. A credit card on UPI can only pay businesses. Send money to a friend from your bank account.'],
          ['What is the UPI limit on a RuPay credit card?', 'It is the lowest of your card limit, the UPI limit your bank sets, and any limit you set yourself. Some banks allow only ₹5,000 in the first 24 hours after you link the card or first pay with it.'],
          ['Can I link any credit card to UPI?', 'No. Only RuPay credit cards can be linked to UPI apps. Visa and Mastercard credit cards cannot.'],
          ['Do I get rewards on UPI credit card payments?', 'It depends on the card. Many RuPay cards give rewards on UPI spends, some at a lower rate or within a monthly cap. Where we have it, the table shows the card\'s UPI reward, and otherwise its main reward.'],
          ...(ltf.length ? [['Which lifetime free credit cards work with UPI?', `${ltf.slice(0, 4).map((c) => c.name).join(', ')} and ${Math.max(ltf.length - 4, 0)} more are lifetime free RuPay cards for UPI.`]] : []),
        ];
      },
      related: ['lifetime-free', 'cashback', 'for-students'],
    },
  };
  // ---------- the other "best ..." pages, on the same deep template ----------
  const isLtf = (c) => c.joiningFee === 0 && c.annualFee === 0;
  const lowFee = (c) => c.annualFee != null && c.annualFee > 0 && c.annualFee <= 1000;
  const colBy = (re, fallback) => (c) => bullet(c, (b) => re.test(b) && /%|\d+x\b|\d+ points/i.test(b) && !/welcome/i.test(b)) ?? (re.test(c.rewards ?? '') ? c.rewards : null) ?? bullet(c, re) ?? (typeof fallback === 'function' ? fallback(c) : fallback) ?? mainBenefit(c);
  const STD_PICKED = (what) => [`We include ${what}.`, 'Each card is rated on value back, yearly cost, travel benefits and other benefits, the same way as every card on the site.', 'Lists are sorted by that rating, highest first. Ties go to the card with the lower yearly fee.'];
  const ol = (items) => `<ol class="steps-list">${items.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ol>`;
  const names = (l, n = 3) => byRating(l).slice(0, n).map((c) => c.name).join(', ');
  // Shared parts: best overall, lifetime free, low fee and lounge rows, and a lifetime free list.
  const mkDeep = ({ title, h1, colName, re, col, fallback, noun, what, intro, extraTypes = () => [], choose, qa, related }) => {
    const colOf = col ?? colBy(re, fallback);
    return {
      title, h1, col: [colName, colOf],
      intro: (l) => `${intro(l)} ${l.filter(isLtf).length ? `${l.filter(isLtf).length} of them ${l.filter(isLtf).length > 1 ? 'are' : 'is'} lifetime free. ` : ''}Every list is ranked by our rating, highest first.`,
      types: (l) => [
        [`Best ${noun} overall`, firstBy(l, () => true)],
        ...extraTypes(l),
        [`Best lifetime free ${noun}`, firstBy(l, isLtf)],
        [`Best low-fee ${noun}`, firstBy(l, lowFee)],
        [`Best ${noun} with lounge access`, firstBy(l, (c) => c.categories.includes('lounge-access'))],
      ],
      lists: (l) => [[`Lifetime free ${noun}s`, l.filter(isLtf)]],
      picked: STD_PICKED(what),
      choose: ol(choose),
      qa: (l) => [[`Which is the best ${noun} in India?`, `By our rating, the ${byRating(l)[0].name} is the best ${noun} right now, followed by ${byRating(l).slice(1, 3).map((c) => `the ${c.name}`).join(' and ')}. The best one for you depends on where you spend most.`],
        ...(l.filter(isLtf).length ? [[`Is there a lifetime free ${noun}?`, `Yes. ${names(l.filter(isLtf))} ${l.filter(isLtf).length > 1 ? 'are' : 'is'} lifetime free. In all, ${l.filter(isLtf).length} of the ${l.length} cards in this list have no joining or annual fee.`]] : []),
        ...qa],
      related,
    };
  };
  Object.assign(DEEP, {
    cashback: mkDeep({ title: 'Best Cashback Credit Cards in India', h1: 'Best cashback credit cards in India', colName: 'Cashback', re: /cashback|% back|back on/i, noun: 'cashback credit card', what: 'cards that pay back a share of your spending as cashback',
      intro: (l) => `${l.length} cards pay cashback, which is credited straight to your card statement: no points to track or redeem.`,
      extraTypes: (l) => [['Best cashback card for online shopping', firstBy(l, (c) => (c.features?.online ?? 0) >= 0.8)], ['Best cashback card for bills', firstBy(l, (c) => (c.features?.bills ?? 0) >= 0.8)]],
      choose: [['Look at where the high rate applies.', 'A 5% card usually pays 5% only on certain merchants or categories, and 1% or less elsewhere.'], ['Check the monthly cap.', 'Most cards cap cashback each month or statement cycle. Past the cap you earn the lower rate or nothing.'], ['Know the exclusions.', 'Fuel, rent, wallet loads, EMIs and government payments usually earn no cashback.'], ['Set it against the fee.', 'A ₹500 fee is covered by ₹10,000 a month of spends at 5%, within the cap. If you spend less, a lifetime free card may give more.']],
      qa: [['How is cashback paid on a credit card?', 'As a credit on your card statement, usually in the next statement cycle. You do not need to redeem it.'], ['Is credit card cashback taxable?', 'Cashback on your own spending is generally treated as a discount on what you bought, not as income. Ask a tax adviser about your own case.'], ['Do cashback cards have a limit?', 'Almost always. Each card caps the cashback it pays in a month or a statement cycle, often by category.']],
      related: ['shopping', 'lifetime-free', 'groceries-and-bills'] }),
    rewards: mkDeep({ title: 'Best Reward Points Credit Cards in India', h1: 'Best reward points credit cards in India', colName: 'Rewards', re: /point|miles|neucoin|\d+x\b/i, noun: 'rewards credit card', what: 'cards that earn reward points, miles or coins on spending',
      intro: (l) => `${l.length} cards earn reward points, miles or coins that you redeem for vouchers, flights, products or statement credit.`,
      extraTypes: (l) => [['Best rewards card with points transfer', firstBy(l, goodTransfer)]],
      choose: [['Work out what a point is worth.', 'A point can be worth anything from about ₹0.20 to ₹1 or more, depending on the card and how you redeem it. Compare the value back in rupees, not the number of points.'], ['Check how you can redeem.', 'Air miles and hotel points usually give the most value. Statement credit and catalogue products usually give less.'], ['Watch for caps, expiry and fees.', 'Some cards cap points by category, let points expire, or charge a fee to redeem.'], ['Match the bonus categories to your spending.', 'Accelerated points on dining, travel or online shopping only help if that is where you spend.']],
      qa: [['What is the value of one credit card reward point?', 'It differs by card and by how you redeem: from about ₹0.20 to ₹1 or more a point. Each card review on this site shows the value back where it is known.'], ['Do credit card reward points expire?', 'On many cards they do, often after two or three years. Some cards have points that never expire.'], ['Are cashback cards better than reward cards?', 'Cashback is simpler and needs no redemption. Reward points can be worth more if you redeem them for flights or hotels.']],
      related: ['cashback', 'travel', 'premium'] }),
    travel: mkDeep({ title: 'Best Travel Credit Cards in India', h1: 'Best travel credit cards in India', fallback: (c) => (c.lounge ? `Lounge access: ${c.lounge}` : null), colName: 'Travel benefit', re: /miles|flight|hotel|travel|airline|lounge|abroad|forex|markup/i, noun: 'travel credit card', what: 'cards with air miles, hotel points, lounge access or low forex markup',
      intro: (l) => `${l.length} cards give travel benefits: air miles, hotel points, lounge visits or lower charges abroad.`,
      extraTypes: (l) => [['Best travel card with points transfer', firstBy(l, goodTransfer)], ['Best travel card for spends abroad', firstBy(l, (c) => c.forexMarkupPct != null && c.forexMarkupPct <= 2)]],
      choose: [['Airline or bank points.', 'A co-branded airline or hotel card earns that programme\'s points directly. A bank\'s own points can move to several airlines and hotels, which is more flexible.'], ['Count the lounge visits you will use.', 'Check the number of visits and any spend condition before you count on them.'], ['Check the forex markup.', 'Most cards add a markup, often around 3.5%, plus GST, on spends in foreign currency. Cards with 2% or less save a lot abroad.'], ['Set the fee against what you get.', 'A higher-fee travel card pays off only if you fly often enough to use its miles, lounges and vouchers.']],
      qa: [['Which credit card is best for international travel?', 'A card with a low or zero forex markup and lounge access abroad. The forex column on each card shows its markup.'], ['What is forex markup on a credit card?', 'A charge, a percentage of the amount, on spends in a foreign currency. GST of 18% is charged on the markup too.'], ['Can I transfer credit card points to airlines?', 'On some cards, yes. Their reviews list the airline and hotel partners you can move points to.']],
      related: ['lounge-access', 'low-forex-markup', 'premium'] }),
    shopping: mkDeep({ title: 'Best Credit Cards for Online Shopping in India', h1: 'Best credit cards for online shopping in India', colName: 'Shopping benefit', re: /amazon|flipkart|myntra|ajio|nykaa|online|shopping|tata neu/i, noun: 'shopping credit card', what: 'cards with extra rewards on online shopping or partner brands',
      intro: (l) => `${l.length} cards give extra rewards on online shopping or on partner sites such as Amazon, Flipkart, Myntra or Tata Neu.`,
      extraTypes: (l) => [['Best for Amazon', firstBy(l, (c) => /amazon/i.test(c.name))], ['Best for Flipkart', firstBy(l, (c) => /flipkart/i.test(c.name))]],
      choose: [['Pick the site you use most.', 'Co-branded cards pay their best rate only on their partner\'s site or app.'], ['Check the cap and exclusions.', 'Online rewards are usually capped each month, and gift card or wallet purchases are often left out.'], ['Compare with bank offers.', 'Instant discounts during sales often need a particular bank\'s card. A good everyday card plus sale offers works best.'], ['Keep the fee low.', 'If most of your shopping is on one site, a lifetime free or low-fee co-branded card usually beats a premium card.']],
      qa: [['Which credit card is best for Amazon?', 'A card co-branded with Amazon pays the most on Amazon. The "best by type" table shows our highest rated one.'], ['Which credit card is best for Flipkart?', 'A card co-branded with Flipkart pays the most there. Check the monthly cap on the card\'s review.'], ['Do shopping cards give rewards on all online spends?', 'Most give their top rate on partner sites and a lower rate elsewhere online. Wallet loads and gift cards are often excluded.']],
      related: ['cashback', 'rewards', 'lifetime-free'] }),
    premium: mkDeep({ title: 'Best Premium Credit Cards in India', h1: 'Best premium credit cards in India', colName: 'Lounge access', col: (c) => c.lounge ?? mainBenefit(c), noun: 'premium credit card', what: 'higher-fee cards with rich rewards, lounge access and other premium benefits',
      intro: (l) => `${l.length} premium cards offer high reward rates, wide lounge access, golf, concierge and travel benefits, for a higher annual fee.`,
      extraTypes: (l) => [['Best premium card with unlimited lounge visits', firstBy(l, (c) => /unlimited/i.test(c.lounge ?? ''))]],
      choose: [['Check the eligibility first.', 'Premium cards usually need a high income or a relationship with the bank. Apply where you meet the bar.'], ['Count the value you will use.', 'Add up the rewards on your own spending, the lounge visits and vouchers you will really use, and set them against the fee and GST.'], ['Look for a fee waiver.', 'Many premium cards waive the annual fee if you spend a set amount in a year.'], ['Points transfer matters.', 'Most of the value of premium cards comes from moving points to airlines and hotels.']],
      qa: [['Is a premium credit card worth the fee?', 'Only if you spend enough to earn back the fee in rewards and use the travel benefits. Use the rewards calculator to check with your own spending.'], ['What income do I need for a premium credit card?', 'It depends on the bank and card. Many premium cards are offered on high incomes or by invitation.']],
      related: ['lounge-access', 'travel', 'rewards'] }),
    welcome: mkDeep({ title: 'Best Credit Cards with a Welcome Bonus in India', h1: 'Best credit cards with a welcome bonus in India', colName: 'Welcome benefit', re: /welcome|joining|voucher|bonus|first/i, noun: 'credit card with a welcome bonus', what: 'cards that give vouchers, points or cashback when you join or start spending',
      intro: (l) => `${l.length} cards give a welcome benefit: vouchers, points or cashback when you join or make your first spends.`,
      choose: [['Read the condition.', 'Most welcome benefits need the joining fee paid, or a set spend within 30 to 90 days.'], ['Value it once, not every year.', 'A welcome bonus comes once. Choose the card on its everyday value, and treat the bonus as extra.'], ['Check the voucher brand.', 'A voucher is only worth its face value if you would spend at that brand anyway.']],
      qa: [['How do I get a credit card welcome bonus?', 'Usually by paying the joining fee or spending a set amount within the first 30 to 90 days. The card\'s review shows the condition.']],
      related: ['rewards', 'cashback', 'lifetime-free'] }),
    dining: mkDeep({ title: 'Best Credit Cards for Dining and Food Delivery in India', h1: 'Best credit cards for dining and food delivery in India', colName: 'Dining benefit', re: /dining|swiggy|zomato|restaurant|food/i, noun: 'dining credit card', what: 'cards with extra rewards or discounts on restaurants and food delivery apps',
      intro: (l) => `${l.length} cards give extra rewards or discounts on restaurants and food delivery apps such as Swiggy and Zomato.`,
      extraTypes: (l) => [['Best for Swiggy', firstBy(l, (c) => /swiggy/i.test(c.name))]],
      choose: [['Delivery or dining out.', 'Some cards pay most on delivery apps, others on restaurant bills. Pick the one that matches how you eat.'], ['Check the cap.', 'Dining rewards are usually capped each month.'], ['Look for restaurant offers.', 'Many cards add discounts at partner restaurants on top of points or cashback.']],
      qa: [['Which credit card is best for Swiggy and Zomato?', 'A card that pays extra on food delivery apps. The table shows each card\'s dining benefit.']],
      related: ['cashback', 'movies', 'groceries-and-bills'] }),
    bills: mkDeep({ title: 'Best Credit Cards for Groceries and Bills in India', h1: 'Best credit cards for groceries and bills in India', colName: 'Groceries and bills', re: /grocer|utilit|bill|recharge|department/i, noun: 'credit card for groceries and bills', what: 'cards with extra rewards on groceries, utility bills and recharges',
      intro: (l) => `${l.length} cards give extra rewards on groceries, utility bills or recharges.`,
      choose: [['Bills are regular spends.', 'Electricity, phone and broadband bills come every month, so even a few percent back adds up over a year.'], ['Check the fee on utility payments.', 'Some banks now charge a fee on utility payments above a monthly amount. Check your card\'s charges.'], ['Watch the cap.', 'Rewards on groceries and bills are usually capped each month.']],
      qa: [['Is there a fee for paying utility bills by credit card?', 'Some banks charge a fee on utility payments above a set monthly amount. Our card charges pages list these by bank.']],
      related: ['cashback', 'dining', 'fuel'] }),
    movies: mkDeep({ title: 'Best Credit Cards for Movies in India', h1: 'Best credit cards for movies in India', colName: 'Movie benefit', re: /movie|bookmyshow|pvr|inox|\bott\b|entertainment/i, noun: 'credit card for movies', what: 'cards with free or discounted movie tickets and entertainment offers',
      intro: (l) => `${l.length} cards give movie ticket offers or extra rewards on entertainment.`,
      choose: [['Check the booking platform.', 'Movie offers usually work on one ticketing app or one cinema chain.'], ['Count the free tickets.', 'Offers are capped, often to a few tickets a month.'], ['Look beyond movies.', 'A card that also pays well on dining or shopping may be worth more overall.']],
      qa: [['Which credit card gives free movie tickets?', 'Several cards give buy-one-get-one or discounted tickets each month. The table shows each card\'s movie benefit.']],
      related: ['dining', 'shopping', 'rewards'] }),
    forex: mkDeep({ title: 'Best Credit Cards with Low Forex Markup in India', h1: 'Best credit cards with low forex markup in India', colName: 'Forex markup', col: (c) => (c.forexMarkupPct != null ? `${c.forexMarkupPct}%${c.forexMarkupPct === 0 ? ' (zero markup)' : ''}` : ''), noun: 'low forex markup credit card', what: 'cards with a forex markup of 2% or less on foreign currency spends',
      intro: (l) => `${l.length} cards charge a forex markup of 2% or less on spends in a foreign currency, against the 3.5% many cards charge.`,
      extraTypes: (l) => [['Best zero-markup card', firstBy(l, (c) => c.forexMarkupPct === 0)]],
      choose: [['Every percent counts.', 'On ₹1 lakh of spends abroad, a 3.5% markup costs ₹3,500 plus GST, and a zero-markup card saves all of it.'], ['Pay in the local currency.', 'If a shop abroad offers to charge you in rupees, say no: its conversion rate is usually worse than your card\'s.'], ['Check lounges and insurance too.', 'For frequent travel, lounge access abroad and travel insurance add value.']],
      qa: [['Which credit card has zero forex markup?', 'Cards marked 0% in the table have no forex markup. GST does not apply when there is no markup.'], ['Is GST charged on forex markup?', 'Yes, 18% GST is charged on the markup amount.']],
      related: ['travel', 'lounge-access', 'premium'] }),
    rail: mkDeep({ title: 'Best Credit Cards for IRCTC Train Tickets', h1: 'Best credit cards for IRCTC train tickets', colName: 'Rail benefit', re: /irctc|rail|train/i, noun: 'credit card for IRCTC', what: 'cards with rewards or savings on train tickets booked through IRCTC',
      intro: (l) => `${l.length} cards give rewards or savings on train tickets booked through IRCTC, and some add railway lounge visits.`,
      choose: [['Book on IRCTC to get the benefit.', 'Rail rewards on co-branded cards usually apply only to tickets booked on the IRCTC website or app.'], ['Check the cap.', 'Rewards on rail bookings are usually capped each month.'], ['Count your trips.', 'A rail card pays off if you book train tickets every month.']],
      qa: [['Do IRCTC credit cards work on other travel sites?', 'Yes, they work like any card, but the extra rail rewards apply only to tickets booked on IRCTC.']],
      related: ['travel', 'fuel', 'lifetime-free'] }),
    insurance: mkDeep({ title: 'Best Credit Cards for Insurance Premium Payments', h1: 'Best credit cards for insurance premium payments', fallback: 'Earns rewards on insurance premiums (see the review for the cap)', colName: 'Insurance rewards', re: /insurance|lic|premium/i, noun: 'credit card for insurance premiums', what: 'cards known to give rewards on insurance premium payments',
      intro: (l) => `Many cards give no rewards, or fewer, on insurance premiums. ${l.length} cards are known to reward them, usually within a monthly cap.`,
      choose: [['Check the cap.', 'Insurance rewards are usually capped each month, so a large yearly premium may earn only part of the full rate.'], ['Pay the insurer directly.', 'Paying on the insurer\'s own site is usually the surest way to get the card\'s insurance rewards.'], ['Big premium, fee waiver.', 'A large premium can also help you reach a card\'s yearly spend target for a fee waiver.']],
      qa: [['Do credit cards give reward points on insurance premiums?', 'Some do, usually within a monthly cap. Many cards give fewer points on insurance or none at all.']],
      related: ['education-fees', 'tax-payments', 'rewards'] }),
    education: mkDeep({ title: 'Best Credit Cards for School and College Fees', h1: 'Best credit cards for school and college fees', fallback: 'Earns rewards on education fees (see the review for the cap)', colName: 'Education rewards', re: /education|school|college/i, noun: 'credit card for education fees', what: 'cards known to give rewards on education fee payments',
      intro: (l) => `Very few cards reward school and college fees, and many leave them out. ${l.length} cards are known to reward them.`,
      choose: [['Pay the school directly where you can.', 'Paying through a third-party app can add a fee, and some banks charge a fee on education payments made that way.'], ['Check the cap.', 'Education rewards are usually capped each month.'], ['Use the interest-free period, not EMIs.', 'Pay the full card bill on time. Card interest is far higher than an education loan.']],
      qa: [['Can I pay school fees with a credit card?', 'Yes, where the school accepts cards or through payment apps. Some banks charge a fee on education payments made through third-party apps.']],
      related: ['insurance-payments', 'tax-payments', 'rewards'] }),
    govt: mkDeep({ title: 'Best Credit Cards for Income Tax and Government Payments', h1: 'Best credit cards for income tax and government payments', fallback: 'Earns rewards on tax and government payments (see the review)', colName: 'Rewards on tax', re: /tax|govern/i, noun: 'credit card for tax payments', what: 'cards known to give rewards on income tax and government payments',
      intro: (l) => `Almost every card leaves income tax and government payments out of rewards. ${l.length} cards are known to reward them.`,
      choose: [['Count the convenience fee.', 'Paying tax by card often attracts a convenience fee. Compare it with the rewards you will earn.'], ['Use it for a spend target.', 'A tax payment can help you reach a yearly spend target for a fee waiver or bonus.'], ['Pay the card bill in full.', 'Card interest on a large tax payment would wipe out any reward.']],
      qa: [['Can I pay income tax with a credit card?', 'Yes, through the tax payment options that accept cards. A convenience fee is usually charged.']],
      related: ['insurance-payments', 'education-fees', 'premium'] }),
  });
  const relLink = (slug) => { const k = Object.keys(CATEGORY_INFO).find((x) => x === slug); if (k && liveCats.includes(k)) return [catUrl(k), CATEGORY_INFO[k].name]; const u = Object.keys(USE_PAGES).find((x) => USE_PAGES[x].slug === slug); return u && liveUses.includes(u) ? [useUrl(u), USE_PAGES[u].name] : null; };
  const deepDesc = (list) => `${byRating(list).slice(0, 3).map((c) => c.name).join(', ')}${list.length > 3 ? ` and ${list.length - 3} more` : ''}, ranked by our rating. Compare fees and benefits, see the best card by type, and learn how to choose.`.slice(0, 300);
  for (const [k, a] of Object.entries(answers)) {
    const bad = [...(DEEP[k] ? [] : ['no such page']), ...checkPageAnswer(a, SOURCE_NAMES)];
    if (bad.length) throw new Error(`data/page-answers.json ${k}: ${bad.join('; ')}`);
  }
  const answerTable = (t) => (t ? `<div class="scroll"><table class="txt"><thead><tr>${t.head.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${t.rows.map((r) => `<tr>${r.cells.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '');
  const answerBox = (a) => (a ? `\n<div class="answer"><p class="k">Quick answer</p><p>${esc(a.short.text)}</p></div>
<nav class="chips" aria-label="On this page">${a.links.map((l) => `<a href="${esc(l.href)}">${esc(l.text)}</a>`).join('')}</nav>` : '');
  const answerSection = (a) => (a ? `\n<h2 id="${esc(a.id)}">${esc(a.h2)}</h2>
${answerTable(a.table)}
${(a.blocks ?? []).map((b) => `<h3 id="${esc(b.id)}">${esc(b.h3)}</h3>${(b.text ?? []).map((x) => `<p>${esc(x)}</p>`).join('')}${b.list?.length ? `<ul class="clean">${b.list.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${answerTable(b.table)}`).join('\n')}` : '');
  // Every jump link must land somewhere on the finished page, and no id may be used twice.
  const checkAnchors = (k, body) => {
    const a = answers[k];
    if (!a) return body;
    const count = (id) => body.split(` id="${id}"`).length - 1;
    const bad = [...a.links.map((l) => l.href.slice(1)), a.id, ...(a.blocks ?? []).map((b) => b.id)].filter((id) => count(id) !== 1);
    if (bad.length) throw new Error(`data/page-answers.json ${k}: missing or repeated on the page: #${bad.join(', #')}`);
    return body;
  };
  const deepBody = (k, list, d) => {
    const ranked = byRating(list);
    const top = ranked.slice(0, 10), picks = ranked.slice(0, 5);
    usedPicks = new Set();
    const types = d.types(list).filter(([, c]) => c);
    const lists = (d.lists ? d.lists(list) : []).filter(([, l]) => l.length > 1);
    const [colName, colOf] = d.col;
    const allFree = list.every((c) => c.joiningFee === 0 && c.annualFee === 0);
    const related = d.related.map(relLink).filter(Boolean);
    return checkAnchors(k, `<h1>${esc(d.h1)}${month ? ` (${esc(month)})` : ''}</h1>
<p class="lead">${esc(d.intro(list))}</p>${answerBox(answers[k])}
<p class="meta-line"><span>Updated ${esc(fmtDate(list.map((c) => c.retrievedOn).sort().at(-1)))}</span><span>${list.length} cards rated</span><span><a href="#all">See all ${list.length}</a></span></p>
<h2 id="compare">Top ${top.length} compared</h2>
<div class="scroll deep-wrap"><table class="deep-t dstack"><thead><tr><th>Card</th><th>Our rating</th>${allFree ? '' : '<th>Annual fee</th>'}<th>${esc(colName)}</th></tr></thead><tbody>${top.map((c, i) => `<tr><td><span class="small">${i + 1}.</span> ${linkCard(c)}<span class="small"> · ${esc(c.issuerInfo.short)}</span></td><td><span class="dl">Our rating: </span>${stars(ratingOf(c))}</td>${allFree ? '' : `<td><span class="dl">Annual fee: </span>${yearFee(c) || '—'}</td>`}<td><span class="dl">${esc(colName)}: </span>${esc(colOf(c))}</td></tr>`).join('')}</tbody></table></div>
${types.length ? `<h2 id="by-type">Best by type</h2><div class="scroll deep-wrap"><table class="deep-t dstack"><tbody>${types.map(([t, c]) => `<tr><th scope="row">${esc(t)}</th><td>${linkCard(c)}<span class="small"> · ${stars(ratingOf(c))}</span></td><td>${esc(colOf(c))}</td></tr>`).join('')}</tbody></table></div>` : ''}${answerSection(answers[k])}
<h2 id="top-picks">Our top picks</h2>
${picks.map((c, i) => { const pros = prosOf(c).slice(0, 3), cons = consOf(c).slice(0, 1); return `<section class="pick"><h3><span class="pick-n">${i + 1}</span>${linkCard(c)}</h3>
<p class="meta-line">${stars(ratingOf(c))}<span>${c.issuerInfo.name ? esc(c.issuerInfo.name) : ''}</span>${c.annualFee != null ? `<span>${c.annualFee ? `${fee(c.annualFee)} a year${feeFrom(c)}` : c.joiningFee === 0 ? 'Lifetime free' : 'No annual fee'}</span>` : ''}</p>
${colOf(c) ? `<p><b>${esc(colName)}:</b> ${esc(colOf(c))}</p>` : ''}
<div class="pc${cons.length ? '' : ' one'}"><div class="pc-col pc-pro"><h4>Why we like it</h4><ul>${pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>${cons.length ? `<div class="pc-col pc-con"><h4>Keep in mind</h4><ul>${cons.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>
<p class="pick-links"><a href="${href(cardUrl(c))}">Read the full review</a><a href="${href(CARD_COMPARE)}#c=${c.slug}">Compare it</a></p></section>`; }).join('\n')}
${d.example ? d.example() : ''}
${lists.map(([t, l]) => `<h2>${esc(t)}</h2><ol class="toplist">${byRating(l).slice(0, 8).map((c) => `<li>${linkCard(c)}<span class="small"> · ${ratingOf(c).toFixed(1)}/5${colOf(c) ? ` · ${esc(colOf(c))}` : ''}</span></li>`).join('')}</ol>`).join('\n')}
<h2 id="how-to-choose">How to choose</h2>
${d.choose}
<h2 id="how-we-picked">How we picked these cards</h2>
<ul class="ticks">${d.picked.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h2 id="all">All ${list.length} cards</h2>
${list.length > 12 ? cardBrowser(list) : cardList(list)}
${k === 'lounge-access' ? loungeTable(list) : ''}
<h2>Frequently asked questions</h2>
${faqHtml(d.qa(list))}
${related.length ? `<h2>Related lists</h2><p class="chips">${related.map(([u, n]) => `<a href="${href(u)}">${esc(n)}</a>`).join('')}<a href="${href(CARD_FINDER)}">Card finder: match my top 5</a></p>` : ''}
<h2>Work out the value for your spending</h2>
${toolChips('')}
${trust(list)}`);
  };
  for (const k of liveCats) {
    const list = inCat(k);
    const info = CATEGORY_INFO[k];
    add(`${catUrl(k).slice(1)}index.html`, () => layout({
      title: DEEP[k] ? titledGuide(`${DEEP[k].title}${month ? ` (${month})` : ''}`) : titledGuide(`${info.name} in India${month ? ` ${month}` : ''}`),
      desc: DEEP[k] ? DEEP[k].desc ?? deepDesc(list) : `${info.blurb} Compare ${list.length} card${list.length > 1 ? 's' : ''} by fees and rewards, with pros and cons for each card.`,
      url: catUrl(k),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: info.short, url: catUrl(k) }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: byRating(list).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }, ...(DEEP[k] ? [faqLd(DEEP[k].qa(list))] : [])],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: DEEP[k] ? deepBody(k, list, DEEP[k]) : `<h1>${esc(info.name)}</h1>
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
      title: DEEP[k] ? titledGuide(`${DEEP[k].title}${month ? ` (${month})` : ''}`) : titledGuide(`${info.name} in India${month ? ` ${month}` : ''}`),
      desc: DEEP[k] ? DEEP[k].desc ?? deepDesc(list) : `${info.blurb} ${list.length} card${list.length > 1 ? 's' : ''} ranked by our rating, with fees, pros and cons.`,
      url: useUrl(k),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: info.name.replace(/^Credit cards (for|with) /, '').replace(/^./, (x) => x.toUpperCase()), url: useUrl(k) }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: list.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }, ...(DEEP[k] ? [faqLd(DEEP[k].qa(list))] : [])],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: DEEP[k] ? deepBody(k, list, DEEP[k]) : `<h1>${esc(info.name)}</h1>
<p class="lead">${esc(info.blurb)}</p>
${p?.note ? `<p class="note-line">${esc(p.note)}</p>` : ''}
<h2>Top picks</h2>
<ol class="toplist">${list.slice(0, 3).map((c) => `<li><a href="${href(cardUrl(c))}">${esc(c.name)}</a><span class="small">${c.annualFee == null ? '' : c.annualFee ? `${fee(c.annualFee)} a year${feeFrom(c)}` : 'No annual fee'}</span></li>`).join('')}</ol>
<h2>All ${list.length} card${list.length > 1 ? 's' : ''}</h2>
${list.length > 12 ? cardBrowser(list) : cardList(list)}
<p class="note-line">Want a ranking for more than one need? The <a href="${href(CARD_FINDER)}">card finder</a> ranks cards by your own top priorities and leaves out closed ones.</p>
<h2>Work out the value for your spending</h2>
${toolChips('')}
${trust(list)}`,
    }));
  }

  // Where each card ranks on the "best ..." list pages, for links from its own page.
  const rankedIn = new Map();
  const listPages = [...liveCats.map((k) => [DEEP[k]?.h1 ?? CATEGORY_INFO[k].name, catUrl(k), byRating(inCat(k))]), ...liveUses.map((k) => [DEEP[k]?.h1 ?? USE_PAGES[k].name, useUrl(k), useList(k)])];
  for (const [name, url, list] of listPages) list.forEach((c, i) => { if (!rankedIn.has(c.slug)) rankedIn.set(c.slug, []); rankedIn.get(c.slug).push({ name: name.replace(/ in India$/, ''), url, rank: i + 1, of: list.length }); });
  const rankChips = (c) => { const r = (rankedIn.get(c.slug) ?? []).filter((x) => x.rank <= 25).sort((a, b) => a.rank / a.of - b.rank / b.of).slice(0, 6); return r.length ? `<p class="chips ranked"><span class="small">Ranked in</span>${r.map((x) => `<a href="${href(x.url)}">No. ${x.rank} in ${esc(x.name.replace(/^Best/, 'best'))}</a>`).join('')}</p>` : ''; };
  for (const c of cards) {
    const rows = [
      c.joiningFee != null && ['Joining fee', fee(c.joiningFee) + (c.joiningFee ? ' + GST' : '')],
      c.annualFee != null && ['Annual fee', fee(c.annualFee) + (c.annualFee ? ` + GST${feeFrom(c)}` : '')],
      c.feeWaiver && ['Annual fee waiver', esc(c.feeWaiver)],
      basePct(c) != null && ['Base reward', `${basePct(c)}% on everyday spends`],
      c.interestMonthlyPct != null && ['Interest on unpaid balance', `${c.interestMonthlyPct}% a month`],
      c.forexMarkupPct != null && ['Foreign currency markup', `${c.forexMarkupPct}%`],
      c.lounge && ['Lounge access', esc(c.lounge)],
    ].filter(Boolean);
    const freeYears = c.feeFreeYears === 1 ? 'first year' : `first ${c.feeFreeYears} years`;
    const feeAns = c.annualFee == null ? null
      : c.feeFreeYears ? `There is no annual fee for the ${freeYears}. From year ${c.feeFreeYears + 1} it is ${fee(c.annualFee)} plus GST.${c.joiningFee ? ` The joining fee is ${fee(c.joiningFee)} plus GST.` : ''}`
      : `${c.annualFee === 0 ? 'There is no annual fee' : `The annual fee is ${fee(c.annualFee)} plus GST`}${c.joiningFee == null ? '' : c.joiningFee ? `, and the joining fee is ${fee(c.joiningFee)} plus GST` : ', and no joining fee'}.${c.feeWaiver ? ` ${c.feeWaiver.replace(/\.$/, '')}.` : ''}`;
    const pros = prosOf(c);
    const qa = [
      ...(feeAns ? [[`What is the annual fee of the ${c.name}?`, feeAns]] : []),
      ...(pros.length ? [[`What are the benefits of the ${c.name}?`, `${pros.slice(0, 3).join('. ')}.`]] : []),
      ...(c.interestMonthlyPct != null ? [[`What is the interest rate on the ${c.name}?`, `${c.interestMonthlyPct}% a month on unpaid balances, plus GST.`]] : []),
    ];
    const siblings = byRating(cards.filter((x) => x.issuer === c.issuer && x.slug !== c.slug)).slice(0, 6);
    // Only ever the bank's own card page, as an "apply" link.
    // A card the bank no longer issues gets no such link.
    const link = c.status ? null : c.officialUrl ?? (c.sourceType === 'official' ? c.applyUrl ?? c.sourceUrl : null);
    add(`${cardUrl(c).slice(1)}index.html`, () => layout({
      title: reviewTitle(c),
      desc: `${c.name} by ${c.issuerInfo.name}${c.joiningFee != null ? `: joining fee ${fee(c.joiningFee)}` : ''}${c.annualFee != null ? `, annual fee ${fee(c.annualFee)}${feeFrom(c)}` : ''}${c.rewards ? `, ${c.rewards}` : ''}. Review with pros, cons and exclusions.`.slice(0, 300),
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
${rankChips(c)}
<p class="ctas">${link ? `<a class="btn-lg primary" rel="nofollow noopener" href="${esc(link)}">Apply on ${esc(c.issuerInfo.short)}'s website</a>` : ''}<a class="btn-lg ${link ? 'ghost' : 'primary'}" href="${href(CARD_COMPARE)}#c=${c.slug}">Compare with other cards</a></p>
${reviewHtml(c)}
${c.annualFee != null && !c.transfer?.only && !c.status ? `<h2>Is it worth it for you?</h2>
<p>Enter your monthly spending${noValue(c) ? ' and the value back you expect' : ''} to see the yearly value of this card after its fee.${c.feeFreeYears ? ` For the ${freeYears}, enter 0 as the annual fee.` : ''}</p>
${rewardsWidget(c)}` : ''}
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
${siblings.length ? `<h2>More ${esc(c.issuerInfo.short)} credit cards</h2><p class="chips">${siblings.map((x) => `<a href="${href(cardUrl(x))}">${esc(x.name)}</a>`).join('')}<a href="${href(bankUrl(c.issuer))}">All ${cards.filter((x) => x.issuer === c.issuer).length} ${esc(c.issuerInfo.short)} cards</a></p>` : ''}
<p class="note-line">Weighing it up against other cards? The <a href="${href(CARD_FINDER)}">card finder</a> ranks cards by your own top priorities and leaves out closed ones.</p>
${c.categories.length ? `<h2>Similar cards</h2><p class="chips">${c.categories.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)}</a>`).join('')}</p>` : ''}
${trust([c])}`,
    }));
  }

  // ---------- bank pages ----------
  for (const i of issuers) {
    const list = byRating(i.list);
    const free = list.filter((c) => c.joiningFee === 0 && c.annualFee === 0);
    // Cards another issuer runs under this bank's name, such as SBI Card's partner-bank cards.
    const coBranded = byRating(cards.filter((c) => c.issuer !== i.slug && c.name.startsWith(`${i.name} `)));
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
${coBranded.length ? `<p class="note-line">${esc(i.name)} customers can also get ${coBranded.length > 1 ? 'these cards' : 'this card'} from ${esc(coBranded[0].issuerInfo.short)}: ${coBranded.map(linkCard).join(', ')}.</p>` : ''}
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
      desc: `Pick what matters most, like no annual fee, cashback, UPI, insurance or lounges, and see which of ${openCards(cards).length} cards match best.`,
      url: CARD_FINDER,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: 'Card finder', url: CARD_FINDER }],
      jsonld: [faqLd(finderQa), { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Credit card finder', url: cfg.siteUrl + CARD_FINDER, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
      updated: latest,
      body: `<h1>Find the credit card that fits you</h1>
<p class="lead">Choose up to five things you want from a card, in order. Cards that do best on your top priorities rise to the top.</p>
${finderWidget()}
<h2>Best cards for each priority</h2>
<p class="sub">From ${openCards(cards).length} cards, some by invitation only, each list shown highest rated first.</p>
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
      ['Annual fee', (c) => fee(c.annualFee) + feeFrom(c)],
      ['Fee waiver', (c) => (c.feeWaiver ? esc(c.feeWaiver) : c.annualFee === 0 ? 'Not needed' : '—')],
      ['Rewards', (c) => ((c.rewardBullets ?? [c.rewards]).filter(Boolean).slice(0, 4).map((x) => { const r = rateOf(c, x); return (r ? `<b class="ret">${esc(r.label)}</b> ` : '') + esc(x); }).join('<br>') || '—')],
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
    stars, navMenu, footerLinks, toolCards, homeTiles, finderWidget, bestForBlocks, rights, interestWidget, minWidget, cards, liveCats, cardList, bankGrid, issuers,
    writeAll: () => {
      for (const [rel, render] of pagesList) write(rel, render());
      if (cards.length) write(CARDS_DATA.slice(1), JSON.stringify({ priorities: PRIORITIES.map(({ key, short, label }) => ({ key, short, label })), cards: cardsForClient(byRating(cards), cardUrl, href) }));
    },
  };
}

// Credit card section: hub, category pages, card pages, card calculators and a guide.
// Card facts come only from data/cards.json, and each card is published only with an official
// source and a fresh check date (see publishableCard in src/data.js).
import { CARD_CATEGORIES } from './data.js';

export const CARD_HUB = '/credit-cards/';
export const CARD_GUIDE = '/credit-cards/how-credit-card-interest-works/';

export const CARD_TOOLS = [
  { url: '/credit-card-interest-calculator/', name: 'Credit card interest calculator', short: 'Interest calculator', q: 'What will my unpaid balance cost?', desc: 'Interest and GST on a balance you carry to next month, and what it adds up to over a year.' },
  { url: '/credit-card-minimum-due-calculator/', name: 'Minimum due calculator', short: 'Minimum due calculator', q: 'What if I only pay the minimum?', desc: 'How long paying only the minimum due takes to clear the bill, and the interest it costs.' },
  { url: '/credit-card-emi-calculator/', name: 'Credit card EMI calculator', short: 'EMI conversion calculator', q: 'Should I convert to EMI?', desc: 'EMI, interest, processing fee and GST on a purchase converted to EMI, against carrying it as a balance.' },
  { url: '/credit-card-rewards-calculator/', name: 'Credit card rewards calculator', short: 'Rewards calculator', q: 'Is the annual fee worth it?', desc: 'What a card gives back in a year on your spending, after its annual fee.' },
];

export const CATEGORY_INFO = {
  'lifetime-free': { name: 'Lifetime free credit cards', short: 'Lifetime free', blurb: 'Cards with no joining fee and no annual fee, as stated on the issuer\'s own page.' },
  cashback: { name: 'Cashback credit cards', short: 'Cashback', blurb: 'Cards that pay back a share of what you spend as a statement credit.' },
  rewards: { name: 'Rewards credit cards', short: 'Rewards', blurb: 'Cards that earn reward points you can redeem for vouchers, miles or products.' },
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
  const { layout, esc, href, field, faqLd, faqHtml, fmtDate, monthOf, write, avatar, cfg, cards, today } = h;
  const svg = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
  const fee = (n) => (n === 0 ? 'Free' : `₹${Math.round(n).toLocaleString('en-IN')}`);
  const cardUrl = (c) => `/credit-cards/${c.issuer}/${c.slug}/`;
  const catUrl = (k) => `/credit-cards/${k}/`;
  const inCat = (k) => cards.filter((c) => c.categories.includes(k));
  const liveCats = CARD_CATEGORIES.filter((k) => inCat(k).length);
  const latest = cards.map((c) => c.retrievedOn).sort().at(-1) ?? null;
  const byFee = (list) => [...list].sort((a, b) => a.annualFee + a.joiningFee - (b.annualFee + b.joiningFee) || a.name.localeCompare(b.name));

  const toolCards = (tools = CARD_TOOLS) =>
    `<div class="grid">${tools.map((t) => `<a class="tcard" href="${href(t.url)}"><span class="ico">${svg(TOOL_ICONS[CARD_TOOLS.indexOf(t)])}</span><b>${esc(t.q)}</b><span class="d">${esc(t.desc)}</span><span class="go">${esc(t.name)}</span></a>`).join('\n')}</div>`;
  const toolChips = (except) => `<p class="chips">${CARD_TOOLS.filter((t) => t.url !== except).map((t) => `<a href="${href(t.url)}">${esc(t.name)}</a>`).join('')}<a href="${href(CARD_GUIDE)}">How card interest works</a></p>`;

  // Menu entries for the header.
  const navMenu = () =>
    `<details class="nav-more"><summary>${svg(CARD_ICON).replace('<svg ', '<svg class="li" style="--c:#112551;--cd:#f2b632" ')}Credit cards</summary><div class="nav-menu"><a href="${href(CARD_HUB)}">All credit cards</a>${liveCats.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)}</a>`).join('')}<a href="${href(CARD_GUIDE)}">How card interest works</a></div></details><details class="nav-more"><summary>Card calculators</summary><div class="nav-menu">${CARD_TOOLS.map((t) => `<a href="${href(t.url)}">${esc(t.name)}</a>`).join('')}</div></details>`;
  const footerLinks = () => [[CARD_HUB, 'Compare credit cards'], ...liveCats.map((k) => [catUrl(k), CATEGORY_INFO[k].name]), ...CARD_TOOLS.map((t) => [t.url, t.name]), [CARD_GUIDE, 'How card interest works']];

  // One card in a list.
  const cardRow = (c) => `<a class="ccard" href="${href(cardUrl(c))}">
<span class="cc-top">${avatar(c.issuerInfo.short, c.issuer)}<span><b>${esc(c.name)}</b><span class="small">${esc(c.issuerInfo.name)}</span></span></span>
<span class="cc-fees"><span><i>Joining fee</i><b>${fee(c.joiningFee)}</b></span><span><i>Annual fee</i><b>${fee(c.annualFee)}</b></span>${c.rewardRatePct != null ? `<span><i>Value back</i><b>${c.rewardRatePct}%</b></span>` : ''}</span>
${c.rewards ? `<span class="cc-perk">${esc(c.rewards)}</span>` : ''}
<span class="cc-tags">${c.categories.map((k) => `<span>${esc(CATEGORY_INFO[k].short)}</span>`).join('')}</span>
<span class="small">Checked ${esc(fmtDate(c.retrievedOn))} on the issuer's site</span></a>`;
  const cardList = (list) => `<div class="cgrid">${byFee(list).map(cardRow).join('\n')}</div>`;
  const trust = (list) => `<details class="trust-box"><summary>How we checked ${list.length > 1 ? `these cards (${list.length} official sources)` : 'this card'}</summary><ul>${list
    .map((c) => `<li>${esc(c.name)}: <a rel="nofollow noopener" href="${esc(c.sourceUrl)}">${esc(c.issuerInfo.name)} official page</a>, checked ${esc(fmtDate(c.retrievedOn))}.</li>`)
    .join('')}</ul><p class="small">We list a card only when its fees are on the issuer's own website, and we show the date we checked. Fees and offers change, so confirm with the issuer before you apply.</p></details>`;

  // Facts from the RBI Master Direction on credit and debit cards (2022), linked on each page that uses them.
  const RBI_URL = 'https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12300';
  const rights = `<div class="steps">
<div class="step"><em>1</em><b>Close any time</b><span>The issuer must act on a request to close your card within seven working days, once dues are paid.</span></div>
<div class="step"><em>2</em><b>Late fee only after 3 days</b><span>A payment is reported as past due, and penal charges apply, only when it is more than three days late.</span></div>
<div class="step"><em>3</em><b>No interest on unpaid fees</b><span>Unpaid charges, levies and taxes cannot be added to the balance to charge interest on them.</span></div>
</div><p class="small">From the <a rel="noopener" href="${RBI_URL}">RBI Master Direction on credit and debit cards</a>. Read the full rules there.</p>`;

  const calcNote = '<p class="note-line">Use the monthly interest rate and minimum due rule printed on your card statement or the issuer\'s fee page. The defaults are examples only.</p>';

  // ---------- calculators ----------
  const interestWidget = () => `<div class="card" data-ccint>
<div class="row">${field('Unpaid balance carried forward (₹)', 'amount', 50000)}${field('Monthly interest rate (%)', 'mrate', 3.5, '0.05')}${field('GST on interest (%)', 'gst', 18, '1')}</div>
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
<div class="row">${field('Your monthly card spend (₹)', 'income', 30000)}${field('Value back on spend (%)', 'rpct', c?.rewardRatePct ?? 1, '0.05')}${field('Annual fee (₹)', 'existing', c ? c.annualFee : 500)}</div>
<div class="row">${field('Fee waived if yearly spend is at least (₹, 0 if none)', 'outstanding', c?.waiverSpend ?? 0)}${field('GST on the fee (%)', 'gst', 18, '1')}</div>
<div class="out" aria-live="polite"></div></div>`;

  function calcPage({ tool, title, desc, h1, lead, widget, how, qa }) {
    return layout({
      title, desc, url: tool.url,
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: tool.short, url: tool.url }],
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'WebApplication', name: tool.name, url: cfg.siteUrl + tool.url, applicationCategory: 'FinanceApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' } }],
      updated: today,
      body: `<div class="h1row"><span class="ltile big" style="--c:#112551;--t:#fdf3d0">${svg(TOOL_ICONS[CARD_TOOLS.indexOf(tool)])}</span><h1>${esc(h1)}</h1></div>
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

  const pagesList = [];
  const add = (rel, html) => pagesList.push([rel, html]);

  add('credit-card-interest-calculator/index.html', () => calcPage({
    tool: CARD_TOOLS[0],
    title: 'Credit Card Interest Calculator India (with GST) | MathMyLoan',
    desc: 'Work out the interest and GST on an unpaid credit card balance, the yearly rate behind a monthly rate, and how much a month of carrying a balance costs.',
    h1: 'Credit card interest calculator',
    lead: 'See what an unpaid credit card balance costs you each month, including GST, and the yearly rate it adds up to.',
    widget: interestWidget(),
    how: `<p>Card issuers quote interest as a monthly rate. A month's interest is roughly the balance times that rate, and GST is charged on the interest. Because unpaid interest joins the balance, a monthly rate compounds over a year to more than twelve times the monthly figure.</p>
<p>This is a simple estimate on one balance. Many issuers also charge interest on new purchases from the date you make them once a balance is carried, and on cash withdrawals from day one, so your real bill can be higher. Your card's fee page and statement explain exactly how your issuer charges it.</p>`,
    qa: [
      ['How is credit card interest calculated?', 'Interest is charged at the monthly rate your issuer states, on the amount you leave unpaid, and GST is added on that interest. The exact method, including from which date interest runs, is in your card\'s most important terms and conditions.'],
      ['Is there interest if I pay the full bill?', 'Usually not on purchases: paying the full statement balance by the due date keeps purchases interest free. Cash withdrawals are usually charged interest from the day you take them.'],
      ['Why is the yearly rate higher than 12 times the monthly rate?', 'Unpaid interest is added to what you owe, so next month you pay interest on it too. Over twelve months that compounding makes the effective yearly rate higher than the monthly rate times twelve.'],
    ],
  }));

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
    ['Where do the card details on this page come from?', 'Only from each issuer\'s own website. Every card shows the date we checked it and links to the page it came from.'],
  ];
  add('credit-cards/index.html', () => layout({
    title: titledGuide(`Compare Credit Cards in India${month ? ` ${month}` : ''}: Fees and Rewards`),
    desc: 'Compare credit cards in India by joining fee, annual fee and rewards, each checked on the issuer\'s own site, and work out interest, EMI and rewards with free calculators.',
    url: CARD_HUB,
    crumbs: [{ name: 'Credit cards', url: CARD_HUB }],
    jsonld: [faqLd(hubQa), ...(cards.length ? [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: byFee(cards).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }] : [])],
    updated: latest ?? today,
    body: `<div class="h1row"><span class="ltile big" style="--c:#112551;--t:#fdf3d0">${svg(CARD_ICON)}</span><h1>Compare credit cards in India</h1></div>
<p class="lead">Fees and rewards from each issuer's own website, with the date we checked. Then see what a card really costs or earns with your own numbers.</p>
${liveCats.length ? `<p class="chips">${liveCats.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)} (${inCat(k).length})</a>`).join('')}</p>` : ''}
${cards.length
  ? `<h2>All cards we have checked</h2>${cardList(cards)}`
  : `<div class="answer"><p class="k">Card listings</p><p>We are checking card fees and rewards on each issuer's own website, and cards will appear here as they are verified. Meanwhile, the calculators below work with the numbers on your own card statement.</p></div>`}
<h2>Credit card calculators</h2>
${toolCards()}
<h2>Know your rights as a cardholder</h2>
${rights}
<h2>Frequently asked questions</h2>
${faqHtml(hubQa)}
${cards.length ? trust(cards) : ''}`,
  }));

  for (const k of liveCats) {
    const list = inCat(k);
    const info = CATEGORY_INFO[k];
    add(`${catUrl(k).slice(1)}index.html`, () => layout({
      title: titledGuide(`${info.name} in India${month ? ` ${month}` : ''}`),
      desc: `${info.blurb} Compare ${list.length} card${list.length > 1 ? 's' : ''} by fees and rewards, each checked on the issuer's site.`,
      url: catUrl(k),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: info.short, url: catUrl(k) }],
      jsonld: [{ '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: byFee(list).map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: cfg.siteUrl + cardUrl(c) })) }],
      updated: list.map((c) => c.retrievedOn).sort().at(-1),
      body: `<h1>${esc(info.name)}</h1>
<p class="lead">${esc(info.blurb)} Sorted by yearly fees, lowest first.</p>
${cardList(list)}
<h2>Work out the value for your spending</h2>
${toolChips('')}
${trust(list)}`,
    }));
  }

  for (const c of cards) {
    const rows = [
      ['Joining fee', fee(c.joiningFee)],
      ['Annual fee', fee(c.annualFee)],
      c.feeWaiver && ['Annual fee waiver', esc(c.feeWaiver)],
      c.rewards && ['Rewards', esc(c.rewards)],
      c.rewardRatePct != null && ['Value back on spend', `${c.rewardRatePct}%`],
      c.interestMonthlyPct != null && ['Interest on unpaid balance', `${c.interestMonthlyPct}% a month`],
      c.forexMarkupPct != null && ['Foreign currency markup', `${c.forexMarkupPct}%`],
      c.lounge && ['Lounge access', esc(c.lounge)],
    ].filter(Boolean);
    const qa = [
      [`What is the annual fee of the ${c.name}?`, `${c.annualFee === 0 ? 'There is no annual fee' : `The annual fee is ${fee(c.annualFee)} plus GST`}${c.joiningFee ? `, and the joining fee is ${fee(c.joiningFee)} plus GST` : ', and no joining fee'}, according to ${c.issuerInfo.name}'s website as checked on ${fmtDate(c.retrievedOn)}.${c.feeWaiver ? ` ${c.feeWaiver}` : ''}`],
      ...(c.interestMonthlyPct != null ? [[`What is the interest rate on the ${c.name}?`, `${c.issuerInfo.name} states ${c.interestMonthlyPct}% a month on unpaid balances, plus GST, as checked on ${fmtDate(c.retrievedOn)}.`]] : []),
    ];
    add(`${cardUrl(c).slice(1)}index.html`, () => layout({
      title: titledGuide(`${c.name}: Fees, Rewards and Review`),
      desc: `${c.name} by ${c.issuerInfo.name}: joining fee ${fee(c.joiningFee)}, annual fee ${fee(c.annualFee)}${c.rewards ? `, ${c.rewards}` : ''}. Checked on the issuer's site ${fmtDate(c.retrievedOn)}.`.slice(0, 300),
      url: cardUrl(c),
      crumbs: [{ name: 'Credit cards', url: CARD_HUB }, { name: c.name, url: cardUrl(c) }],
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'FinancialProduct', name: c.name, provider: { '@type': 'Organization', name: c.issuerInfo.name }, url: c.applyUrl ?? c.sourceUrl, feesAndCommissionsSpecification: `Joining fee ${fee(c.joiningFee)}, annual fee ${fee(c.annualFee)}` }],
      updated: c.retrievedOn,
      body: `<div class="h1row">${avatar(c.issuerInfo.short, c.issuer)}<h1>${esc(c.name)}</h1></div>
<p class="meta-line"><span>Checked ${esc(fmtDate(c.retrievedOn))}</span><span>From ${esc(c.issuerInfo.name)}'s official site</span></p>
<div class="scroll"><table class="kv"><tbody>${rows.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</tbody></table></div>
${(c.highlights ?? []).length ? `<h2>Highlights</h2><ul>${c.highlights.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
${c.applyUrl ? `<p><a class="btn-lg primary" rel="nofollow noopener" href="${esc(c.applyUrl)}">See the card on ${esc(c.issuerInfo.short)}'s site</a></p>` : ''}
<h2>Is it worth it for you?</h2>
<p>Enter your monthly spending to see the yearly value of this card after its fee.</p>
${rewardsWidget(c)}
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
${c.categories.length ? `<h2>Similar cards</h2><p class="chips">${c.categories.map((k) => `<a href="${href(catUrl(k))}">${esc(CATEGORY_INFO[k].name)}</a>`).join('')}</p>` : ''}
${trust([c])}`,
    }));
  }

  // Home page block: card categories (or the hub while no card is verified yet) and the calculators.
  const homeTiles = () =>
    liveCats.length
      ? `<div class="grid">${liveCats.map((k) => `<a class="rcard" href="${href(catUrl(k))}"><span class="k"><span class="ltile sm" style="--c:#112551;--t:#fdf3d0">${svg(CARD_ICON)}</span>${esc(CATEGORY_INFO[k].short)}</span><span class="v">${inCat(k).length}</span><span class="s">${esc(CATEGORY_INFO[k].blurb)}</span><span class="go">Compare ${esc(CATEGORY_INFO[k].name.toLowerCase())}</span></a>`).join('\n')}</div>`
      : '';

  return {
    navMenu, footerLinks, toolCards, homeTiles, rights, interestWidget, minWidget, cards, liveCats, cardList,
    writeAll: () => { for (const [rel, render] of pagesList) write(rel, render()); },
  };
}

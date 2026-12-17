// Credit card transaction fees (rent, utility bills, education, fuel, wallet loads, online gaming):
// a hub, one page per fee type, one per bank and one per bank and fee type, each with a calculator.
// Rules come from data/cardfees.json. The fee maths below is mirrored in src/client.js
// ([data-feecalc]); keep the two in step. Sources stay in the data and are not shown on the site.

export const FEES_HUB = '/credit-card-charges/';

// Fee on `amount` under one rule. For per-payment rules the amount is one payment; for monthly or
// billing-cycle rules it is the total for that period.
export function feeFor(rule, amount, gstPct = 18) {
  let fee = 0;
  if (rule && amount > 0) {
    if (rule.kind === 'flat') fee = rule.amount;
    else if (rule.kind === 'pct') fee = (amount * rule.pct) / 100;
    else if (rule.kind === 'over') fee = (rule.atLeast ? amount >= rule.over : amount > rule.over) ? (amount * rule.pct) / 100 : 0;
    if (fee > 0 && rule.minTxn) fee = Math.max(fee, rule.minTxn);
    const cap = rule.capTxn ?? rule.capPeriod;
    if (cap) fee = Math.min(fee, cap);
  }
  const gst = (fee * gstPct) / 100;
  return { fee, gst, total: fee + gst };
}

const PERIOD = { month: 'calendar month', cycle: 'billing cycle', transaction: 'payment' };

export function feeSite(h) {
  const { layout, esc, href, faqLd, faqHtml, fmtDate, write, avatar, field, data } = h;
  const { types, banks, gstPct } = data;
  const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
  const inr2 = (n) => `₹${(Math.round(n * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
  const typeUrl = (t) => `${FEES_HUB}${t.slug}/`;
  const bankUrl = (b) => `${FEES_HUB}${b.bank}/`;
  const pairUrl = (b, t) => `${FEES_HUB}${b.bank}/${t.slug}/`;
  const cardsUrl = (b) => `/credit-cards/${b.bank}/`;
  const dated = (b) => b.termsDate && b.sourceType === 'official';
  const brand = (b) => (/card$/i.test(b.short) ? b.short : `${b.short} Credit Card`);
  const banksFor = (t) => banks.filter((b) => b.fees[t.key]);
  const typesFor = (b) => types.filter((t) => b.fees[t.key]);
  const updated = banks.map((b) => b.retrievedOn).sort().at(-1);
  const month = new Date(updated).toLocaleDateString('en-IN', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const year = updated.slice(0, 4);
  const NOTE = 'Banks change these charges from time to time and some cards are exempt. Confirm the current terms with your bank before a large payment.';

  // "1% (up to ₹4,999 a payment)" and the longer sentence form.
  const short = (r) => {
    if (r.kind === 'flat') return `${inr(r.amount)} a payment`;
    const cap = r.capTxn ? `, max ${inr(r.capTxn)} a payment` : r.capPeriod ? `, max ${inr(r.capPeriod)} a ${r.per === 'cycle' ? 'cycle' : 'month'}` : '';
    const min = r.minTxn ? `, min ${inr(r.minTxn)}` : '';
    if (r.kind === 'pct') return `${r.pct}%${min}${cap}`;
    return `${r.pct}% ${r.atLeast ? 'from' : 'above'} ${inr(r.over)}${r.per === 'transaction' ? ' a payment' : r.per === 'cycle' ? ' a cycle' : ' a month'}${cap}`;
  };
  const sentence = (b, t) => {
    const r = b.fees[t.key];
    const capS = r.capTxn ? ` The fee is capped at ${inr(r.capTxn)} a payment.` : r.capPeriod ? ` The fee is capped at ${inr(r.capPeriod)} a ${PERIOD[r.per]}.` : '';
    const minS = r.minTxn ? ` The minimum fee is ${inr(r.minTxn)} a payment.` : '';
    if (r.kind === 'flat') return `${b.name} charges a flat ${inr(r.amount)} on every ${t.noun} payment made with its credit cards, plus ${gstPct}% GST.`;
    if (r.kind === 'pct') return `${b.name} charges ${r.pct}% of the amount on ${t.noun} paid with its credit cards${t.key === 'education' ? ' through third-party apps' : ''}, plus ${gstPct}% GST.${minS}${capS}`;
    const whole = r.wholeAssumed ? `${r.pct}% of the amount` : `${r.pct}% on the whole amount, not just the part above the limit`;
    const when = r.per === 'transaction' ? `On a ${t.noun} payment ${r.atLeast ? 'of' : 'above'} ${inr(r.over)}${r.atLeast ? ' or more' : ''}` : `Once what you pay for ${t.noun} ${r.atLeast ? 'reaches' : 'goes above'} ${inr(r.over)} in a ${PERIOD[r.per]}`;
    return `${when}, ${b.name} charges ${whole}, plus ${gstPct}% GST. Below that there is no fee.${capS}`;
  };
  const extras = (r) => [r.free, r.note, r.wholeAssumed ? 'The bank\'s wording does not say whether the 1% is on the whole amount or only the part above the limit; the calculator shows the whole amount, the higher of the two.' : null].filter(Boolean);
  const effPct = (x, amt) => (amt ? `${((x / amt) * 100).toFixed(2).replace(/\.?0+$/, '')}%` : '0%');

  // Rules sent to the page script.
  const payload = (only) => JSON.stringify({
    gst: gstPct,
    types: types.map(({ key, name, amountLabel, default: d }) => ({ key, name, label: amountLabel, d })),
    banks: (only ?? banks).map((b) => ({ bank: b.bank, name: b.name, url: href(bankUrl(b)), fees: Object.fromEntries(Object.entries(b.fees).map(([k, r]) => [k, Object.fromEntries(Object.entries(r).filter(([f]) => !['note', 'free', 'wholeAssumed'].includes(f)))])) })),
  }).replace(/</g, '\\u003c');

  // Calculator. With a bank fixed it leads with that bank; otherwise it ranks every bank.
  const widget = ({ type = null, bank = null } = {}) => {
    const t0 = type ?? types[0];
    const opts = (bank ? typesFor(bank) : types).map((t) => `<option value="${t.key}"${t.key === t0.key ? ' selected' : ''}>${esc(t.name)}</option>`).join('');
    return `<div class="card" data-feecalc data-type="${t0.key}"${bank ? ` data-bank="${bank.bank}"` : ''}>
<script type="application/json">${payload()}</script>
<div class="row">${type ? '' : `<div><label for="fee-type">Payment type</label><select id="fee-type" name="ftype">${opts}</select></div>`}${field(esc(t0.amountLabel), 'amount', t0.default).replace('<label', '<label data-flabel')}</div>
<div class="out" aria-live="polite"></div></div>`;
  };

  const exampleTable = (b, t) => {
    const r = b.fees[t.key];
    const rows = t.examples.map((a) => { const x = feeFor(r, a, gstPct); return `<tr><td>${inr(a)}</td><td>${x.fee ? inr2(x.fee) : 'No fee'}</td><td>${x.fee ? inr2(x.gst) : '—'}</td><td><b>${x.total ? inr2(x.total) : '₹0'}</b></td><td>${effPct(x.total, a)}</td></tr>`; }).join('');
    return `<div class="scroll"><table><thead><tr><th>${t.key === 'rent' || t.key === 'education' ? 'Payment' : r.per === 'transaction' ? 'Payment' : `Total in a ${r.per === 'cycle' ? 'cycle' : 'month'}`}</th><th>Fee</th><th>GST ${gstPct}%</th><th>You pay extra</th><th>Extra as % of payment</th></tr></thead><tbody>${rows}</tbody></table></div>`;
  };
  const compareTable = (t, amount, mark = null) => {
    const list = banksFor(t).map((b) => ({ b, x: feeFor(b.fees[t.key], amount, gstPct) })).sort((p, q) => p.x.total - q.x.total || p.b.name.localeCompare(q.b.name));
    return `<div class="scroll"><table><thead><tr><th>Bank</th><th>Rule</th><th>Extra on ${inr(amount)} (incl. GST)</th></tr></thead><tbody>${list.map(({ b, x }) => `<tr${mark === b.bank ? ' class="hl"' : ''}><td><a href="${href(pairUrl(b, t))}">${esc(b.name)}</a></td><td>${esc(short(b.fees[t.key]))}</td><td><b>${x.total ? inr2(x.total) : '₹0'}</b></td></tr>`).join('')}</tbody></table></div>`;
  };
  const missing = (t) => banks.filter((b) => !b.fees[t.key]);

  const TIPS = {
    rent: ['Check whether your card earns rewards on rent before you pay. Many cards give none, so the fee is a straight cost.', 'Rent apps often add their own convenience fee on top of the bank\'s charge.', 'Compare the fee with what the extra days of interest-free credit are worth to you.'],
    utility: ['The limit counts all utility bills in the month or billing cycle together, so one big bill can push you over.', 'At most banks the 1% then applies to the whole amount, so going ₹1 over the limit can cost several hundred rupees.', 'Splitting bills across cards from different banks can keep each card under its limit.'],
    education: ['Pay on the school or college\'s own website or at its card machine where you can. The fee is for payments through third-party apps.', 'Ask the school whether it adds its own card surcharge as well.'],
    fuel: ['This fee is separate from the fuel surcharge that petrol pumps add, which many fuel cards refund up to a limit.', 'Where the limit is per billing cycle, the fee applies to the whole cycle\'s fuel spend once you pass it.'],
    wallet: ['Keeping wallet loads under the limit avoids the fee completely.', 'Most cards give no rewards on wallet loads, so the fee is rarely worth paying.'],
    gaming: ['Keeping gaming spends under the limit avoids the fee completely at banks that use one.', 'Most cards give no rewards on online gaming.'],
  };

  const pages = [];
  const add = (rel, fn) => pages.push([rel, fn]);
  const crumbsBase = [{ name: 'Credit cards', url: '/credit-cards/' }, { name: 'Card charges', url: FEES_HUB }];

  // ---------- hub ----------
  add(`${FEES_HUB.slice(1)}index.html`, () => {
    const qa = [
      ['Is there a charge for paying rent by credit card?', `Yes, at most banks. ${banksFor(types[0]).map((b) => `${b.short}: ${short(b.fees.rent)}`).join('; ')}. GST of ${gstPct}% is added to the fee.`],
      ['Do banks charge for paying electricity and other utility bills by credit card?', `Usually only above a limit. ${banksFor(types[1]).map((b) => `${b.short}: ${short(b.fees.utility)}`).join('; ')}.`],
      ['Is GST charged on these fees?', `Yes. GST of ${gstPct}% is added to every fee, and the calculators here include it.`],
      ['Which banks are listed?', `${banks.map((b) => b.name).join(', ')}. More banks will be added as we check their terms.`],
    ];
    return layout({
      title: `Credit Card Charges ${year}: Rent, Utility, Fuel, Wallet Fees by Bank`,
      desc: `What HDFC, SBI Card, Axis, ICICI and other banks charge on rent, utility bills, school fees, fuel, wallet loads and gaming paid by credit card, with a calculator. Updated ${month}.`,
      url: FEES_HUB,
      crumbs: crumbsBase,
      jsonld: [faqLd(qa)],
      updated,
      body: `<h1>Credit card charges on rent, bills, fees and fuel</h1>
<p class="lead">Most banks now add a fee when you use a credit card for rent, large utility bills, school fees through apps, big fuel spends, wallet loads or online gaming. Enter an amount to see what each bank would charge, GST included.</p>
${widget()}
<p class="note-line">${NOTE}</p>
<h2>Charges by bank at a glance</h2>
<div class="scroll"><table><thead><tr><th>Bank</th>${types.map((t) => `<th><a href="${href(typeUrl(t))}">${esc(t.name)}</a></th>`).join('')}</tr></thead><tbody>${banks.map((b) => `<tr><th scope="row"><a href="${href(bankUrl(b))}">${esc(b.name)}</a></th>${types.map((t) => `<td>${b.fees[t.key] ? `<a href="${href(pairUrl(b, t))}">${esc(short(b.fees[t.key]))}</a>` : '<span class="small">Not listed</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p class="small">Plus ${gstPct}% GST on every fee. "Not listed" means we haven't confirmed a fee for that bank yet, not that there is none.</p>
<h2>Charges by payment type</h2>
<div class="grid">${types.map((t) => `<a class="tcard" href="${href(typeUrl(t))}"><b>${esc(t.name)} charges</b><span class="d">${banksFor(t).length} banks compared, with a calculator.</span><span class="go">See ${esc(t.name.toLowerCase())} charges</span></a>`).join('\n')}</div>
<h2>Charges by bank</h2>
<p class="chips">${banks.map((b) => `<a href="${href(bankUrl(b))}">${esc(b.name)}</a>`).join('')}</p>
<h2>Frequently asked questions</h2>
${faqHtml(qa)}`,
    });
  });

  // ---------- one page per fee type ----------
  for (const t of types) {
    const list = banksFor(t);
    if (!list.length) continue;
    const amt = t.default;
    const ranked = list.map((b) => ({ b, x: feeFor(b.fees[t.key], amt, gstPct) })).sort((p, q) => p.x.total - q.x.total);
    const qa = [
      [`Which credit card has the lowest ${t.noun} charges?`, `On ${inr(amt)}, the lowest of the banks we list is ${ranked[0].b.name} at ${ranked[0].x.total ? inr2(ranked[0].x.total) : 'no fee'}, and the highest is ${ranked.at(-1).b.name} at ${inr2(ranked.at(-1).x.total)}, GST included. The order changes with the amount, so try yours in the calculator.`],
      ...list.slice(0, 4).map((b) => [`What does ${b.name} charge on ${t.noun}?`, sentence(b, t)]),
      ['Is GST added to the fee?', `Yes, ${gstPct}% GST is added to the fee. The figures on this page include it.`],
    ];
    add(`${typeUrl(t).slice(1)}index.html`, () => layout({
      title: `Credit Card ${t.title} Charges ${year}: All Banks + Calculator`,
      desc: `${t.name} charges on credit cards at ${list.map((b) => b.short).join(', ')}: the rule at each bank, the fee with GST on your amount, and how to keep it down. Updated ${month}.`,
      url: typeUrl(t),
      crumbs: [...crumbsBase, { name: t.name, url: typeUrl(t) }],
      jsonld: [faqLd(qa)],
      updated,
      body: `<h1>Credit card ${esc(t.name.toLowerCase())} charges</h1>
<p class="lead">On ${inr(amt)} of ${esc(t.noun)}, the extra you pay ranges from <b>${ranked[0].x.total ? inr2(ranked[0].x.total) : '₹0'}</b> at ${esc(ranked[0].b.name)} to <b>${inr2(ranked.at(-1).x.total)}</b> at ${esc(ranked.at(-1).b.name)}, GST included. Enter your own amount below.</p>
${widget({ type: t })}
<h2>${esc(t.name)} charges at each bank</h2>
${compareTable(t, amt)}
<p class="small">Plus ${gstPct}% GST, included in the figures.${missing(t).length ? ` We haven't confirmed a ${esc(t.noun)} fee for ${missing(t).map((b) => esc(b.name)).join(', ')} yet.` : ''}</p>
${list.map((b) => `<h3><a href="${href(pairUrl(b, t))}">${esc(b.name)}</a></h3><p>${esc(sentence(b, t))}${extras(b.fees[t.key]).map((e) => ` ${esc(e)}`).join('')}</p>`).join('\n')}
<h2>How to keep the fee down</h2>
<ul>${TIPS[t.key].map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p class="note-line">${NOTE}</p>
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
<h2>Other card charges</h2>
<p class="chips">${types.filter((o) => o !== t).map((o) => `<a href="${href(typeUrl(o))}">${esc(o.name)}</a>`).join('')}<a href="${href(FEES_HUB)}">All charges</a></p>`,
    }));
  }

  // ---------- one page per bank, and per bank and fee type ----------
  for (const b of banks) {
    const ts = typesFor(b);
    const qa = [
      ...ts.map((t) => [`What does ${b.name} charge on ${t.noun} paid by credit card?`, sentence(b, t)]),
      ['Is GST added?', `Yes, ${gstPct}% GST is added to each fee.`],
    ];
    add(`${bankUrl(b).slice(1)}index.html`, () => layout({
      title: `${brand(b)} Charges ${year}: Rent, Utility & More + Calculator`,
      desc: `${b.name} credit card charges on ${ts.map((t) => t.noun).join(', ')}: the rule, worked examples with GST, and a calculator. Updated ${month}.`,
      url: bankUrl(b),
      crumbs: [...crumbsBase, { name: b.short, url: bankUrl(b) }],
      jsonld: [faqLd(qa)],
      updated: b.retrievedOn,
      body: `<div class="h1row">${avatar(b.short, b.bank)}<h1>${esc(b.name)} credit card charges</h1></div>
<p class="lead">What ${esc(b.name)} adds when you use its credit card for ${esc(ts.map((t) => t.noun).join(', '))}.${dated(b) ? ` Based on its card terms dated ${fmtDate(b.termsDate)}.` : ''}</p>
${widget({ bank: b })}
<div class="scroll"><table><thead><tr><th>Payment type</th><th>Charge</th><th>Example</th></tr></thead><tbody>${ts.map((t) => { const x = feeFor(b.fees[t.key], t.default, gstPct); return `<tr><th scope="row"><a href="${href(pairUrl(b, t))}">${esc(t.name)}</a></th><td>${esc(short(b.fees[t.key]))}</td><td>${inr(t.default)} → ${x.total ? `${inr2(x.total)} extra` : 'no fee'}</td></tr>`; }).join('')}</tbody></table></div>
<p class="small">Plus ${gstPct}% GST on each fee, included in the examples.</p>
${ts.map((t) => `<h2>${esc(t.name)}</h2><p>${esc(sentence(b, t))}${extras(b.fees[t.key]).map((e) => ` ${esc(e)}`).join('')}</p>`).join('\n')}
<p class="note-line">${NOTE}</p>
<p class="ctas"><a class="btn-lg primary" href="${href(cardsUrl(b))}">See ${esc(b.short)} credit cards</a><a class="btn-lg ghost" href="${href(FEES_HUB)}">Compare all banks</a></p>
<h2>Frequently asked questions</h2>
${faqHtml(qa)}`,
    }));

    for (const t of ts) {
      const r = b.fees[t.key];
      const x = feeFor(r, t.default, gstPct);
      const others = banksFor(t).filter((o) => o !== b);
      const qa = [
        [`What is the ${brand(b)} charge on ${t.noun}?`, sentence(b, t)],
        [`How much is the fee on ${inr(t.default)}?`, x.total ? `${inr2(x.fee)} plus ${inr2(x.gst)} GST, so ${inr2(x.total)} in all.` : `There is no fee on ${inr(t.default)}.`],
        ...extras(r).slice(0, 1).map((e) => [`Anything else to know about the ${b.short} ${t.noun} charge?`, e]),
        ...(others.length ? [[`Is ${b.short} cheaper than other banks for ${t.noun}?`, `On ${inr(t.default)}: ${[b, ...others].map((o) => `${o.short} ${inr2(feeFor(o.fees[t.key], t.default, gstPct).total)}`).join(', ')}, GST included.`]] : []),
      ];
      add(`${pairUrl(b, t).slice(1)}index.html`, () => layout({
        title: `${brand(b)} ${t.title} Charges ${year} + Fee Calculator`,
        desc: `${sentence(b, t)} Work out the fee and GST on your amount, with examples. Updated ${month}.`.slice(0, 300),
        url: pairUrl(b, t),
        crumbs: [...crumbsBase, { name: b.short, url: bankUrl(b) }, { name: t.name, url: pairUrl(b, t) }],
        jsonld: [faqLd(qa)],
        updated: b.retrievedOn,
        body: `<div class="h1row">${avatar(b.short, b.bank)}<h1>${esc(brand(b))} ${esc(t.title.toLowerCase())} charges</h1></div>
<p class="lead"><b>${esc(short(r))}</b>, plus ${gstPct}% GST. ${esc(sentence(b, t))}</p>
${widget({ type: t, bank: b })}
<h2>Examples</h2>
${exampleTable(b, t)}
${extras(r).length ? `<h2>Exceptions</h2><ul>${extras(r).map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}
${others.length ? `<h2>${esc(b.short)} against other banks</h2>${compareTable(t, t.default, b.bank)}` : ''}
<h2>How to keep the fee down</h2>
<ul>${TIPS[t.key].map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
<p class="note-line">${NOTE}${dated(b) ? ` Based on ${esc(b.name)}'s card terms dated ${fmtDate(b.termsDate)}.` : ''}</p>
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
<p class="chips"><a href="${href(bankUrl(b))}">All ${esc(b.short)} card charges</a><a href="${href(typeUrl(t))}">${esc(t.name)} charges at all banks</a><a href="${href(cardsUrl(b))}">${esc(b.short)} credit cards</a></p>`,
      }));
    }
  }

  return {
    footerLinks: () => [[FEES_HUB, 'Credit card charges by bank'], ...types.map((t) => [typeUrl(t), `${t.name} charges`])],
    linkForIssuer: (slug) => {
      const b = banks.find((x) => x.bank === slug);
      return b ? `<p class="note-line">Paying rent, bills or fees with a ${esc(b.short)} card? See <a href="${href(bankUrl(b))}">${esc(b.name)} credit card charges</a> and work out the fee on your amount.</p>` : '';
    },
    writeAll: () => { for (const [rel, fn] of pages) write(rel, fn()); },
  };
}

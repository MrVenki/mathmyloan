import test from 'node:test';
import assert from 'node:assert/strict';
import { publishable } from '../src/data.js';
import { emi, schedule, yearly, maxEmiFor, balanceTransfer, flatEmi, flatToReducing, ltvFor, maxLoanForValue, stampDuty, calendarYearly, monthLabel } from '../src/math.js';
import fs from 'node:fs';

const NOW = Date.parse('2026-11-10');
const good = { rateFrom: 8.5, sourceUrl: 'https://bank.example/x', retrievedOn: '2026-11-01' };

test('only sourced, fresh, numeric, unreviewed rates are published', () => {
  assert.ok(publishable(good, 90, NOW).ok);
  assert.ok(!publishable({ ...good, sourceUrl: 'http://bank.example' }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, sourceUrl: undefined }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, retrievedOn: '2026-05-01' }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, retrievedOn: undefined }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, rateFrom: 0 }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, rateFrom: 85 }, 90, NOW).ok);
  assert.ok(!publishable({ ...good, review: true }, 90, NOW).ok);
});

test('schedule repays the principal and its interest matches EMI x months', () => {
  const rows = schedule(5_000_000, 8.5, 20);
  assert.equal(rows.length, 240);
  assert.ok(Math.abs(rows.reduce((a, r) => a + r.principal, 0) - 5_000_000) < 1);
  const interest = rows.reduce((a, r) => a + r.interest, 0);
  assert.ok(Math.abs(interest - (emi(5_000_000, 8.5, 20) * 240 - 5_000_000)) < 5);
  assert.ok(rows.at(-1).balance < 1);
  const years = yearly(rows);
  assert.equal(years.length, 20);
  assert.ok(Math.abs(years[0].interest + years[0].principal - years[0].paid) < 1e-6);
});

test('extra payments finish the loan sooner and cost less interest', () => {
  const base = schedule(5_000_000, 8.5, 20);
  const extra = schedule(5_000_000, 8.5, 20, 5000, 100000);
  assert.ok(extra.length < base.length);
  const sum = (rows) => rows.reduce((a, r) => a + r.interest, 0);
  assert.ok(sum(extra) < sum(base));
  assert.ok(Math.abs(extra.reduce((a, r) => a + r.principal, 0) - 5_000_000) < 1);
});

test('a one-time lump sum shortens the loan and is applied in its month', () => {
  const base = schedule(5_000_000, 8.5, 20);
  const lump = schedule(5_000_000, 8.5, 20, 0, 0, 500_000, 24);
  assert.ok(lump.length < base.length);
  assert.ok(lump[23].principal > 500_000);
  assert.ok(Math.abs(lump[22].principal - base[22].principal) < 1e-6);
});

test('eligibility and balance transfer helpers', () => {
  assert.equal(maxEmiFor(100_000, 10_000, 50), 40_000);
  assert.equal(maxEmiFor(20_000, 15_000, 50), 0);
  const bt = balanceTransfer(4_000_000, 9.5, 8.5, 15, 10_000);
  assert.ok(bt.monthly > 0 && bt.net > 0);
  assert.equal(bt.breakEvenMonths, Math.ceil(10_000 / bt.monthly));
  assert.ok(Math.abs(bt.net - (bt.monthly * 180 - 10_000)) < 1e-6);
  assert.equal(balanceTransfer(4_000_000, 8.5, 9, 15, 0).breakEvenMonths, null);
});

test('flat rate converts to a higher reducing rate with the same EMI', () => {
  // ₹1 lakh at 10% flat for 1 year: EMI 9,166.67, equivalent to about 17.97% reducing.
  assert.ok(Math.abs(flatEmi(100000, 10, 1) - 9166.67) < 0.01);
  const r = flatToReducing(10, 1);
  assert.ok(Math.abs(emi(100000, r, 1) - flatEmi(100000, 10, 1)) < 0.01);
  assert.ok(r > 17.8 && r < 18.1);
  assert.equal(flatToReducing(0, 3), 0);
});

test('loan-to-value slabs', () => {
  assert.equal(ltvFor(2_500_000), 0.9);
  assert.equal(ltvFor(5_000_000), 0.8);
  assert.equal(ltvFor(9_000_000), 0.75);
});

test('zero-rate loans split evenly', () => {
  const rows = schedule(1_200_000, 0, 10);
  assert.equal(rows.length, 120);
  assert.ok(Math.abs(rows[0].principal - 10000) < 1e-9);
});

test('EMI helper is correct', () => {
  assert.ok(Math.abs(emi(5_000_000, 8.5, 20) - 43391) < 1);
});

test('stamp duty: official rates give the expected totals', () => {
  const sd = JSON.parse(fs.readFileSync(new URL('../data/stampduty.json', import.meta.url), 'utf8')).states;
  const st = (slug) => sd.find((s) => s.slug === slug);
  // Delhi, ₹50 lakh: man 6% + 1% + ₹100; woman 4% + 1% + ₹100
  const dl = st('delhi').areas[0];
  assert.equal(stampDuty(dl, 5e6, 'man').total, 300000 + 50000 + 100);
  assert.equal(stampDuty(dl, 5e6, 'woman').total, 200000 + 50000 + 100);
  // Maharashtra corporation, ₹50 lakh: 5% duty, registration capped at ₹30,000; women 4%
  const mh = st('maharashtra').areas.find((a) => a.id === 'corporation');
  assert.equal(stampDuty(mh, 5e6).duty, 250000);
  assert.equal(stampDuty(mh, 5e6).registration, 30000);
  assert.equal(stampDuty(mh, 5e6, 'woman').duty, 200000);
  // Registration below the cap: ₹100 + ₹10 per ₹1,000 above ₹10,000, part-thousands rounded up
  assert.equal(stampDuty(mh, 1500500).registration, 15010);
  assert.equal(stampDuty(mh, 5000).registration, 100);
  // Telangana: 7.5% in both kinds of area, no women's concession
  for (const a of st('telangana').areas) {
    assert.equal(stampDuty(a, 4e6).total, 300000);
    assert.equal(stampDuty(a, 4e6, 'woman').total, 300000);
  }
  for (const s of sd) {
    assert.ok(s.sources.length && s.sources.every((x) => x.url.startsWith('https://')), `${s.slug} needs https sources`);
    assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(s.retrievedOn), `${s.slug} needs a check date`);
  }
});

test('LTV slabs cap the loan on a property value', () => {
  assert.equal(maxLoanForValue(3e6), 2.7e6);
  assert.equal(maxLoanForValue(3.5e6), 3e6);
  assert.equal(maxLoanForValue(5e6), 4e6);
  assert.equal(maxLoanForValue(1e7), 7.5e6);
  assert.equal(maxLoanForValue(2e7), 1.5e7);
});

test('core loan types compare at least 10 banks, newer types at least 4', () => {
  const products = JSON.parse(fs.readFileSync(new URL('../data/products.json', import.meta.url), 'utf8'));
  const loans = JSON.parse(fs.readFileSync(new URL('../data/loans.json', import.meta.url), 'utf8'));
  for (const loan of loans) {
    const banks = new Set(products.filter((p) => p.loan === loan.slug && !p.review).map((p) => p.bank));
    const min = loan.core ? 10 : 4;
    assert.ok(banks.size >= min, `${loan.slug} has only ${banks.size} banks (needs ${min})`);
  }
});

test('schedules use calendar dates from the first EMI month', () => {
  const rows = schedule(5e6, 8.5, 20);
  assert.equal(monthLabel(1, '2026-11-03'), '2026-Nov');
  assert.equal(monthLabel(3, '2026-11-03'), '2027-Jan');
  const ys = calendarYearly(rows, '2026-11-03');
  assert.deepEqual([ys[0].year, ys[0].months, ys[1].year, ys[1].months], [2026, 2, 2027, 12]);
  assert.equal(ys.at(-1).year, 2046);
  assert.equal(ys.reduce((a, y) => a + y.months, 0), rows.length);
  assert.ok(Math.abs(ys.reduce((a, y) => a + y.principal, 0) - 5e6) < 1);
});

test('loan against FD lists margins from official pages', () => {
  const fd = JSON.parse(fs.readFileSync(new URL('../data/fdloans.json', import.meta.url), 'utf8')).banks;
  assert.ok(fd.length >= 4);
  for (const b of fd) {
    assert.ok(b.sourceUrl.startsWith('https://'), `${b.bank} needs an https source`);
    assert.ok(Number.isFinite(b.margin) && b.margin > 0 && b.margin < 5, `${b.bank} margin`);
  }
});

import { publishableCard, CARD_CATEGORIES } from '../src/data.js';
import { cardPayoff, minimumDue, cardValue } from '../src/math.js';

test('only sourced, fresh cards with real fees are published', () => {
  const card = { slug: 'x-card', name: 'X Card', issuer: 'hdfc-bank', joiningFee: 500, annualFee: 500, sourceUrl: 'https://bank.example/x', retrievedOn: '2026-11-01' };
  assert.ok(publishableCard(card, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, sourceUrl: 'http://bank.example' }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, retrievedOn: '2026-05-01' }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, annualFee: undefined }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, review: true }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, categories: ['made-up'] }, 90, NOW).ok);
  assert.ok(publishableCard({ ...card, categories: CARD_CATEGORIES }, 90, NOW).ok);
  assert.ok(publishableCard({ ...card, transfer: { only: 'Store vouchers' } }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, transfer: { only: '' } }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, applyUrl: 'http://bank.example' }, 90, NOW).ok);
});

test('every card in cards.json has a known issuer and passes the shape checks', () => {
  const raw = JSON.parse(fs.readFileSync(new URL('../data/cards.json', import.meta.url), 'utf8'));
  const issuers = new Set(raw.issuers.map((i) => i.slug));
  const seen = new Set();
  for (const c of raw.cards) {
    assert.ok(issuers.has(c.issuer), `unknown issuer ${c.issuer}`);
    assert.ok(!seen.has(`${c.issuer}/${c.slug}`), `duplicate card ${c.slug}`);
    seen.add(`${c.issuer}/${c.slug}`);
    const bad = publishableCard(c, 100000, NOW).reasons.filter((r) => !/older than|held for review/.test(r));
    assert.deepEqual(bad, [], `${c.slug}: ${bad.join(', ')}`);
  }
});

test('card payoff: minimum due takes far longer and costs more than a fixed payment', () => {
  const min = cardPayoff(50_000, 3.5, 18, (due) => minimumDue(due, 5, 200));
  const fixed = cardPayoff(50_000, 3.5, 18, () => 5000);
  assert.ok(min && fixed);
  assert.ok(min.months > fixed.months);
  assert.ok(min.interest > fixed.interest);
  assert.ok(Math.abs(min.paid - (50_000 + min.interest + min.gst)) < 1);
  assert.ok(Math.abs(fixed.gst - fixed.interest * 0.18) < 1e-6);
  // A payment below the monthly interest never clears the balance.
  assert.equal(cardPayoff(50_000, 3.5, 18, () => 1000), null);
  assert.equal(minimumDue(1000, 5, 200), 200);
  assert.equal(minimumDue(100, 5, 200), 100);
});

test('card value nets the fee with GST unless the spend waives it', () => {
  const v = cardValue(30_000, 1, 500, 0, 18);
  assert.equal(v.earned, 3600);
  assert.ok(Math.abs(v.fee - 590) < 1e-9);
  assert.ok(Math.abs(v.net - 3010) < 1e-9);
  assert.equal(cardValue(30_000, 1, 500, 300_000, 18).fee, 0);
  assert.ok(Math.abs(cardValue(30_000, 1, 500, 0, 18).breakEvenMonthly - 590 / 0.12) < 1e-9);
});

import { scoreCard, strength, bestFor, PRIORITY_KEYS } from '../src/finder.js';

test('card finder weights the first priority most and scores out of 100', () => {
  const free = { name: 'Free', joiningFee: 0, annualFee: 0, forexMarkupPct: 3.5, features: { cashback: 0.2 } };
  const travel = { name: 'Travel', joiningFee: 999, annualFee: 999, forexMarkupPct: 0, lounge: '2 a year', features: { cashback: 1 } };
  assert.equal(scoreCard(free, ['nofee']), 100);
  assert.ok(scoreCard(free, ['nofee', 'forex']) > scoreCard(travel, ['nofee', 'forex']));
  assert.ok(scoreCard(travel, ['forex', 'nofee']) > scoreCard(free, ['forex', 'nofee']));
  assert.equal(strength(travel, 'travel'), 0.6);
  assert.deepEqual(bestFor([free, travel], 'cashback').map((c) => c.name), ['Travel']);
  assert.equal(scoreCard(free, []), 0);
  assert.equal(PRIORITY_KEYS.length, 18);
  for (const k of ['insurance', 'education', 'govt', 'upi', 'rail']) assert.ok(PRIORITY_KEYS.includes(k));
  // Cards whose fees are not stated sort after cards with known fees.
  const unknown = { name: 'Unknown', joiningFee: null, annualFee: null, features: { cashback: 1 } };
  assert.deepEqual(bestFor([unknown, travel], 'cashback').map((c) => c.name), ['Travel', 'Unknown']);
  assert.equal(strength(unknown, 'nofee'), 0.1);
});

test('cards with unknown or out-of-range finder features are not published', () => {
  const card = { slug: 'x-card', name: 'X Card', issuer: 'hdfc-bank', joiningFee: 500, annualFee: 500, sourceUrl: 'https://bank.example/x', retrievedOn: '2026-11-01' };
  assert.ok(publishableCard({ ...card, features: { cashback: 1 } }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, features: { magic: 1 } }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, features: { cashback: 2 } }, 90, NOW).ok);
});

test('cards from comparison sites need a named source, and fees may be not stated', () => {
  const card = { slug: 'y-card', name: 'Y Card', issuer: 'sbi-card', joiningFee: null, annualFee: null, sourceUrl: 'https://www.bankbazaar.com/x.html', retrievedOn: '2026-11-01' };
  assert.ok(!publishableCard({ ...card, sourceType: 'comparison' }, 90, NOW).ok);
  assert.ok(publishableCard({ ...card, sourceType: 'comparison', sourceName: 'BankBazaar' }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, sourceType: 'rumour', sourceName: 'X' }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, sourceType: 'official', joiningFee: -1 }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, sourceType: 'official', officialUrl: 'http://bank.example' }, 90, NOW).ok);
  assert.ok(!publishableCard({ ...card, sourceType: 'official', rewardBullets: 'not a list' }, 90, NOW).ok);
});

const allCards = () => JSON.parse(fs.readFileSync(new URL('../data/cards.json', import.meta.url), 'utf8')).cards;

test('no two cards share a name, even under different issuers', () => {
  // Same normalising as norm() in scripts/cards/build_cards.py.
  const norm = (s) => s.toLowerCase().replaceAll('+', ' plus ').replace(/\b(bank|credit|card|the|ltd)\b/g, ' ').replace(/[^a-z0-9]/g, '');
  const seen = new Map();
  for (const c of allCards()) {
    const key = norm(c.name);
    assert.ok(!seen.has(key), `${c.issuer}/${c.slug} repeats ${seen.get(key)}: keep one and redirect the other in data/redirects.json`);
    seen.set(key, `${c.issuer}/${c.slug}`);
  }
});

test('South Indian Bank SBI cards keep the fees and markup merged from their two old entries', () => {
  const want = {
    'south-indian-bank-simplysave-sbi-card': { annualFee: 499, waiverSpend: 100000, forexMarkupPct: 3.5 },
    'south-indian-bank-sbi-platinum-card': { annualFee: 2999, forexMarkupPct: 3.5 },
  };
  // A card that is later withdrawn has nothing to check.
  for (const c of allCards().filter((x) => want[x.slug])) {
    for (const [k, v] of Object.entries(want[c.slug])) assert.equal(c[k], v, `${c.slug} ${k}`);
  }
});

test('fee waiver amounts use Indian digit grouping', () => {
  for (const c of allCards().filter((x) => x.feeWaiver)) {
    for (const [, n] of c.feeWaiver.matchAll(/₹([\d,]*\d)/g)) assert.equal(n, Number(n.replaceAll(',', '')).toLocaleString('en-IN'), `${c.slug}: ${c.feeWaiver}`);
    if (c.generated && c.waiverSpend) assert.ok(c.feeWaiver.includes(`₹${c.waiverSpend.toLocaleString('en-IN')} `), `${c.slug}: waiver text does not match waiverSpend`);
  }
});

import { openCards, goodTransfer, feeFrom, ratingOf, feeSum } from '../src/finder.js';

test('finder picks leave out cards with a status and keep the order of the rest', () => {
  const cards = allCards();
  assert.ok(cards.some((c) => c.status));
  // The same sort as the finder in src/client.js, before its cut to five.
  const rank = (list, picks) => list.map((c) => ({ c, s: scoreCard(c, picks) }))
    .sort((a, b) => b.s - a.s || ratingOf(b.c) - ratingOf(a.c) || feeSum(a.c) - feeSum(b.c)).map((x) => x.c);
  const slugs = (l) => l.map((c) => c.slug);
  const picks = PRIORITY_KEYS.flatMap((a) => [[a], ...PRIORITY_KEYS.filter((b) => b !== a).map((b) => [a, b])]);
  assert.equal(picks.length, 18 * 18);
  for (const p of picks) {
    const now = rank(openCards(cards), p);
    assert.ok(now.slice(0, 5).every((c) => !c.status), p.join());
    assert.deepEqual(slugs(now), slugs(rank(cards, p).filter((c) => !c.status)), p.join());
  }
  for (const k of PRIORITY_KEYS) assert.ok(bestFor(cards, k, 50).every((c) => !c.status), k);
});

test('only a points transfer at a fair rate counts', () => {
  const t = { programme: 'P', partners: ['A'] };
  assert.equal(goodTransfer({ transfer: t }), true);
  for (const transfer of [undefined, { direct: 'A' }, { only: 'vouchers' }, { ...t, lowValue: true }]) assert.equal(goodTransfer({ transfer }), false);
  const card = { joiningFee: 500, annualFee: 500, baseRewardPct: 1, transfer: t };
  assert.ok(ratingOf(card) > ratingOf({ ...card, transfer: { ...t, lowValue: true } }));
});

test('a fee that starts after some free years is checked and worded', () => {
  assert.equal(feeFrom({ annualFee: 499, feeFreeYears: 4 }), ' from year 5');
  assert.equal(feeFrom({ annualFee: 499 }), '');
  const card = { slug: 'x-card', name: 'X Card', issuer: 'hdfc-bank', joiningFee: 0, annualFee: 499, sourceUrl: 'https://bank.example/x', retrievedOn: '2026-11-01' };
  const ok = (x) => publishableCard({ ...card, ...x }, 90, NOW).ok;
  assert.ok(ok({}) && ok({ feeFreeYears: 1 }) && ok({ feeFreeYears: 10 }));
  for (const feeFreeYears of [0, 11, 1.5, -1, '4', true]) assert.ok(!ok({ feeFreeYears }), String(feeFreeYears));
  assert.ok(!ok({ feeFreeYears: 4, annualFee: 0 }) && !ok({ feeFreeYears: 4, annualFee: null }));
});

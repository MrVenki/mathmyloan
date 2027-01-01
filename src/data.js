import { FEATURE_KEYS } from './finder.js';
import fs from 'node:fs';
import path from 'node:path';

export const ROOT = path.resolve(import.meta.dirname, '..');
export const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));

const DAY = 86_400_000;

// A rate is published only when it has an official https source, a real check date that is
// not stale, a numeric starting rate, and has not been held back for human review.
export function publishable(p, maxAgeDays, now = Date.now()) {
  const reasons = [];
  if (!/^https:\/\//.test(p.sourceUrl ?? '')) reasons.push('no https source');
  const t = Date.parse(p.retrievedOn ?? '');
  if (Number.isNaN(t)) reasons.push('no check date');
  else if (now - t > maxAgeDays * DAY) reasons.push(`older than ${maxAgeDays} days`);
  if (!Number.isFinite(p.rateFrom) || p.rateFrom <= 0 || p.rateFrom > 40) reasons.push('bad rate');
  if (p.review) reasons.push('held for review');
  return { ok: reasons.length === 0, reasons };
}

export function loadData(cfg, now = Date.now()) {
  const loans = readJson('data/loans.json');
  const banks = readJson('data/banks.json');
  const bankBySlug = new Map(banks.map((b) => [b.slug, b]));
  const loanBySlug = new Map(loans.map((l) => [l.slug, l]));
  const products = [];
  for (const p of readJson('data/products.json')) {
    const bank = bankBySlug.get(p.bank);
    const loan = loanBySlug.get(p.loan);
    if (!bank || !loan) {
      console.warn(`[data] skipping unknown bank/loan: ${p.bank} / ${p.loan}`);
      continue;
    }
    const v = publishable(p, cfg.maxAgeDays, now);
    if (!v.ok) {
      console.warn(`[data] hidden ${p.bank} ${p.loan}: ${v.reasons.join(', ')}`);
      continue;
    }
    products.push({ ...p, bankInfo: bank, loanInfo: loan });
  }
  return { loans, banks, products };
}

// Credit card categories. "lifetime-free" is also given automatically to any card with no joining or annual fee.
// "lounge-access" is given automatically to any card whose lounge perk includes airport lounge visits.
export const CARD_CATEGORIES = ['lifetime-free', 'cashback', 'rewards', 'travel', 'lounge-access', 'fuel', 'shopping', 'premium'];
export const hasAirportLounge = (c) => !!c.lounge && /airport|international|domestic|priority pass/i.test(c.lounge) && !/railway|voucher or/i.test(c.lounge);

// A credit card is published with an https source, a fresh check date, and not held back for review.
// The source is the issuer's own page ("official") or, where that can't be read, a named comparison
// site ("comparison"), and the card page says which. Fees may be null when no source states them.
export function publishableCard(c, maxAgeDays, now = Date.now()) {
  const reasons = [];
  if (!/^[a-z0-9-]+$/.test(c.slug ?? '')) reasons.push('bad slug');
  if (!c.name) reasons.push('no name');
  if (!/^https:\/\//.test(c.sourceUrl ?? '')) reasons.push('no https source');
  const t = Date.parse(c.retrievedOn ?? '');
  if (Number.isNaN(t)) reasons.push('no check date');
  else if (now - t > maxAgeDays * DAY) reasons.push(`older than ${maxAgeDays} days`);
  for (const k of ['joiningFee', 'annualFee']) if (c[k] != null && (!Number.isFinite(c[k]) || c[k] < 0 || c[k] > 500000)) reasons.push(`bad ${k}`);
  for (const k of ['joiningFee', 'annualFee']) if (c[k] === undefined) reasons.push(`no ${k} (use null when not stated)`);
  if (c.sourceType != null && !['official', 'comparison'].includes(c.sourceType)) reasons.push('bad sourceType');
  if (c.sourceType === 'comparison' && !c.sourceName) reasons.push('comparison source needs a name');
  if (c.baseReward != null && typeof c.baseReward !== 'string') reasons.push('bad baseReward');
  for (const k of ['officialUrl', 'extraSource', 'exclusionsSource']) if (c[k] != null && !/^https:\/\//.test(c[k])) reasons.push(`${k} must be https`);
  for (const k of ['rewardBullets', 'exclusions', 'highlights', 'perks', 'eligibility', 'cons']) if (c[k] != null && (!Array.isArray(c[k]) || c[k].some((x) => typeof x !== 'string'))) reasons.push(`${k} must be a list of text`);
  for (const k of ['interestMonthlyPct', 'forexMarkupPct', 'rewardRatePct', 'baseRewardPct']) if (c[k] != null && (!Number.isFinite(c[k]) || c[k] < 0 || c[k] > 10)) reasons.push(`bad ${k}`);
  if (c.rewardRates != null && (!Array.isArray(c.rewardRates) || c.rewardRates.some((r) => typeof r?.text !== 'string' || typeof r.label !== 'string' || !Number.isFinite(r.pct) || r.pct <= 0 || r.pct > 40))) reasons.push('bad rewardRates');
  if (c.pointValue != null && (!Number.isFinite(c.pointValue) || c.pointValue <= 0 || c.pointValue > 5)) reasons.push('bad pointValue');
  if (c.waiverSpend != null && (!Number.isFinite(c.waiverSpend) || c.waiverSpend < 0)) reasons.push('bad waiverSpend');
  if (c.feeFreeYears != null && !(Number.isInteger(c.feeFreeYears) && c.feeFreeYears >= 1 && c.feeFreeYears <= 10 && c.annualFee > 0)) reasons.push('bad feeFreeYears');
  if (c.applyUrl != null && !/^https:\/\//.test(c.applyUrl)) reasons.push('applyUrl must be https');
  if ((c.categories ?? []).some((x) => !CARD_CATEGORIES.includes(x))) reasons.push('unknown category');
  for (const [k, v] of Object.entries(c.features ?? {})) if (!FEATURE_KEYS.includes(k) || !Number.isFinite(v) || v < 0 || v > 1) reasons.push(`bad feature ${k}`);
  if (c.transfer != null && !(typeof c.transfer.direct === 'string' || (typeof c.transfer.only === 'string' && c.transfer.only) || (typeof c.transfer.programme === 'string' && Array.isArray(c.transfer.partners) && c.transfer.partners.length))) reasons.push('bad transfer');
  if (c.review) reasons.push('held for review');
  return { ok: reasons.length === 0, reasons };
}

export function loadCards(cfg, now = Date.now()) {
  let raw;
  try {
    raw = readJson('data/cards.json');
  } catch {
    return { issuers: [], cards: [] };
  }
  const issuers = raw.issuers ?? [];
  const bySlug = new Map(issuers.map((i) => [i.slug, i]));
  const cards = [];
  for (const c of raw.cards ?? []) {
    const issuer = bySlug.get(c.issuer);
    if (!issuer) {
      console.warn(`[data] skipping card with unknown issuer: ${c.issuer} / ${c.slug}`);
      continue;
    }
    const v = publishableCard(c, cfg.maxAgeDays, now);
    if (!v.ok) {
      console.warn(`[data] hidden card ${c.issuer} ${c.slug}: ${v.reasons.join(', ')}`);
      continue;
    }
    const cats = new Set(c.categories ?? []);
    if (c.joiningFee === 0 && c.annualFee === 0) cats.add('lifetime-free');
    if (hasAirportLounge(c)) cats.add('lounge-access');
    cards.push({ ...c, sourceType: c.sourceType ?? 'official', categories: CARD_CATEGORIES.filter((x) => cats.has(x)), issuerInfo: issuer });
  }
  return { issuers, cards };
}

// Problems that stop a sourced page answer (one entry of data/page-answers.json) from being published.
// `sourceNames` is SOURCE_NAMES from guides.js, passed in because guides.js imports this file.
export function checkPageAnswer(a, sourceNames, today = new Date().toISOString().slice(0, 10)) {
  const bad = [];
  const text = (s) => typeof s === 'string' && s.trim() !== '';
  const list = (x) => (Array.isArray(x) ? x : []);
  const id = (s) => /^[a-z][a-z0-9-]*$/.test(s ?? '');
  const shown = [a.h2, a.short?.text];
  const cited = (what, x) => {
    if (!list(x?.src).length) bad.push(`${what} has no source`);
    for (const s of list(x?.src)) if (!Object.hasOwn(a.sources ?? {}, s)) bad.push(`${what} uses unknown source ${s}`);
  };
  const table = (what, t) => {
    if (t == null) return;
    if (!list(t.head).length || !list(t.rows).length) bad.push(`${what} needs head and rows`);
    shown.push(...list(t.head));
    list(t.rows).forEach((r, i) => {
      if (list(r.cells).length !== list(t.head).length) bad.push(`${what} row ${i + 1} has ${list(r.cells).length} cells, needs ${list(t.head).length}`);
      cited(`${what} row ${i + 1}`, r);
      shown.push(...list(r.cells));
    });
  };
  if (!id(a.id)) bad.push('bad id');
  cited('short', a.short);
  const n = (a.short?.text ?? '').split(/\s+/).filter(Boolean).length;
  if (n > 60) bad.push(`short is ${n} words, needs 60 or fewer`);
  if (!list(a.links).length) bad.push('needs links');
  for (const l of list(a.links)) {
    if (!/^#[a-z][a-z0-9-]*$/.test(l.href ?? '')) bad.push(`link must be a place on the page: ${l.href}`);
    shown.push(l.text);
  }
  table('table', a.table);
  for (const b of list(a.blocks)) {
    if (!id(b.id)) bad.push(`bad block id ${b.id}`);
    for (const k of ['text', 'list']) if (b[k] != null && !Array.isArray(b[k])) bad.push(`block ${b.id}: ${k} must be a list`);
    if (!list(b.text).length && !list(b.list).length && !b.table) bad.push(`block ${b.id} is empty`);
    cited(`block ${b.id}`, b);
    shown.push(b.h3, ...list(b.text), ...list(b.list));
    table(`block ${b.id} table`, b.table);
  }
  for (const [k, s] of Object.entries(a.sources ?? {})) {
    if (!/^https:\/\/[^\s/]+/.test(s.url ?? '')) bad.push(`source ${k} needs an https url`);
    // Going through Date catches days that don't exist, such as 31 February.
    const d = new Date(`${s.checkedOn}T00:00:00Z`);
    if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== s.checkedOn || s.checkedOn > today) bad.push(`source ${k} has a bad checkedOn`);
    if (!text(s.supports)) bad.push(`source ${k} needs supports`);
  }
  if (!shown.every(text)) bad.push('every heading, link, cell and paragraph needs text');
  const all = shown.join('\n');
  if (/<[a-z!/]/i.test(all)) bad.push('HTML is not allowed');
  if (/https?:|www\.|\b[a-z0-9-]+\.(?:com|org|net|in)\b/.test(all)) bad.push('outside links are not allowed');
  if (sourceNames.test(all)) bad.push(`names a source: ${sourceNames.exec(all)[0]}`);
  return bad;
}

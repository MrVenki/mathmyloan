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
export const CARD_CATEGORIES = ['lifetime-free', 'cashback', 'rewards', 'travel', 'fuel', 'shopping', 'premium'];

// A credit card is published under the same rule as a loan rate: an official https source, a fresh
// check date, real numbers for the fees, and not held back for review.
export function publishableCard(c, maxAgeDays, now = Date.now()) {
  const reasons = [];
  if (!/^[a-z0-9-]+$/.test(c.slug ?? '')) reasons.push('bad slug');
  if (!c.name) reasons.push('no name');
  if (!/^https:\/\//.test(c.sourceUrl ?? '')) reasons.push('no https source');
  const t = Date.parse(c.retrievedOn ?? '');
  if (Number.isNaN(t)) reasons.push('no check date');
  else if (now - t > maxAgeDays * DAY) reasons.push(`older than ${maxAgeDays} days`);
  for (const k of ['joiningFee', 'annualFee']) if (!Number.isFinite(c[k]) || c[k] < 0 || c[k] > 200000) reasons.push(`bad ${k}`);
  for (const k of ['interestMonthlyPct', 'forexMarkupPct', 'rewardRatePct']) if (c[k] != null && (!Number.isFinite(c[k]) || c[k] < 0 || c[k] > 10)) reasons.push(`bad ${k}`);
  if (c.waiverSpend != null && (!Number.isFinite(c.waiverSpend) || c.waiverSpend < 0)) reasons.push('bad waiverSpend');
  if (c.applyUrl != null && !/^https:\/\//.test(c.applyUrl)) reasons.push('applyUrl must be https');
  if ((c.categories ?? []).some((x) => !CARD_CATEGORIES.includes(x))) reasons.push('unknown category');
  for (const [k, v] of Object.entries(c.features ?? {})) if (!FEATURE_KEYS.includes(k) || !Number.isFinite(v) || v < 0 || v > 1) reasons.push(`bad feature ${k}`);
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
    cards.push({ ...c, categories: CARD_CATEGORIES.filter((x) => cats.has(x)), issuerInfo: issuer });
  }
  return { issuers, cards };
}

// Card finder ("pick your top 5 priorities") and card comparison.
// The scoring below is mirrored in src/client.js (scoreCard there); keep the two in step.

// What a person can care about in a card. `key` is used in data/cards.json `features`
// (for the ones scored from features) and in the page script.
export const PRIORITY_GROUPS = [
  { key: 'save', label: 'Save money' },
  { key: 'spend', label: 'Everyday spends' },
  { key: 'travel', label: 'Travel' },
  { key: 'big', label: 'Big payments' },
];
export const PRIORITIES = [
  { key: 'nofee', group: 'save', label: 'No annual fee', short: 'No fee', icon: '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/><path d="M4 4l16 16"/>' },
  { key: 'cashback', group: 'save', label: 'Cashback', short: 'Cashback', icon: '<circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 12h6M12 12c2.5 0 2.5 4 0 4H9l4 3"/>' },
  { key: 'rewards', group: 'save', label: 'Reward points', short: 'Rewards', icon: '<path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/>' },
  { key: 'welcome', group: 'save', label: 'Welcome bonus', short: 'Welcome', icon: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S9 8 12 8c3 0 6-.5 6-1.5S14 4 12 8"/>' },
  { key: 'easy', group: 'save', label: 'Easy approval, first card', short: 'First card', icon: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
  { key: 'online', group: 'spend', label: 'Online shopping', short: 'Shopping', icon: '<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>' },
  { key: 'dining', group: 'spend', label: 'Dining and food delivery', short: 'Dining', icon: '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2M17 2c-2 2-3 5-3 8h3v12"/>' },
  { key: 'bills', group: 'spend', label: 'Groceries and bills', short: 'Bills', icon: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>' },
  { key: 'upi', group: 'spend', label: 'UPI payments (RuPay)', short: 'UPI', icon: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10 6h4M12 17.5h.01"/><path d="M9.5 10.5l2 2 3-3.5"/>' },
  { key: 'fuel', group: 'spend', label: 'Fuel savings', short: 'Fuel', icon: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 8h5"/>' },
  { key: 'movies', group: 'spend', label: 'Movies and entertainment', short: 'Movies', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>' },
  { key: 'travel', group: 'travel', label: 'Flights, hotels and lounges', short: 'Travel', icon: '<path d="M2 16l20-6-2-3-7 2-6-5-2 1 4 6-5 1.5-2-1.5-1 1z"/><path d="M3 21h18"/>' },
  { key: 'forex', group: 'travel', label: 'Low forex markup abroad', short: 'Forex', icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
  { key: 'rail', group: 'travel', label: 'Train tickets (IRCTC)', short: 'Rail', icon: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l1.5-4M15 21l-1.5-4M9 14h.01M15 14h.01"/>' },
  { key: 'premium', group: 'travel', label: 'Premium perks (golf, concierge)', short: 'Premium', icon: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>' },
  { key: 'insurance', group: 'big', label: 'Insurance premiums', short: 'Insurance', icon: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M12 8v8M8 12h8"/>', note: 'Many cards give no or fewer rewards on insurance. We show the cards known to reward it.' },
  { key: 'education', group: 'big', label: 'School and college fees', short: 'Education', icon: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>', note: 'Very few cards reward education fees, and many exclude them. Check the card\'s terms before you pay fees with it.' },
  { key: 'govt', group: 'big', label: 'Income tax and govt payments', short: 'Tax and govt', icon: '<path d="M3 21h18M4 10h16M12 3l9 5H3zM6 10v9M10 10v9M14 10v9M18 10v9"/>', note: 'Almost every card excludes income tax and government payments from rewards, so this priority rarely changes the ranking. Paying tax by card can also attract a convenience fee.' },
];
export const PRIORITY_KEYS = PRIORITIES.map((p) => p.key);
// Keys that come straight from a card's `features` (the rest are worked out from its numbers).
export const FEATURE_KEYS = ['cashback', 'rewards', 'online', 'dining', 'travel', 'fuel', 'movies', 'bills', 'easy', 'welcome', 'upi', 'rail', 'premium', 'insurance', 'education', 'govt'];
export const RANK_WEIGHTS = [5, 4, 3, 2, 1];

// How well a card serves one priority, from 0 to 1.
export function strength(c, key) {
  const f = c.features ?? {};
  if (key === 'nofee') {
    if (c.joiningFee === 0 && c.annualFee === 0) return 1;
    if (c.annualFee == null) return 0.1;
    if (c.waiverSpend != null && c.waiverSpend <= 150000) return 0.5;
    if (c.annualFee <= 500) return 0.4;
    return 0.1;
  }
  if (key === 'forex') {
    if (c.forexMarkupPct == null) return 0;
    if (c.forexMarkupPct === 0) return 1;
    if (c.forexMarkupPct <= 2) return 0.7;
    return 0.1;
  }
  if (key === 'travel') return Math.max(f.travel ?? 0, c.lounge ? 0.6 : 0);
  return f[key] ?? 0;
}

// Score out of 100 for an ordered list of up to five priority keys.
export function scoreCard(c, picks) {
  let got = 0, max = 0;
  picks.slice(0, 5).forEach((k, i) => { const w = RANK_WEIGHTS[i]; max += w; got += w * strength(c, k); });
  return max ? Math.round((got / max) * 100) : 0;
}

// Yearly cost for sorting; cards whose fees are not stated go last.
export const feeSum = (c) => (c.joiningFee == null || c.annualFee == null ? 1e9 : c.joiningFee + c.annualFee);

// Cards people can apply for now. A `status` marks a card that is closed, paused or by invitation only.
export const openCards = (cards) => cards.filter((c) => !c.status);

// When the yearly fee starts, for a card whose first years are free (`feeFreeYears`): " from year 5", else "".
export const feeFrom = (c) => (c.feeFreeYears ? ` from year ${c.feeFreeYears + 1}` : '');

// Points that move to an airline or hotel programme at a rate worth using (`lowValue` marks a poor one).
export const goodTransfer = (c) => !!c.transfer?.partners?.length && !c.transfer.lowValue;

// Ranked cards for one priority, best first; ties go to the lower yearly fee. Only cards open to new applicants.
export function bestFor(cards, key, n = 3) {
  return openCards(cards)
    .map((c) => ({ c, s: strength(c, key) }))
    .filter((x) => x.s >= 0.5)
    .sort((a, b) => b.s - a.s || (a.c.sourceType === 'official' ? 0 : 1) - (b.c.sourceType === 'official' ? 0 : 1) || feeSum(a.c) - feeSum(b.c) || a.c.name.localeCompare(b.c.name))
    .slice(0, n)
    .map((x) => x.c);
}

// Compact card data for the page scripts (written once to /cards-data.json).
export function cardsForClient(cards, cardUrl, href) {
  return cards.map((c) => {
    const o = {
      rating: ratingOf(c), slug: c.slug, issuer: c.issuer, name: c.name, issuerName: c.issuerInfo.name, short: c.issuerInfo.short,
      url: href(cardUrl(c)), joiningFee: c.joiningFee ?? null, annualFee: c.annualFee ?? null, features: c.features ?? {},
      rewards: (c.rewardBullets ?? (c.rewards ? [c.rewards] : [])).slice(0, 4),
    };
    // Value back in % for each reward line shown (null where the card gives none).
    const pcts = o.rewards.map((b) => (c.rewardRates ?? []).find((r) => r.text === b)?.label ?? null);
    if (pcts.some(Boolean)) o.rewardPct = pcts;
    if (c.waiverSpend != null) o.waiverSpend = c.waiverSpend;
    if (c.feeWaiver) o.feeWaiver = c.feeWaiver;
    if (feeFrom(c)) o.feeFrom = feeFrom(c);
    if (c.forexMarkupPct != null) o.forexMarkupPct = c.forexMarkupPct;
    if (c.lounge) o.lounge = c.lounge;
    if (c.baseRewardPct ?? c.rewardRatePct) o.basePct = c.baseRewardPct ?? c.rewardRatePct;
    if (c.interestMonthlyPct != null) o.interestMonthlyPct = c.interestMonthlyPct;
    if (c.rewardRatePct != null) o.rewardRatePct = c.rewardRatePct;
    if (c.status) o.status = c.status;
    if (c.note) o.note = c.note;
    return o;
  });
}

// Our rating out of 5, worked out the same way for every card from its facts:
// value back in rupees (45%), yearly cost (20%), travel benefits (20%) and other benefits (15%).
// Shown on card pages with the method; kept between 2.5 and 4.9 so no card looks perfect.
export function ratingParts(c) {
  const f = c.features ?? {};
  // Value back is scored on rupee returns: earn rates in points are first turned into % at what a point is worth
  // (rewardRates, from scripts/cards/build_cards.py), so "10X points" counts only for what it pays.
  const base = c.baseRewardPct ?? c.rewardRatePct ?? null;
  const rates = (c.rewardRates ?? []).map((r) => r.pctMax ?? r.pct);
  const top = Math.max(base ?? 0, ...rates);
  let value;
  if (base != null) value = 0.6 * Math.min(1, base / 2) + 0.4 * Math.min(1, top / 8);
  else if (rates.length) value = 0.75 * Math.min(1, top / 8);
  else {
    // No rupee return known: a modest score from the card's reward types, never above a card that returns about 1%.
    const best = Math.max(0, ...['cashback', 'rewards', 'online', 'dining', 'bills', 'fuel', 'movies', 'rail', 'upi'].map((k) => f[k] ?? 0));
    value = Math.min(0.45, best * 0.5);
  }
  let cost;
  if (c.joiningFee === 0 && c.annualFee === 0) cost = 1;
  else if (c.annualFee == null) cost = 0.55;
  else if (c.waiverSpend != null && c.waiverSpend <= 150000) cost = 0.85;
  else if (c.annualFee <= 1000) cost = 0.7;
  else if (c.annualFee <= 5000) cost = c.waiverSpend != null ? 0.6 : 0.5;
  else cost = c.lounge || (f.premium ?? 0) >= 0.8 ? 0.45 : 0.3;
  const travel = Math.min(1, (c.lounge ? (/railway/i.test(c.lounge) ? 0.2 : 0.45) : 0) + (c.forexMarkupPct != null && c.forexMarkupPct <= 2 ? 0.3 : 0) + (f.travel ?? 0) * 0.3 + (goodTransfer(c) ? 0.25 : 0) + ((f.premium ?? 0) >= 0.8 ? 0.15 : 0));
  const perks = Math.min(1, (c.perks?.length ?? c.highlights?.length ?? 0) * 0.15 + (f.welcome ?? 0) * 0.2 + (f.insurance ?? 0) * 0.2 + (f.easy ?? 0) * 0.3 + (f.upi ?? 0) * 0.2);
  return { value, cost, travel, perks };
}
export function ratingOf(c) {
  const p = ratingParts(c);
  let s = p.value * 0.45 + p.cost * 0.2 + p.travel * 0.2 + p.perks * 0.15;
  let r = 2.5 + s * 2.6;
  if (c.status) r = Math.min(r, 3);
  return Math.round(Math.min(4.9, Math.max(2.5, r)) * 10) / 10;
}

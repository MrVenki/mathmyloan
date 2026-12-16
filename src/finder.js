// Card finder ("pick your top 5 priorities") and card comparison.
// The scoring below is mirrored in src/client.js (scoreCard there); keep the two in step.

// What a person can care about in a card. `key` is used in data/cards.json `features`
// (for the ones scored from features) and in the page script.
export const PRIORITIES = [
  { key: 'nofee', label: 'No annual fee', short: 'No fee', icon: '<path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/><path d="M4 4l16 16"/>' },
  { key: 'cashback', label: 'Cashback', short: 'Cashback', icon: '<circle cx="12" cy="12" r="9"/><path d="M9 9h6M9 12h6M12 12c2.5 0 2.5 4 0 4H9l4 3"/>' },
  { key: 'rewards', label: 'Reward points', short: 'Rewards', icon: '<path d="M12 2l3 6.5 7 .8-5.2 4.7 1.5 7L12 17.5 5.7 21l1.5-7L2 9.3l7-.8z"/>' },
  { key: 'online', label: 'Online shopping', short: 'Shopping', icon: '<path d="M6 7h12l-1 13H7z"/><path d="M9 7a3 3 0 0 1 6 0"/>' },
  { key: 'dining', label: 'Dining and food delivery', short: 'Dining', icon: '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2M17 2c-2 2-3 5-3 8h3v12"/>' },
  { key: 'travel', label: 'Travel and lounges', short: 'Travel', icon: '<path d="M2 16l20-6-2-3-7 2-6-5-2 1 4 6-5 1.5-2-1.5-1 1z"/><path d="M3 21h18"/>' },
  { key: 'forex', label: 'Low forex markup abroad', short: 'Forex', icon: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>' },
  { key: 'fuel', label: 'Fuel savings', short: 'Fuel', icon: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 8h5"/>' },
  { key: 'movies', label: 'Movies and entertainment', short: 'Movies', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>' },
  { key: 'bills', label: 'Groceries and bills', short: 'Bills', icon: '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z"/><path d="M9 7h6M9 11h6M9 15h4"/>' },
  { key: 'easy', label: 'Easy approval, first card', short: 'First card', icon: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>' },
  { key: 'welcome', label: 'Welcome bonus', short: 'Welcome', icon: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1.5S9 8 12 8c3 0 6-.5 6-1.5S14 4 12 8"/>' },
];
export const PRIORITY_KEYS = PRIORITIES.map((p) => p.key);
// Keys that come straight from a card's `features` (the rest are worked out from its numbers).
export const FEATURE_KEYS = ['cashback', 'rewards', 'online', 'dining', 'travel', 'fuel', 'movies', 'bills', 'easy', 'welcome'];
export const RANK_WEIGHTS = [5, 4, 3, 2, 1];

// How well a card serves one priority, from 0 to 1.
export function strength(c, key) {
  const f = c.features ?? {};
  if (key === 'nofee') {
    if (c.joiningFee === 0 && c.annualFee === 0) return 1;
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

// Ranked cards for one priority, best first; ties go to the lower yearly fee.
export function bestFor(cards, key, n = 3) {
  return cards
    .map((c) => ({ c, s: strength(c, key) }))
    .filter((x) => x.s >= 0.5)
    .sort((a, b) => b.s - a.s || a.c.annualFee + a.c.joiningFee - (b.c.annualFee + b.c.joiningFee) || a.c.name.localeCompare(b.c.name))
    .slice(0, n)
    .map((x) => x.c);
}

// Compact card data for the page scripts.
export function cardsForClient(cards, cardUrl, href) {
  return cards.map((c) => ({
    slug: c.slug, issuer: c.issuer, name: c.name, issuerName: c.issuerInfo.name, short: c.issuerInfo.short,
    url: href(cardUrl(c)), joiningFee: c.joiningFee, annualFee: c.annualFee, waiverSpend: c.waiverSpend ?? null,
    forexMarkupPct: c.forexMarkupPct ?? null, lounge: c.lounge ?? null, rewards: c.rewards ?? '', features: c.features ?? {},
    checked: c.retrievedOn,
  }));
}

// Records that cards were re-checked against their sources, so they stay on the site.
//   node scripts/team/mark-checked.mjs 2026-12-23 card-slug another-card-slug
// Then run: python3 scripts/cards/build_cards.py
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, readJson } from '../../src/data.js';

const [date, ...slugs] = process.argv.slice(2);
const today = new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(date ?? '') || Number.isNaN(Date.parse(date)) || date > today || !slugs.length) {
  console.error('Usage: node scripts/team/mark-checked.mjs YYYY-MM-DD card-slug [card-slug...] (the date cannot be in the future)');
  process.exit(1);
}
const known = new Set(readJson('data/cards.json').cards.map((c) => c.slug));
const unknown = slugs.filter((s) => !known.has(s));
if (unknown.length) {
  console.error(`No such card: ${unknown.join(', ')}`);
  process.exit(1);
}
const checks = { ...readJson('data/card-checks.json'), ...Object.fromEntries(slugs.map((s) => [s, date])) };
const sorted = Object.fromEntries(Object.entries(checks).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(path.join(ROOT, 'data', 'card-checks.json'), `${JSON.stringify(sorted, null, 1)}\n`);
console.log(`Marked ${slugs.length} card(s) as checked on ${date}`);

import test from 'node:test';
import assert from 'node:assert/strict';
import { readJson } from '../src/data.js';
import { parseGuide, readGuides, checkGuide, guideSite } from '../src/guides.js';
import { ratingOf } from '../src/finder.js';

const cards = readJson('data/cards.json').cards;

test('every published guide passes the guide rules', () => {
  for (const g of readGuides()) assert.deepEqual(checkGuide(g, cards), [], g.slug);
});

test('the guide rules catch the mistakes they are there for', () => {
  const meta = {
    title: 'A guide title of a sensible length', h1: 'A heading long enough', query: 'a search phrase',
    desc: 'A description that is long enough to be useful in a search result, says what the page answers and stays under the limit.',
    answer: Array(30).fill('word').join(' '), published: '2026-12-01', updated: '2026-12-01',
    faq: [['a?', 'b'], ['c?', 'd'], ['e?', 'f']], related: ['/credit-cards/', '/credit-cards/fuel/'],
    sources: [{ url: 'https://example.com/a', checkedOn: '2026-12-01', supports: 'x' }, { url: 'https://example.com/b', checkedOn: '2026-12-01', supports: 'y' }],
  };
  const body = ['## One', '## Two', '## Three', Array(520).fill('word').join(' ')].join('\n\n');
  const check = (extra, over = {}) => checkGuide(parseGuide('a-guide', `---json\n${JSON.stringify({ ...meta, ...over })}\n---\n${body}\n\n${extra}`), cards, '2026-12-23');
  assert.deepEqual(check(''), []);
  assert.deepEqual(check(`{{${cards[0].slug} name}} and {{cards list=fuel top=3}}`), []);
  for (const [extra, want] of [
    ['As BankBazaar says', /names a source/],
    ['See https://example.com', /external links/],
    ['{{no-such-card annualFee}}', /unknown card/],
    [`{{${cards[0].slug} colour}}`, /unknown fact/],
    ['{{cards list=nonsense}}', /unknown list/],
    ['<b>bold</b>', /HTML/],
  ]) assert.match(check(extra).join('; '), want, extra);
  assert.match(check('', { updated: '2027-01-01' }).join(), /updated date/);
  assert.match(check('', { sources: [] }).join(), /sources/);
});

test('card tables in guides are highest rated first', () => {
  const out = [];
  const esc = (s) => String(s);
  guideSite({
    layout: (p) => p.body, esc, href: esc, faqLd: () => ({}), faqHtml: () => '', fmtDate: esc, stars: esc,
    write: (_, html) => out.push(html), cfg: { siteName: 'x', siteUrl: 'https://x' }, cards, allCards: cards,
  }).writeAll();
  const byName = new Map(cards.map((c) => [c.name, c]));
  for (const [, body] of out.join('\n').matchAll(/<tbody>([\s\S]*?)<\/tbody>/g)) {
    const list = [...body.matchAll(/<tr><td><a [^>]*>([^<]*)<\/a><\/td>/g)].map((m) => ratingOf(byName.get(m[1])));
    assert.deepEqual(list, [...list].sort((a, b) => b - a));
  }
});

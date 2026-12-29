import test from 'node:test';
import assert from 'node:assert/strict';
import { readJson, checkPageAnswer } from '../src/data.js';
import { SOURCE_NAMES } from '../src/guides.js';

test('every page answer passes the rules', () => {
  for (const [k, a] of Object.entries(readJson('data/page-answers.json'))) assert.deepEqual(checkPageAnswer(a, SOURCE_NAMES), [], k);
});

test('the page answer rules catch the mistakes they are there for', () => {
  const good = () => ({
    id: 'charges', h2: 'Who pays', short: { text: 'NPCI runs UPI.', src: ['a'] }, links: [{ text: 'Compare', href: '#compare' }],
    table: { head: ['Charge', 'Who pays'], rows: [{ cells: ['Fee', 'Shop'], src: ['a'] }] },
    blocks: [{ id: 'more', h3: 'More', text: ['Text.'], list: ['One'], table: { head: ['A'], rows: [{ cells: ['x'], src: ['a'] }] }, src: ['a'] }],
    sources: { a: { url: 'https://example.com/a', checkedOn: '2026-12-01', supports: 'x' } },
  });
  const check = (change = () => {}) => { const a = good(); change(a); return checkPageAnswer(a, SOURCE_NAMES, '2026-12-29').join('; '); };
  assert.equal(check(), '');
  assert.equal(check((a) => { delete a.table; delete a.blocks; }), '', 'the table and blocks are optional');
  for (const [change, want] of [
    [(a) => { a.short.src = ['z']; }, /short uses unknown source z/],
    [(a) => { a.short.src = []; }, /short has no source/],
    [(a) => { delete a.table.rows[0].src; }, /table row 1 has no source/],
    [(a) => { a.blocks[0].src = []; }, /block more has no source/],
    [(a) => { a.blocks[0].table.rows[0].src = ['z']; }, /block more table row 1 uses unknown source/],
    [(a) => { a.sources.a.url = 'http://example.com/a'; }, /https url/],
    [(a) => { a.sources.a.checkedOn = '2026-12-30'; }, /bad checkedOn/],
    [(a) => { a.sources.a.checkedOn = '2026-02-31'; }, /bad checkedOn/],
    [(a) => { delete a.sources.a.checkedOn; }, /bad checkedOn/],
    [(a) => { delete a.sources.a.supports; }, /needs supports/],
    [(a) => { a.table.rows[0].cells.push('extra'); }, /has 3 cells, needs 2/],
    [(a) => { a.short.text = Array(61).fill('word').join(' '); }, /61 words/],
    [(a) => { a.blocks[0].list = ['<b>bold</b>']; }, /HTML/],
    [(a) => { a.blocks[0].text = 'not a list'; }, /must be a list/],
    [(a) => { a.blocks[0].text = ['See https://example.com']; }, /outside links/],
    [(a) => { a.short.text = 'See npci.org.in'; }, /outside links/],
    [(a) => { a.links[0].href = 'https://example.com'; }, /place on the page/],
    [(a) => { a.links[0].href = '/credit-cards/'; }, /place on the page/],
    [(a) => { a.h2 = 'As BankBazaar says'; }, /names a source/],
    [(a) => { a.h2 = ''; }, /needs text/],
  ]) assert.match(check(change), want, String(change));
});

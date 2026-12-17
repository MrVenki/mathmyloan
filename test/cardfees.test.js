import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { feeFor } from '../src/cardfees.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'cardfees.json'), 'utf8'));
const rule = (bank, key) => data.banks.find((b) => b.bank === bank).fees[key];

test('card fee maths follows each rule kind', () => {
  // HDFC utility: nothing up to ₹50,000 a month, then 1% of the whole amount, capped at ₹4,999.
  assert.equal(feeFor(rule('hdfc-bank', 'utility'), 50000).fee, 0);
  assert.equal(feeFor(rule('hdfc-bank', 'utility'), 60000).fee, 600);
  assert.equal(feeFor(rule('hdfc-bank', 'utility'), 900000).fee, 4999);
  // SBI Card rent: flat ₹199 plus 18% GST.
  assert.deepEqual(feeFor(rule('sbi-card', 'rent'), 25000), { fee: 199, gst: 35.82, total: 234.82 });
  // Axis utility starts at ₹25,000 inclusive.
  assert.equal(feeFor(rule('axis-bank', 'utility'), 25000).fee, 250);
  // IDFC FIRST rent has a ₹249 minimum.
  assert.equal(feeFor(rule('idfc-first-bank', 'rent'), 10000).fee, 249);
  // RBL fuel: per payment above ₹10,000, capped at ₹3,000.
  assert.equal(feeFor(rule('rbl-bank', 'fuel'), 10000).fee, 0);
  assert.equal(feeFor(rule('rbl-bank', 'fuel'), 500000).fee, 3000);
});

test('every fee rule is complete', () => {
  const keys = new Set(data.types.map((t) => t.key));
  for (const b of data.banks) {
    assert.match(b.sourceUrl, /^https:\/\//, b.bank);
    for (const [k, r] of Object.entries(b.fees)) {
      assert.ok(keys.has(k), `${b.bank} ${k}`);
      if (r.kind === 'flat') assert.ok(r.amount > 0);
      else assert.ok(r.pct > 0 && r.pct <= 5, `${b.bank} ${k} pct`);
      if (r.kind === 'over') assert.ok(r.over > 0 && ['month', 'cycle', 'transaction'].includes(r.per), `${b.bank} ${k}`);
    }
  }
});

test('fee pages are built and in the sitemap', () => {
  const dist = (p) => path.join(ROOT, 'dist', p);
  for (const p of ['credit-card-charges/index.html', 'credit-card-charges/rent-payment/index.html', 'credit-card-charges/hdfc-bank/index.html', 'credit-card-charges/hdfc-bank/utility-bill-payment/index.html']) assert.ok(fs.existsSync(dist(p)), p);
  const sm = fs.readFileSync(dist('sitemap.xml'), 'utf8');
  assert.ok(sm.includes('/credit-card-charges/sbi-card/rent-payment/'));
  const html = fs.readFileSync(dist('credit-card-charges/hdfc-bank/utility-bill-payment/index.html'), 'utf8');
  assert.ok(!/undefined|NaN/.test(html.replace(/<script[\s\S]*?<\/script>/g, '')));
});

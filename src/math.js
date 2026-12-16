// Monthly EMI for principal P at annual rate (percent) over `years`.
export function emi(P, rate, years) {
  const n = years * 12;
  const r = rate / 1200;
  if (r === 0) return P / n;
  const f = Math.pow(1 + r, n);
  return (P * r * f) / (f - 1);
}

// Outstanding principal after `months` of payments.
export function balanceAfter(P, rate, years, months) {
  const r = rate / 1200;
  if (r === 0) return P - (P / (years * 12)) * months;
  const e = emi(P, rate, years);
  const f = Math.pow(1 + r, months);
  return P * f - (e * (f - 1)) / r;
}

export function summary(P, rate, years) {
  const e = emi(P, rate, years);
  const total = e * years * 12;
  return { emi: e, total, interest: total - P };
}

// Largest loan whose EMI equals `maxEmi`.
export function loanForEmi(maxEmi, rate, years) {
  const n = years * 12;
  const r = rate / 1200;
  if (r === 0) return maxEmi * n;
  const f = Math.pow(1 + r, n);
  return (maxEmi * (f - 1)) / (r * f);
}

// Month-by-month repayment schedule. Optional extra payments shorten the loan:
// extraMonthly is added to every EMI, extraYearly is paid with every 12th instalment,
// and lumpSum is a one-time prepayment made with instalment number lumpMonth.
export function schedule(P, rate, years, extraMonthly = 0, extraYearly = 0, lumpSum = 0, lumpMonth = 0) {
  const r = rate / 1200;
  const e = emi(P, rate, years);
  const rows = [];
  let bal = P;
  for (let m = 1; bal > 0.5 && m <= years * 12 + 1; m++) {
    const interest = bal * r;
    const extra = extraMonthly + (m % 12 === 0 ? extraYearly : 0) + (m === lumpMonth ? lumpSum : 0);
    const principal = Math.min(bal, Math.max(0, e - interest) + extra);
    bal -= principal;
    rows.push({ m, interest, principal, paid: interest + principal, balance: Math.max(0, bal) });
  }
  return rows;
}

// Groups a monthly schedule into loan years (year 1 = months 1 to 12).
export function yearly(rows) {
  const out = [];
  for (const row of rows) {
    const y = Math.ceil(row.m / 12);
    const cur = (out[y - 1] ??= { year: y, principal: 0, interest: 0, paid: 0, balance: 0 });
    cur.principal += row.principal;
    cur.interest += row.interest;
    cur.paid += row.paid;
    cur.balance = row.balance;
  }
  return out;
}

// Calendar dates for a schedule whose first EMI falls in the month of `start` (a Date or "YYYY-MM-DD").
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const startOf = (start) => {
  const d = new Date(start);
  return { y: d.getUTCFullYear(), mo: d.getUTCMonth() };
};
const instalmentDate = (m, start) => {
  const s = startOf(start);
  const k = s.mo + m - 1;
  return { y: s.y + Math.floor(k / 12), mo: k % 12 };
};
// "2026-Nov" for instalment number m.
export const monthLabel = (m, start) => {
  const d = instalmentDate(m, start);
  return `${d.y}-${MONTHS[d.mo]}`;
};
// Groups a monthly schedule by calendar year (the first year holds only the months left in it).
export function calendarYearly(rows, start) {
  const out = [];
  for (const row of rows) {
    const y = instalmentDate(row.m, start).y;
    let cur = out.at(-1);
    if (!cur || cur.year !== y) out.push((cur = { year: y, months: 0, principal: 0, interest: 0, paid: 0, balance: 0 }));
    cur.months += 1;
    cur.principal += row.principal;
    cur.interest += row.interest;
    cur.paid += row.paid;
    cur.balance = row.balance;
  }
  return out;
}

// Maximum EMI a lender is likely to allow: a share (foir, percent) of net monthly income,
// minus EMIs already being paid.
export const maxEmiFor = (income, existingEmi, foir = 50) => Math.max(0, (income * foir) / 100 - existingEmi);

// Home loan balance transfer: keep the remaining tenure, move to a new rate, pay one-off fees.
export function balanceTransfer(outstanding, oldRate, newRate, years, fees = 0) {
  const oldEmi = emi(outstanding, oldRate, years);
  const newEmi = emi(outstanding, newRate, years);
  const monthly = oldEmi - newEmi;
  const gross = monthly * years * 12;
  return {
    oldEmi,
    newEmi,
    monthly,
    gross,
    net: gross - fees,
    breakEvenMonths: monthly > 0 ? Math.ceil(fees / monthly) : null,
  };
}

// Flat-rate loans charge interest on the full original amount for the whole tenure.
export const flatEmi = (P, flatRate, years) => (P + (P * flatRate * years) / 100) / (years * 12);

// The reducing-balance rate that gives the same EMI as a flat-rate quote (found by bisection).
export function flatToReducing(flatRate, years) {
  if (flatRate <= 0) return 0;
  const target = flatEmi(100000, flatRate, years);
  let lo = 0;
  let hi = 100;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (emi(100000, mid, years) < target) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// Indian loan-to-value limits for home loans: 90% up to ₹30 lakh, 80% up to ₹75 lakh, 75% above.
export const ltvFor = (loan) => (loan <= 3e6 ? 0.9 : loan <= 7.5e6 ? 0.8 : 0.75);

// Largest home loan the LTV slabs allow on a property worth `value`.
export const maxLoanForValue = (value) => Math.max(Math.min(3e6, 0.9 * value), Math.min(7.5e6, 0.8 * value), 0.75 * value);

// Stamp duty and registration fee for one area of a state (see data/stampduty.json).
// buyer is 'man' or 'woman'; a woman's rate applies only where the state sets one.
export function stampDuty(area, value, buyer = 'man') {
  const lines = area.duty.map((d) => {
    const pct = buyer === 'woman' && d.womanPct != null ? d.womanPct : d.pct;
    return { label: d.label, pct, amount: (value * pct) / 100 };
  });
  const duty = lines.reduce((a, l) => a + l.amount, 0);
  const reg = area.registration;
  const base = reg.roundUpTo ? Math.ceil(value / reg.roundUpTo) * reg.roundUpTo : value;
  let registration = (base * reg.pct) / 100 + (reg.add ?? 0);
  if (reg.min != null) registration = Math.max(reg.min, registration);
  if (reg.max != null) registration = Math.min(reg.max, registration);
  const total = duty + registration;
  return { lines, duty, registration, total, pctOfValue: value ? (total / value) * 100 : 0 };
}

export const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

export function lakhLabel(lakh) {
  if (lakh < 1) return `₹${Math.round(lakh * 100000).toLocaleString('en-IN')}`;
  return lakh >= 100 ? `₹${lakh / 100} crore` : `₹${lakh} lakh`;
}

// Credit card balance paid down month by month. Interest is charged at the monthly rate on the balance,
// GST is added on that interest (not itself charged interest), and payFor(due) gives each month's payment.
// Returns null when the payment never covers the month's interest and GST.
export function cardPayoff(balance, monthlyRatePct, gstPct, payFor, maxMonths = 600) {
  const r = monthlyRatePct / 100;
  const g = gstPct / 100;
  let bal = balance;
  let interest = 0;
  let gst = 0;
  let paid = 0;
  let months = 0;
  while (bal > 0.5 && months < maxMonths) {
    const i = bal * r;
    const t = i * g;
    const due = bal + i + t;
    const pay = Math.min(due, payFor(due));
    if (pay <= i + t && pay < due) return null;
    interest += i;
    gst += t;
    paid += pay;
    bal = due - pay;
    months += 1;
  }
  return months >= maxMonths && bal > 0.5 ? null : { months, interest, gst, paid };
}

// Minimum amount due: a share of what is due, but never less than the floor (or the whole bill if smaller).
export const minimumDue = (due, pct, floor) => Math.min(due, Math.max(floor, (due * pct) / 100));

// Yearly value of a card on a monthly spend, after the annual fee with GST (unless the spend waives it).
export function cardValue(monthlySpend, rewardPct, annualFee, waiverSpend, gstPct) {
  const yearly = monthlySpend * 12;
  const earned = (yearly * rewardPct) / 100;
  const waived = waiverSpend > 0 && yearly >= waiverSpend;
  const fee = waived ? 0 : annualFee * (1 + gstPct / 100);
  return { earned, fee, waived, net: earned - fee, breakEvenMonthly: rewardPct > 0 ? (annualFee * (1 + gstPct / 100)) / ((12 * rewardPct) / 100) : null };
}

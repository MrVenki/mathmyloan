#!/usr/bin/env python3
"""Merge the card rows in scripts/cards/rows/*.py into data/cards.json.

Each row: (issuer, name, joining, annual, waiverSpend, 'reward bullets ;-separated',
           lounge, forex, sourceUrl, extra). Fees may be None (shown as "Not stated").
Cards already in data/cards.json that came from the issuer's own page are kept as they are.
Run: python3 scripts/cards/build_cards.py
"""
import glob, importlib.util, json, os, re

import sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rows'))
from perks import PERKS, INCOME, ELIG, TRANSFER, DIRECT, PATCH  # noqa: E402
from second import SECOND  # noqa: E402
from pointvalue import ISSUER as PV_ISSUER, CARD as PV_CARD, SKIP as PV_SKIP  # noqa: E402

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
CHECKED = '2026-12-16'

NEW_ISSUERS = [
    ('canara-bank', 'Canara Bank', 'Canara'),
    ('punjab-national-bank', 'Punjab National Bank', 'PNB'),
    ('union-bank-of-india', 'Union Bank of India', 'Union Bank'),
    ('idbi-bank', 'IDBI Bank', 'IDBI'),
    ('bank-of-india', 'Bank of India', 'BOI'),
    ('indian-overseas-bank', 'Indian Overseas Bank', 'IOB'),
    ('indian-bank', 'Indian Bank', 'Indian Bank'),
    ('equitas-small-finance-bank', 'Equitas Small Finance Bank', 'Equitas'),
    ('csb-bank', 'CSB Bank', 'CSB'),
    ('slice-small-finance-bank', 'slice Small Finance Bank', 'slice'),
    ('unity-small-finance-bank', 'Unity Small Finance Bank', 'Unity'),
    ('utkarsh-small-finance-bank', 'Utkarsh Small Finance Bank', 'Utkarsh'),
    ('sbm-bank-india', 'SBM Bank India', 'SBM'),
    ('city-union-bank', 'City Union Bank', 'CUB'),
    ('dbs-bank', 'DBS Bank India', 'DBS'),
    ('south-indian-bank', 'South Indian Bank', 'SIB'),
    ('bandhan-bank', 'Bandhan Bank', 'Bandhan'),
    ('suryoday-small-finance-bank', 'Suryoday Small Finance Bank', 'Suryoday'),
    ('dhanlaxmi-bank', 'Dhanlaxmi Bank', 'Dhanlaxmi'),
    ('karur-vysya-bank', 'Karur Vysya Bank', 'KVB'),
]

SOURCE_NAMES = {'bankbazaar.com': 'BankBazaar', 'cardtrail.in': 'CardTrail', 'cardadvisor.in': 'CardAdvisor', 'insideflyer.com': 'InsideFlyer', 'cardmaven.in': 'CardMaven', 'paisabazaar.com': 'Paisabazaar', 'businesstoday.in': 'Business Today'}

# Notes from comparison sites about insurance, education and government payments.
# CardMaven, "Best Credit Cards for Insurance Payments" (published 15 Mar 2026, updated 10 Dec 2026).
CARDMAVEN = 'https://cardmaven.in/best-credit-cards-insurance-payments-capping-strategy/'
# CardTrail, "These Credit Card Spends Earn ZERO Rewards" (21 Mar 2026).
CARDTRAIL_EXCL = 'https://cardtrail.in/rewards/credit-card-category-exclusions-india/'
SPECIAL = {
    'HDFC Bank INFINIA Credit Card': dict(f={'insurance': 0.7}, bullet='Earns points on insurance premiums, capped at 10,000 points a month (CardMaven)', excl=['Rent', 'Government and tax payments', 'Wallet loads', 'EMI purchases']),
    'HDFC Bank Regalia Gold Credit Card': dict(f={'insurance': 0.6}, bullet='Earns points on insurance premiums, capped at 2,000 points a month (CardMaven)'),
    'Tata Neu Infinity HDFC Bank Credit Card': dict(f={'insurance': 0.6}, bullet='Earns NeuCoins on insurance premiums, up to 2,000 a month (CardMaven)'),
    'HSBC Premier Credit Card': dict(f={'insurance': 0.8, 'education': 0.8}, bullet='3% back on insurance premiums and school fees, up to ₹1 lakh spend a month (CardMaven)'),
    'PhonePe SBI Card SELECT BLACK': dict(f={'insurance': 0.5}, bullet='Earns on insurance premiums, within its 2,000 points a month cap (CardMaven)'),
    'ICICI Bank Emeralde Credit Card': dict(excl=['Rent', 'Government and tax payments', 'Wallet loads']),
    'HDFC Bank Diners Club Black Credit Card': dict(excl=['Rent', 'Government and tax payments', 'Wallet loads', 'EMI purchases']),
    'HDFC Bank Diners Club Black Metal Edition': dict(excl=['Rent', 'Government and tax payments', 'Wallet loads', 'EMI purchases']),
    'SBI Card ELITE': dict(excl=['Rent', 'Insurance', 'Government and tax payments', 'Wallet loads', 'EMI purchases']),
    'SBI Card PRIME': dict(excl=['Rent', 'Insurance', 'Government and tax payments', 'Wallet loads', 'EMI purchases']),
}

def load_rows():
    rows = []
    for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'rows', 'rows_*.py'))):
        spec = importlib.util.spec_from_file_location(os.path.basename(f)[:-3], f)
        m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        rows += m.ROWS
    return rows

def slugify(s):
    s = s.lower().replace('&', ' and ').replace('+', ' plus ').replace('₹', '')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s if s.endswith('credit-card') or s.endswith('card') else s + '-credit-card'

def norm(s):
    s = s.lower().replace('+', ' plus ')
    s = re.sub(r'\b(bank|credit|card|the|ltd)\b', ' ', s)
    return re.sub(r'[^a-z0-9]', '', s)

def inr(n):
    """Whole rupees in Indian grouping: 100000 -> 1,00,000."""
    s = str(int(n))
    return re.sub(r'(?<=\d)(?=(\d\d)+$)', ',', s[:-3]) + ',' + s[-3:] if len(s) > 3 else s

def host_of(u):
    return re.sub(r'^www\.', '', u.split('/')[2])

def kw(text, *words):
    return any(re.search(w, text, re.I) for w in words)

def features(name, bullets, lounge, annual, extra):
    t = name + ' ' + bullets
    f = {}
    if kw(t, r'cashback', r'cash back'): f['cashback'] = 0.8
    vb = re.search(r'Value back of about ([0-9.]+)% to ([0-9.]+)%', t)
    if vb:
        lo = float(vb.group(1)); f['rewards'] = 0.9 if lo >= 3 else 0.75 if lo >= 1.5 else 0.6
    if 'rewards' not in f and kw(t, r'points?', r'reward', r'miles', r'neucoin', r'edge'): f['rewards'] = 0.8 if kw(t, r'\b(5|10)x\b', r'10 points', r'10x') else 0.6
    if kw(t, r'online', r'amazon', r'flipkart', r'myntra', r'ajio', r'nykaa', r'shopping', r'e-?commerce'): f['online'] = 0.8
    if kw(t, r'dining', r'swiggy', r'zomato', r'restaurant', r'food'): f['dining'] = 0.8
    if kw(t, r'miles', r'flight', r'hotel', r'travel', r'airline', r'air india', r'indigo', r'makemytrip', r'yatra', r'cleartrip', r'marriott'): f['travel'] = 0.7
    if kw(t, r'fuel', r'hpcl', r'bpcl', r'indianoil', r'iocl', r'petrol') and not re.search(r'not on[^);]*fuel|non-fuel', t, re.I): f['fuel'] = 0.7
    if kw(name, r'hpcl', r'bpcl', r'indianoil', r'iocl', r'jio-bp', r'fuel'):
        # Fuel co-brand cards: score by the value back on the partner's fuel, so a 5% card beats a 4% one.
        pct = [float(x) for seg in bullets.split(';') if kw(seg, r'fuel', r'hpcl', r'bpcl', r'indianoil', r'iocl') for x in re.findall(r'([0-9.]+)%', seg)]
        if pct:
            m = max(pct); f['fuel'] = 1 if m >= 7 else 0.95 if m >= 6 else 0.9 if m >= 5 else 0.85 if m >= 4 else 0.8 if m >= 3 else 0.75
    if kw(t, r'movie', r'bookmyshow', r'pvr', r'inox', r'entertainment'): f['movies'] = 0.7
    if kw(t, r'grocer', r'utilit', r'bills?\b', r'department store', r'supermarket', r'bigbasket', r'blinkit'): f['bills'] = 0.7
    if kw(t, r'welcome', r'bonus', r'on paying the joining fee', r'gift voucher'): f['welcome'] = 0.6
    if kw(t, r'\bupi\b', r'rupay'): f['upi'] = 0.8
    if kw(t, r'irctc', r'railway', r'\brail\b', r'\btrain'): f['rail'] = 0.9
    if kw(t, r'insurance', r'\blic\b'): f['insurance'] = 0.5
    if kw(t, r'secured', r'fixed deposit', r'\bfd\b', r'against deposit'): f['easy'] = 0.9
    if (annual or 0) >= 5000 or kw(t, r'golf', r'concierge', r'metal'): f['premium'] = 0.8 if (annual or 0) >= 5000 else 0.5
    for k in ('upi', 'easy', 'travel', 'cashback', 'insurance', 'rail', 'bills', 'online', 'dining', 'movies', 'fuel', 'premium', 'education', 'govt'):
        if k in extra and isinstance(extra[k], (int, float)) and not isinstance(extra[k], bool):
            f[k] = float(extra[k])
    return {k: round(min(1, max(0, v)), 2) for k, v in sorted(f.items())}

def categories(f, annual, lounge):
    c = set()
    if f.get('cashback', 0) >= 0.6: c.add('cashback')
    if f.get('rewards', 0) >= 0.6: c.add('rewards')
    if f.get('travel', 0) >= 0.6 or lounge: c.add('travel')
    if f.get('fuel', 0) >= 0.6: c.add('fuel')
    if f.get('online', 0) >= 0.6: c.add('shopping')
    if f.get('premium', 0) >= 0.8: c.add('premium')
    return sorted(c)

def base_reward(bl):
    for b in bl:
        if re.search(r'abroad|markup|international', b, re.I): continue
        if re.search(r'\b(elsewhere|other spends|all spends|other retail|everything else|all other|offline|on spends|eligible spends|domestic spends|on retail spends|per ₹[\d,]+ spent)\b', b, re.I) and re.search(r'per ₹|%', b):
            parts = [x.strip() for x in b.split(',')]
            hit = next((x for x in parts if re.search(r'elsewhere|other|all spends|offline', x, re.I)), b)
            return hit[0].upper() + hit[1:]
    for b in bl:
        if re.search(r'value back of about', b, re.I): return b
    return None

def base_pct(bl):
    # Effective % on everyday spends, only where the card states it as a percentage.
    for b in bl:
        m = re.search(r'value back of about ([0-9.]+)%', b, re.I)
        if m: return float(m.group(1))
    for b in bl:
        for part in re.split(r'[,;]', b):
            if re.search(r'abroad|markup|international', part, re.I): continue
            if re.search(r'elsewhere|other spends|all spends|other retail|all other|offline|on spends|eligible spends|domestic spends|everything else', part, re.I):
                m = re.search(r'([0-9.]+)%', part)
                if m: return float(m.group(1))
    return None

NOT_REWARD = re.compile(r'markup|surcharge|interest|forex|lounge|annual fee|joining fee|off movie|discount|% off|welcome', re.I)
BASE_WORDS = re.compile(r'elsewhere|other spends|all spends|other retail|all other|offline|on spends|eligible spends|domestic spends|everything else|in india|other category|on retail', re.I)
PTS = re.compile(r'(?:^|\s)(\d+(?:\.\d+)?)\s+(?:(?:reward|edge|bonus|zen|vantage)\s+)*(points?|miles?)\s+per\s+₹\s?([\d,]+)', re.I)

def fmt_pct(x):
    x = round(x, 2)
    return ('%g' % x)

def point_value(c):
    if c['name'] in PV_SKIP: return None
    if c['name'] in PV_CARD: return PV_CARD[c['name']]
    v = PV_ISSUER.get(c['issuer'])
    return (v[0], v[1], None) if v else None

def reward_rates(c):
    """Each reward bullet with the value back it gives, in %."""
    pv = point_value(c)
    out, base = [], None
    bullets = c.get('rewardBullets') or c.get('highlights') or ([c['rewards']] if c.get('rewards') else [])
    # "2 points elsewhere" with no "per ₹": use the card's one spend unit from its other lines, if it has exactly one.
    units = {m.group(3) for x in bullets for m in [PTS.search(x)] if m}
    for b in bullets:
        if re.search(r'welcome|joining', b, re.I): continue
        calc = b
        if len(units) == 1 and re.match(r'\d+(?:\.\d+)? points? elsewhere$', b): calc = b.replace(' elsewhere', f' per ₹{next(iter(units))} elsewhere')
        if NOT_REWARD.search(b) and not re.search(r'cashback|back', b.split('waiver')[0], re.I): continue
        label, pts, hi = None, False, None
        m = re.search(r'([0-9.]+)%\s*(?:to|-|–)\s*([0-9.]+)%', b)
        if m and not NOT_REWARD.search(b[:m.start()]):
            lo, hi, label = float(m.group(1)), float(m.group(2)), f'{fmt_pct(float(m.group(1)))}% to {fmt_pct(float(m.group(2)))}%'
        else:
            m = re.search(r'([0-9.]+)%', b)
            if m and re.search(r'back|cashback|savings|reward|points|miles|coins|discount', b, re.I) and not NOT_REWARD.search(b[:m.start()]):
                lo = float(m.group(1)); label = f'{fmt_pct(lo)}%'
                if re.search(r'(up to|climbs to)\s*$', b[:m.start()], re.I) and not re.match(r'up to', b, re.I): label = 'Up to ' + label
            elif pv:
                m = PTS.search(calc)
                unit_ok = m and (re.fullmatch(pv[2], m.group(2), re.I) if pv[2] else m.group(2).lower().startswith('point'))
                if m and unit_ok:
                    lo = float(m.group(1)) * pv[0] / float(m.group(3).replace(',', '')) * 100
                    label, pts = f'{fmt_pct(lo)}%', True
        if label is None or lo <= 0 or lo > 40: continue
        if re.match(r'up to', b, re.I): label = 'Up to ' + label
        out.append({'text': b, 'pct': round(lo, 2), 'label': label, **({'pctMax': round(hi, 2)} if hi else {}), **({'fromPoints': True} if pts else {})})
        if base is None and BASE_WORDS.search(b) and not re.search(r'abroad|international|online\b', b.split(',')[0], re.I): base = round(lo, 2)
    return out, pv, base

def enrich(c, extra=None):
    extra = extra or {}
    name, f = c['name'], c.get('features', {})
    br = base_reward(c.get('rewardBullets') or c.get('highlights') or ([c['rewards']] if c.get('rewards') else []))
    if br: c['baseReward'] = br
    else: c.pop('baseReward', None)
    pct = base_pct(c.get('rewardBullets') or c.get('highlights') or ([c['rewards']] if c.get('rewards') else []))
    if pct is not None: c['baseRewardPct'] = pct
    else: c.pop('baseRewardPct', None)
    if PERKS.get(name):
        c['perks'] = PERKS[name]
        if not c.get('lounge'):
            hit = next((x for x in PERKS[name] if 'lounge' in x.lower() and 'railway' not in x.lower()), None)
            if hit: c['lounge'] = hit[0].lower() + hit[1:] if hit[:2] not in ('Pr', 'Un') else hit
        m = next((re.search(r'Forex markup of just ([0-9.]+)%', x) for x in PERKS[name] if 'Forex markup of just' in x), None)
        if m and c.get('forexMarkupPct') is None: c['forexMarkupPct'] = float(m.group(1))
    elig = list(ELIG.get(c['issuer'], []))
    inc = INCOME.get(name)
    if inc and inc.startswith('Age'): elig = [x for x in elig if not x.startswith('Age')]
    if inc: elig.append(inc if re.match(r'(HSBC|Age|By invitation)', inc) and inc != 'By invitation' else f'Minimum income: {inc}' if inc != 'By invitation' else 'By invitation only')
    if f.get('easy', 0) >= 0.9: elig.append('A fixed deposit with the bank, which secures the card')
    if extra.get('note'): elig.append(extra['note'])
    if elig: c['eligibility'] = elig
    for k, v in SECOND.get(name, {}).items():
        if c.get(k) in (None, ''):
            c[k] = v
    c.update(PATCH.get(name, {}))
    if name in TRANSFER:
        prog, partners, tnote = TRANSFER[name]
        c['transfer'] = {'programme': prog, 'partners': partners, **({'note': tnote} if tnote else {})}
    else:
        hit = next((v for k, v in DIRECT if k in name.lower()), None)
        if hit: c['transfer'] = {'direct': hit}
    rates, pv, base = reward_rates(c)
    for k in ('rewardRates', 'pointValue', 'pointValueNote'): c.pop(k, None)
    if rates:
        c['rewardRates'] = rates
        if pv and any(r.get('fromPoints') for r in rates):
            c['pointValue'] = pv[0]
            if pv[1]: c['pointValueNote'] = pv[1]
    if base is not None and c.get('baseRewardPct') is None and c.get('rewardRatePct') is None: c['baseRewardPct'] = base

def main():
    path = os.path.join(ROOT, 'data', 'cards.json')
    data = json.load(open(path, encoding='utf8'))
    # Cards re-checked since CHECKED: {slug: 'YYYY-MM-DD'}, written by scripts/team/mark-checked.mjs.
    checks = json.load(open(os.path.join(ROOT, 'data', 'card-checks.json'), encoding='utf8'))
    keep = [c for c in data['cards'] if not c.get('generated')]
    have_issuers = {i['slug'] for i in data['issuers']}
    for slug, name, short in NEW_ISSUERS:
        if slug not in have_issuers:
            data['issuers'].append({'slug': slug, 'name': name, 'short': short})
    seen_names = {(c['issuer'], norm(c['name'])) for c in keep}
    seen_slugs = {c['slug'] for c in keep}
    out, skipped = [], []
    for (issuer, name, joining, annual, waiver, bullets, lounge, forex, src, extra) in load_rows():
        key = (issuer, norm(name))
        if key in seen_names:
            skipped.append(name); continue
        seen_names.add(key)
        slug = slugify(name)
        if slug in seen_slugs: slug = f'{slug}-{issuer.split("-")[0]}'
        seen_slugs.add(slug)
        sp = SPECIAL.get(name, {})
        blist = [b.strip() for b in bullets.split(';') if b.strip()]
        if sp.get('bullet'): blist.append(re.sub(r'\s*\((CardMaven|CardTrail|BankBazaar)\)', '', sp['bullet']))
        f = features(name, bullets, lounge, annual, extra)
        f.update(sp.get('f', {}))
        host = host_of(src)
        official = extra.get('src') == 'official' or (host not in SOURCE_NAMES)
        c = {
            'slug': slug, 'issuer': issuer, 'name': name, 'generated': True,
            'categories': categories(f, annual, lounge),
            'joiningFee': joining, 'annualFee': annual,
        }
        if waiver: c['waiverSpend'] = waiver; c['feeWaiver'] = f'Annual fee waived if you spend ₹{inr(waiver)} or more in a year'
        c['rewards'] = blist[0] if blist else ''
        c['rewardBullets'] = blist
        if lounge: c['lounge'] = lounge
        if forex is not None: c['forexMarkupPct'] = forex
        c['features'] = f
        if extra.get('excl') or sp.get('excl'): c['exclusions'] = list(dict.fromkeys((extra.get('excl') or []) + (sp.get('excl') or [])))
        if sp.get('excl') and not extra.get('excl'): c['exclusionsSource'] = CARDTRAIL_EXCL
        if extra.get('note'): c['note'] = extra['note']
        if extra.get('status'): c['status'] = extra['status']
        enrich(c, extra)
        c['sourceUrl'] = src
        c['sourceType'] = 'official' if official else 'comparison'
        if not official: c['sourceName'] = SOURCE_NAMES[host]
        if extra.get('official'): c['officialUrl'] = extra['official']
        if sp.get('bullet'): c['extraSource'] = CARDMAVEN
        c['retrievedOn'] = checks.get(slug, CHECKED)
        out.append(c)
    for c in keep:
        c.setdefault('sourceType', 'official')
        for k in ('perks', 'eligibility', 'transfer'): c.pop(k, None)
        c['retrievedOn'] = checks.get(c['slug'], c['retrievedOn'])
        enrich(c)
    data['cards'] = keep + out
    with open(path, 'w', encoding='utf8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1); fh.write('\n')
    print(f'kept {len(keep)} official cards, added {len(out)}, skipped duplicates: {skipped}')

if __name__ == '__main__':
    main()

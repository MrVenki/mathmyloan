"""What one reward point is worth, so reward rates can be shown as % back.

Used by build_cards.py: a bullet such as "10 points per ₹150" becomes about 1.67% back
at ₹0.25 a point. Only cards whose point value we could confirm are listed; other cards
keep their earn rate in points and show no %.

Value: rupees per point at the usual redemption (statement credit, catalogue or vouchers),
unless the note names a redemption, such as flights and hotels booked in the bank's portal.
Checked 2026-12-18 against the issuers' pages and two comparison sites; sources are kept
only here, never shown on the site.
"""

# Issuer-wide values. Applied only to plain "points" (not miles, coins or partner points).
# SBI Card: ₹0.25 a point (CardTrail SBI redemption guide; BPCL Octane 25 points per ₹100 = 6.25%, matching SBI's own 7.25% incl. surcharge waiver).
# ICICI Bank: ₹0.25 a point (HPCL Super Saver: 20 points per ₹100 described as 5% on icici.bank.in; CardTrail).
# RBL Bank: ₹0.25 a point (CardAdvisor RBL page: ShopRite 20 per ₹100 = 5%, Maxima Plus 10 per ₹100 = 2.5%).
# YES Bank: ₹0.25 a point on flights and hotels, about ₹0.15 on vouchers (CardAdvisor YES page; Marquee 36 per ₹200 = 4.5%).
# Axis Bank EDGE Reward Points: ₹0.20 a point (CardTrail; CardAdvisor Magnus "1.2% at ₹0.20 a point", My Zone 0.4%).
ISSUER = {
    'sbi-card': (0.25, None),
    'icici-bank': (0.25, None),
    'rbl-bank': (0.25, None),
    'yes-bank': (0.25, 'on flights and hotels; vouchers give less'),
}

# Card-level values, which win over ISSUER. (value, note, unit regex or None for plain points)
CARD = {
    'Axis Bank SELECT Credit Card': (0.2, None, None),
    'Axis Bank My Zone Credit Card': (0.2, None, None),
    # Axis terms: INR 0.20 per Reward Point.
    'Axis Bank NEO Credit Card': (0.2, None, None),
    # Times Black: ICICI's page gives ₹0.40 against the bill and only 'up to ₹1' elsewhere, so the stated figure is used (1 Jan 2027).
    'Times Black ICICI Bank Credit Card': (0.4, 'against your card bill', None),
    'Axis Bank Magnus Credit Card': (0.2, None, None),
    'Axis Bank Burgundy Private Credit Card': (0.2, None, None),
    # Atlas: EDGE Miles worth ₹1 on Axis Travel EDGE (CardAdvisor Axis page).
    'Axis Bank Atlas Credit Card': (1, 'on travel booked through Axis Travel EDGE', r'miles?'),
    # HDFC SmartBuy flights and hotels (CardAdvisor SmartBuy guide): Regalia Gold and Diners Privilege ₹0.50, Diners Black Metal ₹1.
    'HDFC Bank Regalia Gold Credit Card': (0.5, 'on flights and hotels booked through SmartBuy; ₹0.20 as statement credit', None),
    'HDFC Bank Diners Club Privilege Credit Card': (0.5, 'on flights and hotels booked through SmartBuy', None),
    'HDFC Bank Diners Club Black Metal Edition': (1, 'on flights and hotels booked through SmartBuy', None),
    # Kotak: Zen ₹0.20 since 1 June 2025 (Kotak's Zen value chart, checked 2026-12-23); UPI RuPay 1,000 points = ₹100 (card data; CardAdvisor 0.3% base).
    'Kotak Zen Credit Card': (0.2, None, None),
    'Kotak UPI RuPay Credit Card': (0.1, None, None),
    # IndusInd (CardAdvisor IndusInd page; rates match its listed %): Nexxt and Pinnacle ₹0.75, Platinum ₹0.40, Pioneer Private ₹1.
    'IndusInd Bank Nexxt Credit Card': (0.75, None, None),
    'IndusInd Bank Pinnacle Credit Card': (0.75, None, None),
    'IndusInd Bank Platinum Visa Credit Card': (0.4, None, None),
    'IndusInd Bank Pioneer Private Credit Card': (1, None, None),
    # Standard Chartered (CardAdvisor): Rewards ₹0.25 (base 0.67%), Ultimate ₹1.
    'Standard Chartered Rewards Credit Card': (0.25, None, None),
    'Standard Chartered Ultimate Credit Card': (1, None, None),
    # Values the card's own data states.
    'DBS Vantage Credit Card': (1, None, None),
    'IOB RuPay Classic Credit Card': (0.25, None, None),
    'IDFC FIRST Private Credit Card': (0.25, None, None),
    # IDFC FIRST pages: 1X = 1 point per ₹200, 1 point = ₹0.25.
    'IDFC FIRST Millennia Credit Card': (0.25, None, None),
    'IDFC FIRST Select Credit Card': (0.25, None, None),
    'IDFC FIRST WOW! Credit Card': (0.25, None, None),
    'Equitas PowerMiles Credit Card': (0.5, None, None),
    'South Indian Bank SimplySAVE SBI Card': (0.25, None, None),  # SBI Card co-brand
    # BOBCARD leaflet: 1 RP = ₹0.25 as cashback.
    'HPCL ENERGIE BOBCARD': (0.25, 'as cashback', None),
    # phonepe.com card page: 1 reward point = ₹1 as statement credit or vouchers (29 Dec 2026).
    'PhonePe SBI Card SELECT BLACK': (1, 'as statement credit or vouchers', None),
    # Store-only points at the rupee value SBI's own booklets give (read 29 Dec 2026).
    'Reliance SBI Card': (0.25, 'as Reliance Retail vouchers', None),
    'Reliance SBI Card PRIME': (0.25, 'as Reliance Retail vouchers', None),
    'IRCTC SBI Card Premier': (1, 'on IRCTC train tickets', None),
    'IRCTC SBI Platinum Card': (1, 'on IRCTC train tickets', None),
    'Tata Card': (1, 'on Tata vouchers', None),
    'Tata Card SELECT': (1, 'on Tata vouchers', None),
}

# Co-brands whose points are worth a different amount at the partner (for example
# Landmark) or whose value we could not confirm.
# They keep their earn rate in points and show no %.
SKIP = {
    # Points usable at one store only: Apollo Health Credits (₹1 each, but only at Apollo).
    'Apollo SBI Card SELECT',
    # Adani points: ICICI gives no rupee value and sites disagree (1 Jan 2027).
    'Adani One ICICI Bank Platinum Credit Card', 'Adani One ICICI Bank Signature Credit Card',
    'Landmark Rewards SBI Card', 'IRCTC RuPay SBI Card',
    'ICICI Bank Emeralde Private Metal Credit Card', 'RBL Bank Lumière Credit Card',
}

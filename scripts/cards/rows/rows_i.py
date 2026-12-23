# Cards from banks and app partners added 2026-12-17, after checking RBI's list of card-issuing banks.
CA = 'https://cardadvisor.in/cards/'
INVITE = 'Not open to direct applications; the bank offers it by invitation'
PAUSED = 'The bank is not taking new applications for this card right now'
ROWS = [
# App-based cards issued by banks we already list
('yes-bank', 'Kiwi YES Bank RuPay Credit Card', 0, 0, None,
 'Lifetime free;1% back on all spends;RuPay card built for UPI payments in the Kiwi app',
 None, 3.5, CA + 'kiwi', {'upi': 1}),
('yes-bank', 'YES Bank Zagg RuPay Credit Card', 0, 0, None,
 'Lifetime free;3 Zagg Coins per ₹100 on UPI spends in the app, about 0.75% back;RuPay card that works with UPI',
 '2 domestic lounge visits a quarter after ₹50,000 spend in the previous quarter', 3.5, CA + 'zagg', {'upi': 1}),
('indusind-bank', 'CRED IndusInd Bank RuPay Credit Card', 0, 499, None,
 '5% back on online shopping;RuPay card that works with UPI in the CRED app',
 None, 3.5, CA + 'indusind-cred', {'upi': 0.9, 'online': 0.8, 'status': INVITE}),
('axis-bank', 'super.money Axis Bank RuPay Credit Card', 0, 0, None,
 'Lifetime free;1% back on all spends;3% back on QR code payments in the super.money app',
 None, 3.5, CA + 'axis-supermoney', {'upi': 1}),
('au-small-finance-bank', 'CheQ AU Credit Card', 0, 0, None,
 'Lifetime free;Up to 2.5% back on spends through the CheQ app',
 None, 3.49, CA + 'cheq-au', {'upi': 0.7}),
('rbl-bank', 'RBL Bank SalarySe UP Credit Card', 499, 499, 200000,
 '0.2% back on all spends;Extra rewards on UPI payments in the SalarySe app',
 None, 3.5, CA + 'rbl-salaryse-up', {'upi': 0.8}),
# CSB Bank
('csb-bank', 'Jupiter Edge+ CSB Bank RuPay Credit Card', 0, 0, None,
 'No joining or annual fee;1% back on all spends;RuPay card that works with UPI in the Jupiter app',
 None, 3.5, CA + 'jupiter-edge', {'upi': 1}),
# slice Small Finance Bank
('slice-small-finance-bank', 'slice UPI Credit Card', 0, 0, None,
 'Lifetime free;1% back on all spends;Zero markup on spends abroad;Built for UPI payments in the slice app',
 None, 0, CA + 'slice', {'upi': 1}),
# Unity Small Finance Bank
('unity-small-finance-bank', 'Unity BharatPe Credit Card', 0, 0, None,
 'Lifetime free;2% back on purchases converted to EMI',
 '8 domestic and 2 international lounge visits a year', 3.5, CA + 'bharatpe', {}),
('unity-small-finance-bank', 'Roarbank Unity RuPay Credit Card', 0, 0, None,
 'Lifetime free;Up to 20% back on two categories you pick each month, within caps;RuPay card that works with UPI',
 None, 3.5, CA + 'roarbank', {'upi': 0.9, 'cashback': 0.7}),
# Utkarsh Small Finance Bank
('utkarsh-small-finance-bank', 'super.money superCard Utkarsh Credit Card', 0, 0, None,
 'Lifetime free;1% back on all spends;RuPay card that works with UPI in the super.money app',
 None, 3.5, CA + 'utkarsh-supercard', {'upi': 1}),
# SBM Bank India
('sbm-bank-india', 'SBM ZET Credit Card', 0, 0, None,
 'Lifetime free;2% back on UPI spends in the ZET app with ZET Plus;Low 2.49% markup on spends abroad',
 None, 2.49, CA + 'sbm-zet', {'upi': 0.9}),
# City Union Bank
('city-union-bank', 'CUB SalarySe Level Up Credit Card', 0, 0, None,
 'Lifetime free;0.2% back on all spends;1% back on online UPI spends in the SalarySe app;Low 2% markup on spends abroad',
 None, 2, CA + 'cub-salaryse', {'upi': 0.9}),
# DBS Bank India
('dbs-bank', 'DBS Vantage Credit Card', None, 10000, 1000000,
 '4 Vantage Points per ₹200 on all spends in India, about 2% back, with points worth ₹1 each;8 points per ₹200 on spends abroad;10,000 bonus points on the first spend within 30 days;5,000 bonus points on ₹3 lakh spend in a quarter;Free Taj Epicure, ITC Culinaire or Club Marriott membership',
 'Unlimited domestic and international lounge access for the main cardholder', 1.75, CA.replace('cardadvisor.in/cards/', 'www.paisabazaar.com/dbs-bank/') + 'dbs-vantage-credit-card/',
 {'premium': 1, 'travel': 0.9, 'dining': 0.6, 'official': 'https://www.dbs.bank.in/digibank/in/credit-cards/vantage',
  'note': 'By invitation, for DBS Treasures and Elite clients. The annual fee is ₹10,000 for Elite, ₹20,000 for Treasures and ₹50,000 for others'}),
# South Indian Bank
('south-indian-bank', 'SIB One Credit Card', 0, 0, None,
 'Lifetime free metal card;5 times the points on your top two spend categories each month;Points show up instantly in the OneCard app',
 None, 1, 'https://www.southindianbank.bank.in/personal/cards/credit-card', {'src': 'official'}),
('south-indian-bank', 'Secured SIB One Credit Card', 0, 0, None,
 'Secured by a fixed deposit, so no income proof or credit score is needed;5 times the points on your top two spend categories each month',
 None, 1, 'https://www.southindianbank.bank.in/personal/cards/credit-card', {'src': 'official', 'easy': 0.9}),
# Bandhan Bank (launched September 2026)
('bandhan-bank', 'Bandhan Bank Sparks Credit Card', None, None, None,
 'Extra rewards on groceries and clothing;Welcome bonus points;BookMyShow offers;Cashback on EMI purchases;Fuel surcharge waiver',
 'Domestic airport lounge access', None, 'https://www.businesstoday.in/personal-finance/story/bandhan-bank-launches-4-credit-cards-check-rewards-lounge-access-and-benefits-across-variants-554063-2026-09-09', {}),
('bandhan-bank', 'Bandhan Bank Ignite Credit Card', None, None, None,
 'Extra rewards on groceries and travel;Welcome and milestone rewards;EazyDiner dining benefits',
 'Domestic and international airport lounge access', None, 'https://www.businesstoday.in/personal-finance/story/bandhan-bank-launches-4-credit-cards-check-rewards-lounge-access-and-benefits-across-variants-554063-2026-09-09', {}),
('bandhan-bank', 'Bandhan Bank Flare Credit Card', None, None, None,
 'Amazon Pay voucher as a welcome gift;BookMyShow and EazyDiner benefits;Golf privileges',
 'Domestic and international airport lounge access', None, 'https://www.businesstoday.in/personal-finance/story/bandhan-bank-launches-4-credit-cards-check-rewards-lounge-access-and-benefits-across-variants-554063-2026-09-09', {}),
('bandhan-bank', 'Bandhan Bank Lumina Credit Card', None, None, None,
 'Extra rewards on spends abroad;Oberoi gift voucher as a welcome gift;Concierge and airport meet-and-greet;BookMyShow, EazyDiner and golf benefits',
 'Domestic and international airport lounge access', None, 'https://www.businesstoday.in/personal-finance/story/bandhan-bank-launches-4-credit-cards-check-rewards-lounge-access-and-benefits-across-variants-554063-2026-09-09', {}),
# Suryoday Small Finance Bank
('suryoday-small-finance-bank', 'Suryoday RuPay Platinum Credit Card', 0, 0, None,
 'Secured by a fixed deposit of ₹1,000 or more, so no income proof or credit score is needed;0.5% cashback on all spends, up to ₹3,000 a cycle;RuPay card that works with UPI',
 None, None, 'https://suryoday.bank.in/press-release/ssfb-launches-secured-credit-card-backed-by-fixed-deposits/', {'src': 'official', 'easy': 0.9, 'upi': 0.9}),
('suryoday-small-finance-bank', 'Suryoday RuPay Select Credit Card', 0, 0, None,
 'Secured by a fixed deposit of ₹1,11,500 or more;0.5% cashback on all spends, up to ₹3,000 a cycle;RuPay card that works with UPI',
 None, None, 'https://suryoday.bank.in/press-release/ssfb-launches-secured-credit-card-backed-by-fixed-deposits/', {'src': 'official', 'easy': 0.9, 'upi': 0.9}),
# Dhanlaxmi Bank
('dhanlaxmi-bank', 'Dhan Namaste Platinum Credit Card', 0, 400, 50000,
 '5% cashback at supermarkets and department stores, up to ₹50 a month',
 None, 3.5, 'https://www.bankbazaar.com/dhanalakshmi-bank-credit-card.html', {}),
('dhanlaxmi-bank', 'Dhan Samriddhi RuPay Credit Card', 0, 800, 100000,
 '2 points per ₹100 on all spends;5% cashback on groceries, up to ₹50 a cycle;RuPay card that works with UPI',
 '1 domestic lounge visit a quarter and 1 international visit every six months', None, 'https://www.bankbazaar.com/dhanalakshmi-bank-credit-card.html', {'upi': 0.8}),
# Karur Vysya Bank
('karur-vysya-bank', 'KVB Platinum Credit Card', None, 999, None,
 '2 points per ₹150 on all spends;Double points on travel;1.5 times the points on dining, movies, car rentals and insurance',
 None, None, 'https://www.bankbazaar.com/karur-vysya-bank-credit-card.html', {}),
('karur-vysya-bank', 'KVB Honour Credit Card', None, 1299, None,
 '3 points per ₹150 on all spends;4 times the points on travel',
 'Up to 4 domestic lounge visits a year', None, 'https://www.bankbazaar.com/karur-vysya-bank-credit-card.html', {'travel': 0.6}),
]

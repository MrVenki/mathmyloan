CT_HDFC='https://cardtrail.in/banks/hdfc-credit-cards/'
CT_AXIS='https://cardtrail.in/banks/axis-credit-cards/'
CT_ICICI='https://cardtrail.in/banks/icici-credit-cards/'
CT_SBI='https://cardtrail.in/banks/sbi-credit-cards/'
def vb(r): return f'Value back of about {r} depending on where you spend'
def L(n): return None if n is None else f'{n} lounge visits a year'
ROWS=[
# HDFC (not already listed)
('hdfc-bank','HDFC Bank Diners Club Black Credit Card',None,10000,None,vb('3.3% to 33%'),None,None,CT_HDFC,{'premium':1}),
('hdfc-bank','HDFC Bank INFINIA Credit Card',None,12500,None,vb('3.3% to 33%'),None,None,CT_HDFC,{'premium':1}),
('hdfc-bank','Swiggy HDFC Bank Credit Card',None,500,200000,'10% cashback on the Swiggy app (food, Instamart, Dineout);5% cashback on online spends;1% on other spends',L(4),None,CT_HDFC,{'official':'https://v.hdfcbank.com/htdocs/amp/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card.html'}),
('hdfc-bank','PhonePe HDFC Bank Ultimo Credit Card',None,999,None,vb('1% to 10%'),L(2),None,CT_HDFC,{'upi':0.6}),
('hdfc-bank','PhonePe HDFC Bank Uno Credit Card',None,499,None,vb('1% to 2%'),None,None,CT_HDFC,{'upi':0.6}),
('hdfc-bank','HDFC Bank InterMiles Signature Credit Card',None,2500,None,vb('1% to 6%'),L(16),None,CT_HDFC,{'travel':0.8}),
('hdfc-bank','HDFC Bank Regalia Credit Card',None,2500,None,vb('1.3% to 13%'),L(8),None,CT_HDFC,{}),
('hdfc-bank','Paytm HDFC Bank Select Credit Card',None,1000,None,vb('1% to 5%'),L(8),None,CT_HDFC,{}),
('hdfc-bank','Paytm HDFC Bank Credit Card',None,500,None,vb('1% to 3%'),None,None,CT_HDFC,{}),
('hdfc-bank','IRCTC HDFC Bank Credit Card',None,500,None,vb('1% to 5%'),'8 railway lounge visits a year',None,CT_HDFC,{'rail':1}),
('hdfc-bank','HDFC Bank UPI RuPay Credit Card',None,99,None,vb('1% to 3%'),None,None,CT_HDFC,{'upi':1}),
('hdfc-bank','HDFC Bank Easy EMI Credit Card',None,500,None,vb('1% to 5%'),None,None,CT_HDFC,{}),
('hdfc-bank','HDFC Bank Diners Club Rewardz Credit Card',None,1000,None,vb('0.6% to 5%'),None,None,CT_HDFC,{}),
('hdfc-bank','Swiggy BLCK HDFC Bank Credit Card',None,1000,None,vb('1% to 10%'),None,None,CT_HDFC,{'dining':1}),
('hdfc-bank','Swiggy Ornge HDFC Bank Credit Card',None,500,None,vb('1% to 5%'),None,None,CT_HDFC,{'dining':1}),
('hdfc-bank','HDFC Bank Bharat Cashback Credit Card',None,500,None,vb('1% to 5%'),None,None,CT_HDFC,{'cashback':0.8}),
('hdfc-bank','6E Rewards IndiGo HDFC Bank Credit Card',None,500,None,vb('1% to 5%'),None,None,CT_HDFC,{'travel':1}),
('hdfc-bank','HDFC Bank MoneyBack Credit Card',None,500,None,vb('0.25% to 2%'),None,None,CT_HDFC,{}),
# Axis
('axis-bank','Axis Bank Horizon Credit Card',None,3000,None,vb('2% to 5%'),L(8),None,CT_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-horizon-credit-card','travel':0.8}),
('axis-bank','Axis Bank Olympus Credit Card',None,20000,None,vb('2% to 5%'),None,None,CT_AXIS,{'premium':1}),
('axis-bank','SpiceJet Axis Bank Voyage Black Credit Card',None,2000,None,vb('1.5% to 14%'),L(8),None,CT_AXIS,{'travel':1}),
('axis-bank','Airtel Axis Bank Credit Card',None,500,None,vb('1% to 25%')+';Highest cashback on Airtel bills and recharges',L(4),None,CT_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/airtel-axis-bank-credit-card','bills':1,'cashback':1}),
('axis-bank','Flipkart Axis Bank Super Elite Credit Card',None,500,None,vb('2% to 16%'),None,None,CT_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/flipkart-axis-bank-super-elite-credit-card','online':1,'cashback':0.8}),
('axis-bank','Axis Bank Privilege Credit Card',None,1500,None,vb('1% to 5%'),L(2),None,CT_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/privilege-credit-card-with-unlimited-benefits'}),
('axis-bank','Axis Bank My Wings Credit Card',None,500,None,vb('0.5% to 1%'),L(4),None,CT_AXIS,{}),
('axis-bank','Fibe Axis Bank Credit Card',0,0,None,vb('1% to 3%'),L(4),None,CT_AXIS,{}),
('axis-bank','Axis Bank Miles & More Credit Card',None,3500,None,vb('1% to 4%'),None,None,CT_AXIS,{'travel':1}),
('axis-bank','Samsung Axis Bank Signature Credit Card',None,500,None,vb('1% to 5%'),L(4),None,CT_AXIS,{}),
('axis-bank','Axis Bank Aura Credit Card',None,749,None,vb('1% to 5%'),None,None,CT_AXIS,{}),
('axis-bank','IKEA Family Axis Bank Credit Card',0,0,None,vb('1% to 5%'),None,None,CT_AXIS,{}),
('axis-bank','IndianOil Axis Bank Premium Credit Card',None,500,None,vb('0.5% to 4%'),None,None,CT_AXIS,{'fuel':0.85}),
('axis-bank','IndianOil Axis Bank Credit Card',None,500,None,vb('0.2% to 4%'),None,None,CT_AXIS,{'fuel':0.85,'official':'https://www.axis.bank.in/cards/credit-card/indianoil-axis-bank-credit-card'}),
('axis-bank','Axis Bank Buzz Credit Card',None,750,None,vb('0.5% to 2%'),None,None,CT_AXIS,{}),
('axis-bank','Axis Bank Rewards Credit Card',None,1000,None,vb('0.32% to 3.3%'),L(2),None,CT_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/rewards-credit-card'}),
('axis-bank','Axis Bank Primus Credit Card',None,300000,None,vb('1.5% to 3%'),None,None,CT_AXIS,{'premium':1}),
('axis-bank','IndiGo Axis Bank Credit Card',None,None,None,'IndiGo BluChips on spends',None,None,'https://www.axis.bank.in/cards/credit-card',{'src':'official','official':'https://www.axis.bank.in/cards/credit-card/indigo-axis-bank-credit-card','travel':1}),
('axis-bank','IndiGo Axis Bank Premium Credit Card',None,None,None,'IndiGo BluChips on spends',None,None,'https://www.axis.bank.in/cards/credit-card',{'src':'official','official':'https://www.axis.bank.in/cards/credit-card/indigo-axis-bank-premium-credit-card','travel':1}),
('axis-bank','Axis Bank Privilege Easy Credit Card',None,None,None,'Issued against a fixed deposit',None,None,'https://www.axis.bank.in/cards/credit-card',{'src':'official','easy':1,'official':'https://www.axis.bank.in/cards/credit-card/privilege-easy-credit-card'}),
('axis-bank','Axis Bank MY Zone Easy Credit Card',None,None,None,'Issued against a fixed deposit',None,None,'https://www.axis.bank.in/cards/credit-card',{'src':'official','easy':1,'official':'https://www.axis.bank.in/cards/credit-card/my-zone-easy-credit-card'}),
# ICICI
('icici-bank','ICICI Bank Emeralde Credit Card',None,12000,None,vb('1.5% to 4%'),None,None,CT_ICICI,{'premium':1,'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/emeralde-credit-card'}),
('icici-bank','Chennai Super Kings ICICI Bank Credit Card',None,500,None,vb('2% to 10%'),L(4),None,CT_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/csk-card'}),
('icici-bank','ICICI Bank Manchester United Signature Credit Card',None,2499,None,vb('0.5% to 3%'),L(8),None,CT_ICICI,{}),
('icici-bank','ICICI Bank Manchester United Platinum Credit Card',None,499,None,vb('0.5% to 2%'),L(4),None,CT_ICICI,{}),
('icici-bank','ICICI Bank Platinum Credit Card',0,0,None,vb('0.2% to 1%'),None,None,CT_ICICI,{}),
('icici-bank','ICICI Bank 1838 Reserve Credit Card',None,None,None,'Card listed on ICICI\'s site',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/1838-reserve-icici-credit-card','premium':1}),
('icici-bank','MakeMyTrip ICICI Bank Signature Credit Card',None,None,None,'Rewards on MakeMyTrip bookings',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/makemytrip/signature-credit-card','travel':1}),
('icici-bank','MakeMyTrip ICICI Bank Platinum Credit Card',None,None,None,'Rewards on MakeMyTrip bookings',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/makemytrip/platinum-credit-card','travel':1}),
('icici-bank','ICICI Bank Parakram Select Credit Card',None,None,None,'Card for defence personnel',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/parakram-cards/parakram-select','note':'For defence personnel'}),
('icici-bank','ICICI Bank RuPay Credit Card',None,None,None,'RuPay card that works on UPI',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/rupay-credit-card','upi':1}),
('icici-bank','ICICI Bank Alumni Credit Card',None,None,None,'Card for alumni of partner institutions',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/alumni-credit-card'}),
('icici-bank','ICICI Bank Credit Card against Fixed Deposit',None,None,None,'Issued against a fixed deposit',None,None,'https://www.icici.bank.in/personal-banking/cards/credit-card',{'src':'official','official':'https://www.icici.bank.in/personal-banking/cards/credit-card/credit-card-against-fixed-deposit','easy':1}),
# SBI extras
('sbi-card','Titan SBI Card',None,2999,None,vb('1.5% to 7.5%'),L(8),None,CT_SBI,{}),
('sbi-card','IndiGo SBI Card ELITE',None,4999,None,vb('1% to 5%'),L(8),None,CT_SBI,{'travel':1}),
('sbi-card','IndiGo SBI Card',None,None,None,'IndiGo BluChips on spends',None,None,'https://www.sbicard.com/en/personal/sbi-credit-card.page',{'src':'official','travel':1}),
('sbi-card','IRCTC RuPay SBI Card',None,500,None,vb('1% to 10%')+';Works on UPI','4 railway lounge visits a year',None,CT_SBI,{'rail':1,'upi':1}),
# MILES PRIME and MILES, 29 Dec 2026: earn rates, exclusions and ₹0.50 a credit on travel bookings: SBI's rewards-program-TnC-miles.pdf. PRIME lounges: BankBazaar and cardadvisor.in.
# MILES domestic visits: 4 a year from 10 Jan 2026 (SBI's lounge-benefits.pdf). Forex and fees: key fact statement.
('sbi-card','SBI Card MILES PRIME',2999,2999,1000000,'4 Travel Credits per ₹200 on travel, about 1% back when used for travel bookings;2 credits per ₹200 elsewhere, about 0.5% back','8 domestic and 4 international visits a year, up to 2 of each a quarter',2.5,'https://www.sbicard.com/sbi-card-en/assets/docs/pdf/tnc/rewards-program-TnC-miles.pdf',{'src':'official','official':'https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles-prime.page','excl':['Fuel','Wallet loads','Rent','School and education fees','Utility bills','Insurance','Government payments','EMI purchases','Cash withdrawals']}),
('sbi-card','SBI Card MILES',1499,1499,600000,'2 Travel Credits per ₹200 on travel, about 0.5% back when used for travel bookings;1 credit per ₹200 elsewhere, about 0.25% back','4 domestic visits a year',3,'https://www.sbicard.com/sbi-card-en/assets/docs/pdf/tnc/rewards-program-TnC-miles.pdf',{'src':'official','official':'https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles.page','excl':['Fuel','Wallet loads','Rent','School and education fees','Utility bills','Insurance','Government payments','EMI purchases','Cash withdrawals']}),
# Air India Signature and Yatra: issuance dates from SBI's customer-notices.page, read 29 Dec 2026.
('sbi-card','Air India SBI Signature Credit Card',None,4999,None,vb('1.5% to 4%'),L(8),None,CT_SBI,{'travel':1,'status':'SBI Card stopped issuing this card on 10 October 2024'}),
('sbi-card','Fabindia SBI Card',None,499,None,vb('1% to 5%'),None,None,CT_SBI,{}),
('sbi-card','Yatra SBI Card',None,499,None,vb('0.25% to 5%'),None,None,CT_SBI,{'travel':0.8,'status':'SBI Card stopped issuing this card on 28 March 2025'}),
# PhonePe SELECT BLACK: caps and exclusions from SBI's notice effective 1 Jul 2026 (PhonePe-Black-pdf-27Apr2026.pdf; read with cardinsider.com and cardadvisor.in).
# Point value and lounges: phonepe.com. Its reward lines are in PATCH (perks.py), which replaces the old insurance line.
('sbi-card','PhonePe SBI Card SELECT BLACK',1499,1499,300000,'10 points per ₹100 on recharges, bills and travel in the PhonePe app;5 points per ₹100 on online spends;1 point per ₹100 on other spends','4 domestic visits a year, 1 a quarter',3.5,'https://www.sbicard.com/en/personal/sbi-credit-card.page',{'src':'official','official':'https://www.sbicard.com/en/personal/credit-cards/rewards/phonepe-sbi-card-select-black.page','upi':0.6,'excl':['Fuel','Rent','Wallet loads','Education','Jewellery','Tolls','Gift shops','Government payments','EMI purchases','Utilities, insurance and UPI paid outside the PhonePe app']}),
('sbi-card','PhonePe SBI Card PURPLE',None,None,None,'PhonePe rewards on spends',None,None,'https://www.sbicard.com/en/personal/sbi-credit-card.page',{'src':'official','upi':0.6}),
]

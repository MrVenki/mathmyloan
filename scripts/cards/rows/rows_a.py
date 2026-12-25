# Rows: (issuer, name, joining, annual, waiverSpend, rewards bullets ';'-sep, lounge, forex, sourceUrl, extra dict)
BB_SBI='https://www.bankbazaar.com/sbi-credit-card.html'
SBI='https://www.sbicard.com/en/personal/sbi-credit-card.page'
SBI_EXCL=['Fuel','Rent','Government and tax payments','Wallet loads','Online gaming','EMI purchases']
BB_ICICI='https://www.bankbazaar.com/icici-credit-card.html'
BB_AXIS='https://www.bankbazaar.com/axis-credit-card.html'
BB_KOTAK='https://www.bankbazaar.com/kotak-credit-card.html'
BB_IDFC='https://www.bankbazaar.com/idfc-first-bank-credit-card.html'
BB_HDFC='https://www.bankbazaar.com/hdfc-credit-card.html'
ROWS=[
# ---- SBI Card ----
# SBI Card rows marked with SBI were checked on 25 Dec 2026: fees, waivers and forex from the key fact statement
# (https://www.sbicard.com/sbi-card-en/assets/docs/pdf/key-fact-statement.pdf), rewards and lounges from the card data in SBI below.
('sbi-card','SimplyCLICK SBI Card',499,499,100000,"10 points per ₹100 at partner sites such as Myntra, Swiggy, BookMyShow and Tata CLiQ;5 points per ₹100 on other online spends, up to 10,000 points a month;1 point per ₹100 elsewhere",None,3.5,SBI,{'src':'official'}),
# SimplySAVE UPI is not in SBI Card's own list or key fact statement by that name: fees and rates from BankBazaar and cardadvisor.in (RuPay version of SimplySAVE).
('sbi-card','SimplySAVE UPI SBI Card',499,499,100000,'10 points per ₹150 on groceries, dining, movies and department stores;1 point per ₹150 elsewhere',None,3.5,BB_SBI,{'upi':1}),
('sbi-card','SimplyCLICK Advantage SBI Card',499,499,100000,"10 points per ₹100 at partner sites such as Myntra, Swiggy, BookMyShow and Tata CLiQ;5 points per ₹100 on other online spends, up to 10,000 points a month;1 point per ₹100 elsewhere",None,3.5,SBI,{'src':'official'}),
('sbi-card','SimplySAVE Advantage SBI Card',499,499,100000,'10 points per ₹150 on groceries, department stores, dining and movies;1 point per ₹150 elsewhere',None,3.5,SBI,{'src':'official'}),
# AURUM earn rate, golf and fuel: https://www.sbicard.com/aurum/ . Points are worth ₹0.25 each.
('sbi-card','AURUM SBI Card',9999,9999,1200000,'4 points per ₹100 on all spends (fuel excluded);40,000 bonus points on paying the joining fee, worth ₹10,000;16 golf rounds and 12 golf lessons a year','Unlimited international visits and 4 domestic visits a quarter',1.99,SBI,{'src':'official','premium':1,'fuel':0}),
# ELITE's 10,000 points a month cap: cardinsider.com and cardadvisor.in. Exclusions: SBI Card (fuel, rent, wallet, government, gaming, EMI notices) and cardadvisor.in.
('sbi-card','SBI Card ELITE',4999,4999,1000000,'10 points per ₹100 on dining, department stores and groceries, up to 10,000 points a month;2 points per ₹100 elsewhere','6 international visits a year and 2 domestic a quarter',1.99,SBI,{'src':'official','excl':SBI_EXCL}),
("sbi-card","Doctor's SBI Card",1499,1499,200000,"5 points per ₹100 on medical supplies, travel bookings, spends abroad and Doctors' Day (1 July);1 point per ₹100 elsewhere",'4 international and 4 domestic visits a year',3.5,SBI,{'src':'official'}),
# PULSE lounge: 4 domestic visits, 1 a quarter; every Priority Pass visit is charged (Lounge-Benefits_TnC.pdf, Jan 2026).
('sbi-card','SBI Card PULSE',1499,1499,200000,'10 points per ₹100 at chemists, pharmacies, sports stores, dining and movies;2 points per ₹100 elsewhere','4 domestic visits a year, 1 a quarter',3.5,SBI,{'src':'official'}),
# ELITE Advantage: SBI Card says "5X" on a base of 2 points per ₹100; comparison sites say 5 points per ₹100. Until SBI gives the figure, show "5X" with no % back.
('sbi-card','SBI Card Elite Advantage',4999,4999,1000000,'5X reward points on dining, department stores and groceries, more than the 2 points per ₹100 you earn elsewhere;2 points per ₹100 elsewhere','6 international visits a year and 2 domestic a quarter',1.99,SBI,{'src':'official'}),
('sbi-card','SBI Card PRIME',2999,2999,300000,'10 points per ₹100 on movies, groceries, dining and department stores;20 points per ₹100 on your birthday, up to 2,000 points a year;2 points per ₹100 elsewhere','4 international and 8 domestic visits a year',3.5,SBI,{'src':'official','excl':SBI_EXCL}),
('sbi-card','Tata Neu Infinity SBI Card',1499,1499,300000,'5% NeuCoins on Tata Neu and partner Tata brands;1.5% NeuCoins elsewhere','8 domestic visits a year (2 a quarter, after ₹75,000 spend in the previous quarter) and 4 international',1.99,SBI,{'src':'official'}),
# Apollo SELECT rates: Apollo-SBI-Card-SELECT-FAQ.pdf. No ticket or dining offers, so low movies, dining and travel scores.
('sbi-card','Apollo SBI Card SELECT',1499,1499,300000,'10 points per ₹100 at Apollo 24|7 and Apollo Pharmacy, up to 5,000 points a month;2 points per ₹100 on movies, dining, entertainment and travel;1 point per ₹200 elsewhere','4 domestic visits a year, 1 a quarter',3.5,SBI,{'src':'official','movies':0.2,'dining':0.2,'travel':0.3}),
('sbi-card','CASHBACK SBI Card',999,999,200000,'5% cashback on online spends (up to ₹2,000 a statement);1% cashback offline;1% fuel surcharge waiver on ₹500 to ₹3,000',None,None,BB_SBI,{'official':'https://www.sbicard.com/en/faq/cashback-sbi-card-faq.page'}),
('sbi-card','Aditya Birla SBI Card SELECT',1499,1499,None,'20 points per ₹100 at Aditya Birla fashion stores','4 domestic visits a year',None,BB_SBI,{}),
('sbi-card','Aditya Birla SBI Card',499,499,None,'Extra points at Aditya Birla stores;5 points per ₹100 on dining, hotels and entertainment',None,None,BB_SBI,{}),
('sbi-card','OLA Money SBI Card',0,499,100000,'7% of Ola rides back as points;1% elsewhere',None,None,BB_SBI,{}),
('sbi-card','SBI Card PRIME Advantage',2999,2999,300000,'20 points per ₹100 on birthday and utility standing instructions;10 points on dining, department stores, groceries and movies;2 points elsewhere','4 international and 8 domestic visits a year',None,BB_SBI,{}),
('sbi-card','Paytm SBI Card SELECT',1499,1499,None,'5% back on Paytm Travel;2% on the Paytm app;1% elsewhere','4 domestic visits a year',None,BB_SBI,{}),
('sbi-card','Paytm SBI Card',499,499,None,'3% back on Paytm Travel;2% on the Paytm app;1% elsewhere',None,None,BB_SBI,{}),
('sbi-card','Flipkart SBI Card',500,500,350000,'7.5% cashback on Myntra;5% on Flipkart and Cleartrip;4% at select merchants;1% elsewhere',None,None,BB_SBI,{}),
('sbi-card','Reliance SBI Card',499,499,100000,'10 points per ₹100 on AJIO and JioMart;5 points at other Reliance stores, dining and movies',None,None,BB_SBI,{}),
('sbi-card','Reliance SBI Card PRIME',2999,2999,300000,'20 points per ₹100 on AJIO and JioMart;10 points at other Reliance stores','4 international and 2 domestic visits a quarter',None,BB_SBI,{}),
('sbi-card','SBI Unnati Credit Card',0,499,None,'Free for the first 4 years;1 point per ₹100;₹500 cashback on ₹50,000 yearly spend',None,None,BB_SBI,{'easy':1}),
('sbi-card','Shaurya SBI Card',250,250,50000,'5X points at CSD, dining, entertainment, department stores and groceries;1X elsewhere',None,None,BB_SBI,{'note':'For defence personnel'}),
('sbi-card','Shaurya SELECT SBI Card',0,1499,150000,'5X points at CSD, dining, entertainment, department stores and groceries;2X elsewhere','4 domestic visits a year',None,BB_SBI,{'note':'For defence personnel'}),
('sbi-card','BPCL SBI Card Octane',1499,1499,200000,'25 points per ₹100 on BPCL fuel and Bharat Gas;10 points on dining, groceries, department stores and movies','4 domestic visits a year',None,BB_SBI,{'fuel':0.95}),
('sbi-card','BPCL SBI Card',499,499,100000,'13X points (4.25% value back) on BPCL fuel;5X on groceries, department stores, dining and movies',None,None,BB_SBI,{}),
('sbi-card','IRCTC SBI Card Premier',1499,1499,200000,'Value back on IRCTC train bookings;3 points per ₹125 on dining;1 point per ₹125 elsewhere','8 railway lounge visits a year',None,BB_SBI,{}),
('sbi-card','IRCTC SBI Platinum Card',500,500,None,'Up to 10% value back on IRCTC rail bookings;1 point per ₹125 on other non-fuel spends','4 railway lounge visits a year',None,BB_SBI,{}),
('sbi-card','SBI Card Miles Elite',4999,4999,1500000,'6 Travel Credits per ₹200 on travel;2 per ₹200 elsewhere','6 international and 8 domestic visits a year',1.99,BB_SBI,{}),
# ---- ICICI ----
('icici-bank','MakeMyTrip ICICI Bank Credit Card',None,999,None,'Rewards on MakeMyTrip bookings',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/makemytrip/makemytrip-icici-credit-card'}),
('icici-bank','ICICI Bank Rubyx Credit Card',3000,2000,None,'25% off movie tickets up to ₹150, twice a month;Reward points on retail spends',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/rubyx-credit-card'}),
('icici-bank','ICICI Bank Sapphiro Credit Card',6500,3500,None,'Reward points on retail spends;Movie and dining offers','2 international visits a year and domestic airport lounges each quarter',None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/sapphiro-card'}),
('icici-bank','ICICI Bank HPCL Coral Credit Card',199,199,None,'2.5% cashback on fuel at HPCL pumps;2 points per ₹100 on other retail spends',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/hpcl-coral-credit-card'}),
('icici-bank','ICICI Bank Expressions Credit Card',499,499,None,'3 points per ₹100 (not on fuel);Movie discounts twice a month',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/expressions-card'}),
('icici-bank','ICICI Bank HPCL Super Saver Credit Card',500,500,None,'4% cashback on fuel at HPCL pumps and the HP Pay app, up to ₹200 a month, plus a 1% fuel surcharge waiver;Extra 1.5% back as HP Pay points on fuel bought through the HP Pay app;20 points per ₹100 on groceries, department stores and utilities, up to 400 points a month;2 points per ₹100 elsewhere',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/hpcl-super-saver'}),
('icici-bank','ICICI Bank Parakram Credit Card',0,0,None,'Card for defence personnel','2 domestic railway lounge visits',None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/parakram-cards/parakram','note':'For defence personnel'}),
('icici-bank','Adani One ICICI Bank Platinum Credit Card',750,750,None,'Reward points on Adani One, airports and travel',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/adani-icici-credit-card/platinum-card'}),
('icici-bank','Adani One ICICI Bank Signature Credit Card',5000,5000,None,'Reward points on Adani One, airports and travel',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/adani-icici-credit-card/signature-credit-card'}),
('icici-bank','Times Black ICICI Bank Credit Card',None,20000,None,'Super-premium lifestyle and travel benefits',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card','premium':1}),
('icici-bank','Emirates Skywards ICICI Bank Emeralde Credit Card',10000,10000,None,'2 Skywards Miles per ₹100','Domestic and international airport lounges',None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/emirates-emeralde-credit-card'}),
('icici-bank','Emirates Skywards ICICI Bank Sapphiro Credit Card',5000,5000,None,'1.5 Skywards Miles per ₹100;5,000 bonus miles every year',None,None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/emirates-sapphiro'}),
('icici-bank','Emirates Skywards ICICI Bank Rubyx Credit Card',1000,1000,None,'1 Skywards Mile per ₹100','1 domestic visit a quarter',None,BB_ICICI,{'official':'https://www.icici.bank.in/personal-banking/cards/credit-card/emirates-rubyx-credit-card'}),
# ---- Axis ----
('axis-bank','Axis Bank ACE Credit Card',499,499,None,'5% cashback on bill payments and recharges through Google Pay;4% on Swiggy, Zomato and Ola;1.5% on other spends','4 domestic visits a year',None,BB_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card'}),
('axis-bank','Axis Bank NEO Credit Card',250,250,None,'2 points per ₹200;10% off on select partner spends',None,None,BB_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-bank-neo-credit-card'}),
('axis-bank','Axis Bank SELECT Credit Card',3000,3000,800000,'10 EDGE points per ₹200;2X on retail shopping','Priority Pass: up to 12 international and 8 domestic visits a year',None,BB_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-bank-select-credit-card'}),
('axis-bank','Axis Bank My Zone Credit Card',500,500,None,'4 EDGE points per ₹200','4 domestic visits a year',3.5,BB_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-bank-my-zone-credit-card'}),
('axis-bank','Axis Bank Magnus Credit Card',12500,12500,2500000,'12 EDGE points per ₹200 up to ₹1.5 lakh a month;35 points per ₹200 above that','Unlimited domestic (with spend) and international via Priority Pass',2.0,BB_AXIS,{'official':'https://www.axis.bank.in/cards/credit-card/axis-bank-magnus-credit-card','premium':1}),
('axis-bank','Axis Bank Reserve Credit Card',50000,50000,3500000,'Super-premium travel and lifestyle benefits','Unlimited domestic and international (Priority Pass)',1.5,BB_AXIS,{'premium':1}),
('axis-bank','Axis Bank Atlas Credit Card',5000,5000,None,'5 EDGE Miles per ₹100 on Travel EDGE and direct airline and hotel spends;2 EDGE Miles per ₹100 elsewhere','8 to 18 domestic and 4 to 12 international visits a year by tier',3.5,BB_AXIS,{}),
# ---- Kotak (official listing for fees) ----
('kotak-mahindra-bank','Kotak UPI RuPay Credit Card',0,0,None,'3 points per ₹100 on UPI or card spends;1,000 points = ₹100',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'upi':1,'src':'official'}),
('kotak-mahindra-bank','Kotak 811 Credit Card',500,500,50000,'2 points per ₹100 online;1 point per ₹100 offline;500 bonus points on ₹3,000 spend in 30 days',None,3.5,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-811-credit-card.html',{'src':'official'}),
('kotak-mahindra-bank','League Platinum Credit Card',0,0,None,'8 points per ₹150',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/league-platinum-card.html',{'src':'official'}),
('kotak-mahindra-bank','IndianOil Kotak Credit Card',449,449,None,'4% back on IndianOil fuel;2% on dining and groceries;0.5% elsewhere',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official'}),
('kotak-mahindra-bank','Kotak White Credit Card',3000,3000,None,'White Pass milestone rewards',' Priority Pass; up to 4 international and 8 domestic visits',None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/white-credit-card.html',{'src':'official'}),
('kotak-mahindra-bank','Kotak Zen Credit Card',1500,1500,150000,'10 points per ₹150 on shopping;5 points per ₹150 elsewhere','2 domestic visits a quarter if you spent ₹75,000 in the previous quarter, and 3 Priority Pass visits abroad a year',3.5,'https://www.kotak.bank.in/content/dam/Kotak/files/key-fact-statement/key-fact-statement-kfs-zensignature.pdf',{'src':'official'}),
('kotak-mahindra-bank','811 #DreamDifferent Credit Card',250,0,None,'4 points per ₹100 online;1 point per ₹100 elsewhere;Secured against a fixed deposit',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','easy':1}),
('kotak-mahindra-bank','Kotak White Reserve Credit Card',12500,12500,None,'White Pass milestone rewards up to large yearly spends','Airport lounges',None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','premium':1}),
('kotak-mahindra-bank','Kotak Cashback+ Credit Card',0,750,None,'Cashback on everyday spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-cashback-plus-credit-card.html',{'src':'official','cashback':1}),
('kotak-mahindra-bank','Kotak Air Credit Card',0,999,None,'Air miles on spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','travel':1}),
('kotak-mahindra-bank','Kotak Air+ Credit Card',0,3000,None,'Air miles on spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-air-plus-credit-card.html',{'src':'official','travel':1}),
('kotak-mahindra-bank','PVR INOX Kotak Credit Card',0,499,None,'Movie benefits at PVR INOX',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/pvr-inox-kotak-credit-card.html',{'src':'official','movies':1}),
('kotak-mahindra-bank','IndiGo Kotak Credit Card',0,0,None,'IndiGo BluChips on spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','travel':1}),
('kotak-mahindra-bank','IndiGo Kotak Premium Credit Card',3000,3000,None,'IndiGo BluChips on spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/indigo-xl-credit-card.html',{'src':'official','travel':1}),
('kotak-mahindra-bank','Kotak Cashback+ Prime Credit Card',750,750,None,'Cashback on everyday spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','cashback':1}),
('kotak-mahindra-bank','Kotak Air+ Prime Credit Card',3000,3000,None,'Air miles on spends',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official','travel':1}),
('kotak-mahindra-bank','Kotak Infinite Credit Card',0,0,None,'Premium card (details on Kotak\'s site)',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official'}),
('kotak-mahindra-bank','Kotak Solitaire Credit Card',None,None,None,'Card for Kotak Solitaire banking customers',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-solitaire-credit-card.html',{'src':'official'}),
('kotak-mahindra-bank','Kotak Private Credit Card',None,None,None,'Card for Kotak Private banking customers',None,None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards.html',{'src':'official'}),
('kotak-mahindra-bank','NRI Royale Signature Credit Card',0,1000,None,'2 points per ₹200 abroad;1 point per ₹200 in India','Lounge access in India',None,'https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/nri-royale-signature-card.html',{'src':'official','note':'For NRI customers'}),
('kotak-mahindra-bank','Metro Kotak Credit Card',0,0,None,'Up to 1% cashback at METRO wholesale stores',None,None,BB_KOTAK,{}),
# ---- IDFC FIRST ----
('idfc-first-bank','IDFC FIRST Classic Credit Card',0,0,None,'3X points up to ₹20,000 a cycle, 10X above;Extra points on hotel and flight bookings','4 railway lounge visits a quarter',None,BB_IDFC,{}),
('idfc-first-bank','IDFC FIRST Wealth Credit Card',0,0,None,'3X points, 10X above ₹20,000 a cycle;Extra points on hotel and flight bookings','2 airport visits a quarter and 4 railway visits a quarter',None,BB_IDFC,{}),
('idfc-first-bank','IDFC FIRST Power Credit Card',None,199,None,'2.5% off on FASTag recharges;2X points on other retail and UPI spends',None,None,BB_IDFC,{'upi':1}),
('idfc-first-bank','IDFC FIRST SWYP Credit Card',None,499,None,'Points on UPI spends;Extra points on flight and hotel bookings','4 railway lounge visits a quarter',None,BB_IDFC,{'upi':1}),
('idfc-first-bank','IDFC FIRST Ashva Credit Card',None,2999,None,'Zero forex markup;Lifestyle benefits',None,0,'https://www.idfcfirst.bank.in/credit-card',{'src':'official'}),
('idfc-first-bank','IDFC FIRST Mayura Credit Card',None,5999,None,'Zero forex markup;Lifestyle benefits',None,0,'https://www.idfcfirst.bank.in/credit-card',{'src':'official'}),
('idfc-first-bank','IDFC FIRST EARN Credit Card',None,499,None,'1% cashback;Virtual RuPay card for UPI',None,None,'https://www.idfcfirst.bank.in/credit-card',{'src':'official','upi':1,'cashback':1}),
('idfc-first-bank','IDFC FIRST Digital Credit Card',None,199,None,'Virtual RuPay card for UPI',None,None,'https://www.idfcfirst.bank.in/credit-card',{'src':'official','upi':1}),
('idfc-first-bank','IndiGo IDFC FIRST Dual Credit Card',None,4999,None,'IndiGo BluChips on travel and lifestyle spends',None,None,'https://www.idfcfirst.bank.in/credit-card',{'src':'official','travel':1}),
('idfc-first-bank','IDFC FIRST Diamond Reserve Credit Card',None,3000,None,'Zero forex markup;Travel benefits',None,0,'https://www.idfcfirst.bank.in/credit-card',{'src':'official'}),
('idfc-first-bank','IDFC FIRST Gaj Credit Card',None,12500,1000000,'Invite-only;Zero forex markup',None,0,'https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/GAJ-TnC-Annual-Fee-Waiver-16-12-25.pdf',{'src':'official','premium':1}),
('idfc-first-bank','IDFC FIRST Quantum+ Credit Card',0,0,None,'Lifetime free card (details on IDFC FIRST\'s site)',None,None,BB_IDFC,{}),
('idfc-first-bank','LIC Classic IDFC FIRST Credit Card',0,0,None,'Rewards on LIC premium payments and other spends',None,None,BB_IDFC,{'insurance':0.8}),
('idfc-first-bank','LIC Select IDFC FIRST Credit Card',0,0,None,'Rewards on LIC premium payments and other spends',None,None,BB_IDFC,{'insurance':0.8}),
# ---- HDFC ----
('hdfc-bank','HDFC Bank Diners Club Privilege Credit Card',1000,1000,300000,'5X points on Swiggy and Zomato;4 points per ₹150 elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','Shoppers Stop Black HDFC Bank Credit Card',4500,4500,None,'7% back as points at Shoppers Stop;2% elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank PIXEL Play Credit Card',500,500,100000,'5% cashback on brand packs you choose and SmartBuy;3% on one e-commerce platform you pick;1% elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank PIXEL Go Credit Card',250,250,50000,'5% cashback on SmartBuy;1% elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','Tata Neu Infinity HDFC Bank Credit Card',1499,1499,300000,'5% NeuCoins on Tata Neu and partner brands;1.5% NeuCoins elsewhere',None,None,BB_HDFC,{'official':'https://www.hdfc.bank.in/credit-cards/tata-neu-infinity-hdfc-bank-credit-card'}),
('hdfc-bank','Tata Neu Plus HDFC Bank Credit Card',499,499,100000,'2% NeuCoins on Tata Neu and partner brands;1% elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','IndianOil HDFC Bank Credit Card',500,500,50000,'5% back as fuel points on IndianOil fuel;5% on groceries and bills;Up to 50 litres of free fuel a year',None,None,BB_HDFC,{'official':'https://hdfc.bank.in/credit-cards/indianoil-hdfc-bank-credit-card'}),
('hdfc-bank','Shoppers Stop HDFC Bank Credit Card',299,299,None,'3% back as points at Shoppers Stop;1% elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank MoneyBack+ Credit Card',500,500,50000,'20 points per ₹200 at listed brands (up to 2.5% value back);2 points per ₹200 elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank Freedom Credit Card',500,500,50000,'10 points per ₹200 at Swiggy, BookMyShow, BigBasket, OYO and Uber;1 point per ₹200 elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','Marriott Bonvoy HDFC Bank Credit Card',3000,3000,None,'8 Marriott Bonvoy points per ₹150 at Marriott hotels;4 on travel, dining and entertainment;2 elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank Regalia Gold Credit Card',2500,2500,400000,'20 points per ₹150 at M&S, Myntra, Nykaa and Reliance Digital (5X);4 points per ₹150 elsewhere',None,None,BB_HDFC,{}),
('hdfc-bank','HDFC Bank Diners Club Black Metal Edition',10000,10000,800000,'2X points on weekend dining;5 points per ₹150 elsewhere',None,None,BB_HDFC,{'premium':1}),
]

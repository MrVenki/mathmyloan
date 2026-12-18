BB_HSBC='https://www.bankbazaar.com/hsbc-credit-card.html'
BB_SC='https://www.bankbazaar.com/standard-chartered-credit-card.html'
BB_AMEX='https://www.bankbazaar.com/american-express-credit-card.html'
BB_BOB='https://www.bankbazaar.com/bank-of-baroda-credit-card.html'
BOB='https://bobcard.co.in/view-cards'
BB_IND='https://www.bankbazaar.com/indusind-credit-card.html'
IND='https://www.indusind.bank.in/in/en/personal/cards/credit-card.html'
BB_FED='https://www.bankbazaar.com/federal-bank-credit-card.html'
BB_CAN='https://www.bankbazaar.com/canara-bank-credit-card.html'
AMEX_PAUSE='American Express says it is not taking new card applications in India for now'
ROWS=[
# ---- HSBC ----
('hsbc','HSBC Visa Platinum Credit Card',0,0,None,'2 points per ₹150;5X points once yearly spend passes ₹4 lakh',None,None,BB_HSBC,{'official':'https://www.hsbc.bank.in/credit-cards/products/visa-platinum/'}),
('hsbc','HSBC Taj Credit Card',110000,110000,None,'5 points per ₹100 at Taj and Vivanta;1.5 points per ₹100 elsewhere','Unlimited international airport lounges',None,BB_HSBC,{'official':'https://www.hsbc.bank.in/credit-cards/products/taj/','premium':1}),
('hsbc','HSBC TravelOne Credit Card',4999,4999,800000,'4 points per ₹100 on flights, travel sites and forex;2 points per ₹100 elsewhere','6 domestic and 4 international visits a year',None,BB_HSBC,{'official':'https://www.hsbc.bank.in/credit-cards/products/travelone/'}),
('hsbc','HSBC Premier Credit Card',None,None,None,'Card for HSBC Premier customers',None,None,'https://www.hsbc.bank.in/credit-cards/',{'src':'official','official':'https://www.hsbc.bank.in/credit-cards/products/premier/','premium':1}),
('hsbc','HSBC RuPay Platinum Credit Card',None,None,None,'RuPay card that works on UPI',None,None,'https://www.hsbc.bank.in/credit-cards/',{'src':'official','official':'https://www.hsbc.bank.in/credit-cards/products/rupay-platinum-credit-card/','upi':1}),
('hsbc','HSBC RuPay Cashback Credit Card',None,None,None,'Cashback card on RuPay, works on UPI',None,None,'https://www.hsbc.bank.in/credit-cards/',{'src':'official','official':'https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/','upi':1,'cashback':0.7}),
# ---- Standard Chartered ----
('standard-chartered','Standard Chartered Smart Credit Card',499,499,120000,'2% cashback online, up to ₹1,000 a month;1% cashback offline, up to ₹500 a month',None,None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/smart-credit-card/'}),
('standard-chartered','Standard Chartered EaseMyTrip Credit Card',None,350,50000,'10X points at hotel and airline sites;2X on other retail','2 domestic visits a year',None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/easemytrip-credit-card/'}),
('standard-chartered','Standard Chartered Rewards Credit Card',0,1000,150000,'4 points per ₹150 on retail spends;Bonus 4 points per ₹150 when monthly spend passes ₹20,000','4 domestic visits a year',None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/rewards-credit-card/','excl':['Government payments','Insurance','Fuel']}),
('standard-chartered','Standard Chartered Ultimate Credit Card',None,5000,None,'5 points per ₹150 (1 point = ₹1);5% cashback at duty-free','Airport lounges worldwide',2.0,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/ultimate-card/','premium':1}),
('standard-chartered','Standard Chartered Platinum Rewards Credit Card',250,0,None,'5X points per ₹150 on fine dining and fuel;1X elsewhere',None,None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/platinum-rewards/'}),
('standard-chartered','Standard Chartered Super Value Titanium Credit Card',None,750,None,'5% cashback on fuel, phone and utility bills (capped);1 point per ₹150 elsewhere',None,None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/super-value-titanium/'}),
('standard-chartered','Standard Chartered Priority Visa Infinite Credit Card',None,None,None,'5X points per ₹150 abroad and on fashion;2X elsewhere','4 domestic visits a quarter',None,BB_SC,{'official':'https://www.sc.bank.in/credit-cards/priority-banking-visa-infinite/','note':'For Priority Banking customers'}),
('standard-chartered','Standard Chartered Manhattan Credit Card',None,None,None,'Card listed on Standard Chartered\'s site',None,None,'https://www.sc.bank.in/credit-cards/',{'src':'official','official':'https://www.sc.bank.in/credit-cards/manhattan-platinum/'}),
('standard-chartered','Standard Chartered DigiSmart Credit Card',None,None,None,'Card listed on Standard Chartered\'s site',None,None,'https://www.sc.bank.in/credit-cards/',{'src':'official','official':'https://www.sc.bank.in/credit-cards/digismart-card/'}),
('standard-chartered','Standard Chartered Beyond Credit Card',None,None,None,'Card listed on Standard Chartered\'s site',None,None,'https://www.sc.bank.in/credit-cards/',{'src':'official','official':'https://www.sc.bank.in/credit-cards/beyond-credit-card/','premium':1}),
# ---- Amex ----
('american-express','American Express Membership Rewards Credit Card',1000,4500,150000,'1 point per ₹50 (not on fuel, insurance, utilities or cash);1,000 bonus points a month on 4 spends totalling ₹1,500',None,None,BB_AMEX,{'status':AMEX_PAUSE,'excl':['Fuel','Insurance','Utilities','Cash withdrawals']}),
('american-express','American Express Platinum Reserve Credit Card',10000,10000,None,'1 point per ₹50;Shopping or movie vouchers worth ₹12,000 a year','Priority Pass for lounges in India',None,BB_AMEX,{'status':AMEX_PAUSE,'premium':1}),
('american-express','American Express Platinum Travel Credit Card',5000,5000,None,'1 point per ₹50;Travel vouchers at ₹1.9 lakh and ₹4 lakh yearly spend','8 domestic visits a year, up to 2 a quarter',None,BB_AMEX,{'status':AMEX_PAUSE,'official':'https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/'}),
('american-express','American Express Gold Card',None,None,None,'Membership Rewards points',None,None,'https://americanexpress.com/in/credit-cards/all-cards',{'src':'official','status':AMEX_PAUSE}),
('american-express','American Express Platinum Card',None,66000,None,'Charge card with premium travel benefits',None,None,'https://americanexpress.com/in/credit-cards/all-cards',{'src':'official','status':AMEX_PAUSE,'premium':1,'official':'https://www.americanexpress.com/in/charge-cards/platinum-card/'}),
# ---- BOBCARD ----
('bank-of-baroda','BOBCARD Vikram Credit Card',0,0,None,'5 points per ₹100 on groceries, movies and department stores;1 point elsewhere',None,3.0,BB_BOB,{'note':'For defence personnel','official':'https://www.bobcard.co.in/credit-card-types/vikram'}),
('bank-of-baroda','BOBCARD Indian Coast Guard Rakshamah Credit Card',0,0,None,'5X points on groceries and department stores;2 points elsewhere','8 visits a year',None,BB_BOB,{'note':'For Coast Guard personnel','official':'https://www.bobcard.co.in/credit-card-types/indian-coast-guard-rakshamah'}),
('bank-of-baroda','IRCTC BOBCARD',500,350,None,'Up to 40 points per ₹100 on IRCTC train tickets;4 points on groceries and department stores;2 points elsewhere','Up to 4 railway lounge visits a year',None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/irctc-credit-card'}),
('bank-of-baroda','Nainital Bank Renaissance BOBCARD',0,250,25000,'10 points on groceries, department stores and movies;4 points elsewhere',None,None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/nainital-bank-renaissance'}),
('bank-of-baroda','HPCL ENERGIE BOBCARD',499,499,50000,'24 points per ₹150 on fuel at HPCL outlets, up to 1,000 points a month;Extra 1.5% back as HP Pay points on fuel bought through the HP Pay app;1% fuel surcharge waiver on ₹400 to ₹5,000, up to ₹100 a month;10 points per ₹150 on utilities and department stores;2 points per ₹150 elsewhere','4 lounge visits a year, after ₹20,000 spend in the previous quarter',None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/fuel-credit-card-hpcl-energie'}),
('bank-of-baroda','Snapdeal BOBCARD',249,249,None,'5% back on Snapdeal;10 points on online shopping, groceries and department stores;4 points elsewhere',None,None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/snapdeal-bobcard'}),
('bank-of-baroda','Assam Rifles The Sentinel BOBCARD',0,0,None,'5X points on groceries and department stores;2 points elsewhere','8 visits a year',None,BB_BOB,{'note':'For Assam Rifles personnel','official':'https://www.bobcard.co.in/credit-card-types/assam-rifles-the-sentinel'}),
('bank-of-baroda','CMA One BOBCARD',1,0,None,'5 points on dining, online and utilities;1 point elsewhere','12 visits',2.0,BB_BOB,{'note':'For cost accountants','official':'https://www.bobcard.co.in/credit-card-types/cma-one'}),
('bank-of-baroda','BOBCARD Easy',0,0,None,'5 points on department stores and mobile spends',None,None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/easy'}),
('bank-of-baroda','BOBCARD Eterna',2499,2499,None,'15 points per ₹100 on travel, dining and online;1.5 to 3 points elsewhere','Unlimited domestic lounges',None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/eterna'}),
('bank-of-baroda','ICAI Exclusive BOBCARD',0,0,None,'5 points on dining, utilities and online;1 point elsewhere','12 visits',None,BB_BOB,{'note':'For chartered accountants','official':'https://www.bobcard.co.in/credit-card-types/icai-exclusive-bobcard'}),
('bank-of-baroda','ICSI Diamond BOBCARD',0,0,None,'5 points on dining, online and utilities','12 visits',2.0,BB_BOB,{'note':'For company secretaries','official':'https://www.bobcard.co.in/credit-card-types/icsi-diamond'}),
('bank-of-baroda','BOBCARD Premier',1000,1000,120000,'5X points on travel, dining and spends abroad','1 visit a quarter',None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/premier'}),
('bank-of-baroda','BOBCARD Select',750,750,70000,'5X points on dining and online',None,None,BB_BOB,{'official':'https://www.bobcard.co.in/credit-card-types/select'}),
('bank-of-baroda','BOBCARD Prime',0,0,None,'Secured against a fixed deposit;Points and cashback on spends',None,None,BB_BOB,{'easy':1,'official':'https://www.bobcard.co.in/credit-card-types/prime'}),
('bank-of-baroda','BOBCARD Cashback',None,None,None,'5% cashback on online spends;1% on other spends',None,None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-cashback'}),
('bank-of-baroda','BOBCARD Etihad Guest Premium',None,None,None,'6 Etihad Guest miles per ₹100 on Etihad;Bonus miles on spend milestones;Zero forex markup','Airport lounges',0,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-etihad-guest-premium'}),
('bank-of-baroda','BOBCARD Etihad Guest',None,None,None,'3 Etihad Guest miles per ₹100 on Etihad;Bonus miles on spend milestones','Airport lounges',1.0,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-etihad-guest'}),
('bank-of-baroda','BOBCARD Tiara',None,None,None,'Accelerated rewards;Health packages and memberships','Unlimited airport lounges',None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/tiara','premium':1}),
('bank-of-baroda','BOBCARD Scapia',None,None,None,'20% back as Scapia coins on travel booked in the Scapia app','Airport lounges',None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-scapia-credit-card','travel':1}),
('bank-of-baroda','BOBCARD Uni GoldX',0,0,None,'1% back in Uni coins;5% on Uni store purchases',None,None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-uni-goldx'}),
('bank-of-baroda','BOBCARD One',None,None,None,'Metal card with shopping rewards',None,None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/bobcard-one'}),
('bank-of-baroda','Indian Army Yoddha BOBCARD',0,0,None,'Memberships and rewards for Army personnel','Airport lounges',None,BOB,{'src':'official','note':'For Indian Army personnel','official':'https://www.bobcard.co.in/credit-card-types/indian-army-yoddha'}),
('bank-of-baroda','Indian Navy Varunah BOBCARD',None,None,None,'Reward points on every spend;Welcome gifts and insurance','Unlimited airport lounges',None,BOB,{'src':'official','note':'For Indian Navy personnel','official':'https://www.bobcard.co.in/credit-card-types/indian-navy-varunah'}),
('bank-of-baroda','PM SVANidhi BOBCARD',0,0,None,'Up to 51 interest-free days;Reward points',None,None,BOB,{'src':'official','note':'For street vendors under PM SVANidhi','official':'https://www.bobcard.co.in/credit-card-types/pm-svanidhi','easy':0.8}),
('bank-of-baroda','Ujjivan SFB Elite BOBCARD',0,0,None,'5X rewards on travel and dining','Airport lounges',None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/ujjivan-sfb-elite'}),
('bank-of-baroda','Ujjivan SFB Platinum BOBCARD',0,0,None,'5X rewards;Fuel surcharge waiver',None,None,BOB,{'src':'official','official':'https://www.bobcard.co.in/credit-card-types/ujjivan-sfb-platinum'}),
# ---- IndusInd ----
('indusind-bank','IndusInd Bank Platinum RuPay Credit Card',0,0,None,'2 points per ₹100 on UPI;1 point per ₹100 elsewhere',None,None,BB_IND,{'upi':1,'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/platinum-rupay-credit-card.html'}),
('indusind-bank','IndusInd Bank EazyDiner Credit Card',None,None,None,'10 points per ₹100 on dining, shopping and entertainment','2 domestic visits a quarter',None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/eazydiner-credit-card.html'}),
('indusind-bank','IndusInd Bank Nexxt Credit Card',None,None,None,'1 point per ₹150',None,None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/nexxt-credit-card.html'}),
('indusind-bank','IndusInd Bank Samman RuPay Credit Card',None,None,None,'1% cashback on retail spends up to ₹20,000 a cycle',None,None,BB_IND,{'note':'For government employees','official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/samman-credit-card.html'}),
('indusind-bank','IndusInd Bank Platinum Visa Credit Card',0,0,None,'1.5 points per ₹150 on retail',None,None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/platinum-visa-credit-card.html'}),
('indusind-bank','IndusInd Bank EazyDiner Platinum Credit Card',0,0,None,'Up to 2 points per ₹100;EazyDiner dining offers',None,None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/eazydiner-platinum-credit-card.html','dining':0.8}),
('indusind-bank','IndusInd Bank Legend Credit Card',0,0,None,'1 point per ₹100 on weekdays;2 points per ₹100 on weekends','Priority Pass membership',1.8,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/legend-credit-card.html'}),
('indusind-bank','IndusInd Bank Pinnacle Credit Card',None,None,None,'2.5 points per ₹100','Priority Pass, 1 international visit a quarter',None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/pinnacle-world-credit-card.html'}),
('indusind-bank','IndusInd Bank Tiger Credit Card',0,0,None,'Up to 6X points per ₹100','2 domestic visits a quarter and 2 international a year',1.5,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/tiger-credit-card.html'}),
('indusind-bank','IndusInd Bank Platinum Aura Edge Credit Card',0,0,None,'Up to 8X points on chosen categories;0.5 point per ₹100 elsewhere',None,None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/platinum-aura-edge-visa-and-mastercard-credit-card-easy-credit.html'}),
('indusind-bank','IndusInd Bank Avios Visa Infinite Credit Card',None,None,None,'Avios on spends;Up to 36,000 bonus Avios a year',None,None,BB_IND,{'official':'https://www.indusind.bank.in/in/en/personal/cards/credit-card/avios-visa-infinite-credit-card.html','travel':1,'premium':1}),
('indusind-bank','IndusInd Bank Secured Credit Card',None,None,None,'Issued against a fixed deposit',None,None,IND,{'src':'official','easy':1,'official':'https://induseasycredit.indusind.bank.in/customer/credit-card/secured-credit-card'}),
# ---- Federal ----
('federal-bank','Federal Bank Visa Signet Credit Card',None,None,75000,'3X points on electronics and apparel;2X on entertainment;1X elsewhere','1 domestic visit a quarter on ₹20,000 quarterly spend',3.5,BB_FED,{'official':'https://federalbank.co.in/visa-signet-credit-card'}),
('federal-bank','Federal Bank Visa Celesta Credit Card',None,None,300000,'3X points on travel and spends abroad;2X on dining','2 international visits a year',2.0,BB_FED,{}),
('federal-bank','Federal Bank Imperio Credit Card',None,None,150000,'3X points on groceries and healthcare;2X on utility bills;1X elsewhere','2 domestic visits a quarter on ₹40,000 quarterly spend',3.5,BB_FED,{}),
# ---- Canara ----
('canara-bank','Canara Bank RuPay Classic Credit Card',0,0,None,'Basic RuPay card;₹100 fee if yearly spend is under ₹12,000',None,None,BB_CAN,{'upi':0.8}),
('canara-bank','Canara Bank RuPay Platinum Credit Card',0,0,None,'2 points per ₹100 in shops and online;₹200 fee if yearly spend is under ₹50,000','2 domestic visits a quarter',None,BB_CAN,{'upi':0.8}),
('canara-bank','Canara Bank RuPay Select Secured Credit Card',0,0,None,'Secured card;2 points per ₹100 in shops and online;5% cashback on utility bills and restaurants, up to ₹50 a month','2 domestic a quarter and 2 international a year',None,BB_CAN,{'upi':0.8,'easy':1}),
('canara-bank','Canara Bank Visa Classic Credit Card',0,0,None,'Up to 2 points per ₹100',None,3.0,BB_CAN,{}),
('canara-bank','Canara Bank Visa Gold Credit Card',0,0,None,'2 points per ₹100 in shops and online',None,3.0,BB_CAN,{}),
('canara-bank','Canara Bank Visa Gold Secured Credit Card',0,0,None,'Secured card;2 points per ₹100 in shops and online',None,3.0,BB_CAN,{'easy':1}),
('canara-bank','Canara Bank Visa Platinum Credit Card',0,0,None,'₹200 fee if yearly spend is under ₹50,000',None,None,BB_CAN,{}),
('canara-bank','Canara Bank Visa Signature Credit Card',0,0,None,'₹1,000 fee if yearly spend is under ₹2 lakh',None,None,BB_CAN,{}),
('canara-bank','Canara Bank Mastercard Standard Credit Card',0,0,None,'2 points per ₹100 in shops and online',None,3.0,BB_CAN,{}),
('canara-bank','Canara Bank Mastercard World Credit Card',0,0,None,'2 points per ₹100 in shops and online','3 domestic a quarter and 2 international a year, with guests',None,BB_CAN,{}),
('canara-bank','Canara Bank Mastercard Gold Credit Card',0,0,None,'₹150 fee if yearly spend is under ₹25,000',None,None,BB_CAN,{}),
]

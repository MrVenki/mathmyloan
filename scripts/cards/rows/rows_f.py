BB_SBI='https://www.bankbazaar.com/sbi-credit-card.html'
BB_IOB='https://www.bankbazaar.com/iob-credit-card.html'
BB_INB='https://www.bankbazaar.com/indian-bank-credit-card.html'
S_SAVE='10 points per ₹150 on groceries, department stores, dining and movies;1 point per ₹150 elsewhere'
S_PRIME='20 points per ₹100 on utility standing instructions;10 points per ₹100 on dining, department stores and groceries;2 points elsewhere'
S_ELITE='5X points on dining, department stores and groceries;2 points per ₹100 elsewhere'
S_PLAT='5X points on dining, department stores and spends abroad;2 points elsewhere'
ROWS=[
('federal-bank','Scapia Federal Bank Credit Card',0,0,None,'10 Scapia Coins per ₹100 on eligible spends, about 2% back (5 coins per ₹100, about 1%, on the RuPay version);20 coins per ₹100 on travel booked in the Scapia app, about 4% back;5 Scapia Coins = ₹1, used for travel','Unlimited domestic lounges with ₹10,000 (Visa) or ₹15,000 (RuPay) spend in the billing month',0,'https://bankbazaar.com/credit-card/federal-bank-scapia-credit-card.html',{'official':'https://www.federal.bank.in/scapia','travel':1}),
('federal-bank','OneCard (Federal Bank)',0,0,None,'5X points on your top two spend categories each month;Points credited instantly in the app, no redemption fee',None,1.0,'https://www.federal.bank.in/onecard',{'src':'official','note':'OneCard is also issued with BOBCARD, CSB Bank, SBM Bank, South Indian Bank, Indian Bank and IDFC FIRST Bank'}),
('indian-overseas-bank','IOB Classic Credit Card',None,None,None,'0.20 back per ₹100',None,None,BB_IOB,{}),
('indian-overseas-bank','IOB Gold Credit Card',None,None,None,'0.20 back per ₹100',None,None,BB_IOB,{}),
('indian-overseas-bank','IOB Visa Platinum Credit Card',None,250,60000,'Reward points and select cashback',None,None,BB_IOB,{}),
('indian-overseas-bank','IOB Visa Signature Credit Card',None,750,100000,'Reward points',None,None,BB_IOB,{}),
('indian-overseas-bank','IOB RuPay Classic Credit Card',None,0,None,'1 point per ₹150 (a point is worth ₹0.25)',None,None,BB_IOB,{'upi':0.8}),
('indian-overseas-bank','IOB RuPay Platinum Credit Card',None,250,100000,'1 point per ₹100','1 domestic visit a quarter and 1 international a year',None,BB_IOB,{'upi':0.8}),
('indian-overseas-bank','IOB RuPay Select Credit Card',None,500,100000,'1 point per ₹100','2 domestic visits a quarter and 2 international a year',None,BB_IOB,{'upi':0.8}),
('indian-bank','Indian Bank Global Classic Credit Card',0,0,None,'50 paise back per ₹100, paid out at ₹500',None,None,BB_INB,{}),
('indian-bank','Indian Bank Global Gold Credit Card',0,0,None,'50 paise back per ₹100, paid out at ₹500',None,None,BB_INB,{}),
('indian-bank','Indian Bank Bharat Credit Card',0,0,None,'50 paise back per ₹100;Works only in India',None,None,BB_INB,{}),
('indian-bank','Indian Bank Platinum Credit Card',None,250,None,'1 point per ₹200;EMI option',None,None,BB_INB,{}),
# SBI Card partner-bank variants
('sbi-card','South Indian Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,3.5,BB_SBI,{}),
('sbi-card','South Indian Bank SBI Platinum Card',2999,2999,None,S_PLAT,'2 domestic visits a quarter',3.5,BB_SBI,{'official':'https://www.sbicard.com/en/personal/credit-cards/banking-partnership/south-india-bank-sbi-platinum-card.page'}),
('sbi-card','Karur Vysya Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,None,BB_SBI,{}),
('sbi-card','Karur Vysya Bank SBI Platinum Card',2999,2999,None,S_PLAT,'2 domestic visits a quarter',None,BB_SBI,{}),
('sbi-card','Karur Vysya Bank SBI Signature Card',4999,4999,None,'5X points on dining, department stores and supermarkets;2 points elsewhere','8 domestic visits a year, up to 2 a quarter',None,BB_SBI,{}),
('sbi-card','Punjab & Sind Bank SBI Card ELITE',4999,4999,1000000,S_ELITE,'6 international visits a year and 2 domestic a quarter',1.99,BB_SBI,{}),
('sbi-card','Punjab & Sind Bank SBI Card PRIME',2999,2999,300000,S_PRIME,'4 international and 8 domestic visits a year',None,BB_SBI,{}),
('sbi-card','Punjab & Sind Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,None,BB_SBI,{}),
('sbi-card','UCO Bank SBI Card ELITE',4999,4999,1000000,S_ELITE,'6 international visits a year and 2 domestic a quarter',1.99,BB_SBI,{}),
('sbi-card','UCO Bank SBI Card PRIME',2999,2999,300000,S_PRIME,'4 international and 8 domestic visits a year',None,BB_SBI,{}),
('sbi-card','UCO Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,None,BB_SBI,{}),
('sbi-card','City Union Bank SBI Card PRIME',2999,2999,300000,S_PRIME,'8 domestic and 4 international visits a year',None,BB_SBI,{}),
('sbi-card','City Union Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,None,BB_SBI,{}),
('sbi-card','Karnataka Bank SBI Card PRIME',2999,2999,300000,S_PRIME,'8 domestic and 4 international visits a year',None,BB_SBI,{}),
('sbi-card','Karnataka Bank SimplySAVE SBI Card',499,499,100000,S_SAVE,None,None,BB_SBI,{}),
('sbi-card','Landmark Rewards SBI Card',499,499,None,'Up to 25 points per ₹100 at Landmark group stores (Lifestyle, Max, Spar)',None,None,BB_SBI,{}),
]

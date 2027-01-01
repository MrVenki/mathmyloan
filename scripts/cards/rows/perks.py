# Extra benefits and eligibility gathered 2026-12-16 from card listings, rewritten in our own words.
# PERKS: card name -> list of benefit lines (shown as pros / benefit bullets).
# INCOME: card name -> minimum income text. ELIG: issuer -> general eligibility lines.
PERKS = {
 # SBI Card
 'SimplyCLICK SBI Card': ['₹500 Amazon gift card when you pay the joining fee', 'E-vouchers worth ₹2,000 each when online spends reach ₹1 lakh and ₹2 lakh in a year', '1% fuel surcharge waiver, up to ₹100 a month'],
 'SimplySAVE UPI SBI Card': ['2,000 bonus points when you spend ₹2,000 in the first 60 days', 'Annual fee reversed on ₹1 lakh yearly spend', '1% fuel surcharge waiver, up to ₹100 a month'],
 'SimplySAVE Advantage SBI Card': ['500 bonus points when you spend ₹1,000 in the first 30 days', '1% fuel surcharge waiver, up to ₹100 a month'],
 'SimplyCLICK Advantage SBI Card': ['₹500 Amazon gift card on joining', 'E-vouchers worth ₹2,000 each when online spends reach ₹1 lakh and ₹2 lakh in a year', '1% fuel surcharge waiver, up to ₹100 a month'],
 'AURUM SBI Card': ['4 free movie tickets a month on BookMyShow, up to ₹250 off each', 'Club Marriott membership and digital subscriptions to Mint and The Wall Street Journal for a year', 'A free airport spa visit every quarter in India', '1% fuel surcharge waiver, up to ₹250 a month'],
 'SBI Card Elite Advantage': ['Welcome e-gift voucher worth ₹5,000', 'Free movie tickets worth up to ₹6,000 a year', 'Up to 50,000 bonus points a year as spending reaches ₹3 lakh, ₹4 lakh, ₹5 lakh and ₹8 lakh', '1% fuel surcharge waiver, up to ₹250 a month'],
 "Doctor's SBI Card": ['₹1,500 Yatra voucher on joining', 'Professional indemnity cover of ₹20 lakh', '₹5,000 voucher when yearly spend reaches ₹5 lakh', '1% fuel surcharge waiver, up to ₹250 a month'],
 'SBI Card PULSE': ['Noise smartwatch on paying the joining fee', 'FITPASS PRO and Netmeds First memberships every year', '₹1,500 voucher when yearly spend reaches ₹4 lakh', 'Free Priority Pass membership for two years, with every visit charged'],
 'Tata Neu Infinity SBI Card': ['1,499 NeuCoins (worth ₹1,499) once you pay the joining fee', 'Works with UPI apps if you choose the RuPay version', '1% fuel surcharge waiver, up to ₹500 a month'],
 'Apollo SBI Card SELECT': ['₹1,500 Apollo 24|7 voucher on paying the joining fee', 'FITPASS PRO membership for a year', 'Free health check-up when you spend ₹50,000 in the first 90 days', 'Noise smartwatch when yearly spend reaches ₹6 lakh', 'Works with UPI apps if you choose the RuPay version', '1% fuel surcharge waiver, up to ₹100 a month'],
 'SBI Card PRIME': ['Welcome e-gift voucher worth ₹3,000 from brands such as Pantaloons, Shoppers Stop and Yatra', '8 domestic and 4 international lounge visits a year', '₹1,000 Pizza Hut voucher when you spend ₹50,000 in a quarter', '₹7,000 voucher when yearly spend reaches ₹5 lakh', '1% fuel surcharge waiver, up to ₹250 a month'],
 'SBI Card ELITE': ['Welcome e-gift voucher worth ₹5,000', 'Free movie tickets worth up to ₹6,000 a year', 'Up to 50,000 bonus points a year as spending reaches ₹3 lakh, ₹4 lakh, ₹5 lakh and ₹8 lakh', '1% fuel surcharge waiver, up to ₹250 a month'],
 'IRCTC SBI Platinum Card': ['350 bonus points on a first spend of ₹500 within 60 days', '4 railway lounge visits a year', '1% fuel surcharge waiver, up to ₹100 a month'],
 'IRCTC SBI Card Premier': ['1,500 points (worth ₹1,500) once you pay the first-year fee', '2,500 points at ₹50,000 yearly travel spend, and 5,000 points at ₹1 lakh', '1% fuel surcharge waiver, up to ₹250 a month'],  # IRCTCPremiertnc.pdf s.12
 'BPCL SBI Card': ['2,000 bonus points (worth ₹500) on joining', 'Annual fee waived on ₹1 lakh yearly spend', '1% fuel surcharge waiver, up to ₹100 a month'],
 'Flipkart SBI Card': ['₹250 Flipkart voucher on joining', 'Annual fee reversed on ₹3.5 lakh yearly spend', '1% fuel surcharge waiver, up to ₹400 a month'],
 'CASHBACK SBI Card': ['Up to 2 add-on cards with no annual fee', 'Cashback is credited automatically within two days of your next statement', '1% fuel surcharge waiver on ₹500 to ₹3,000, up to ₹100 a statement'],
 # Added 29 Dec 2026 from SBI Card's own pages and booklets, unless noted in the row file.
 'SBI Card Miles Elite': ['5,000 Travel Credits after you pay the fee and spend ₹1 lakh in 60 days', '20,000 bonus Travel Credits at ₹12 lakh yearly spend', 'An extra domestic lounge visit for every ₹1 lakh you spend, up to 15 a year'],
 'SBI Card MILES PRIME': ['3,000 Travel Credits after you pay the fee and spend ₹60,000 in 60 days', '10,000 bonus Travel Credits at ₹8 lakh yearly spend', 'An extra domestic lounge visit for every ₹1 lakh you spend, up to 12 a year'],
 'SBI Card MILES': ['1,500 Travel Credits after you pay the fee and spend ₹30,000 in 60 days', '5,000 bonus Travel Credits at ₹5 lakh yearly spend'],
 'PhonePe SBI Card SELECT BLACK': ['₹1,500 PhonePe gift voucher after you pay the joining fee', '₹5,000 travel voucher at ₹5 lakh yearly spend', '1% fuel surcharge waiver, up to ₹250 a statement'],
 'BPCL SBI Card Octane': ['6,000 bonus points (worth ₹1,500) on joining', '1% fuel surcharge waiver at BPCL pumps, up to ₹100 a month'],
 'Shaurya SBI Card': ['1,000 bonus points on paying the first-year fee', '1% fuel surcharge waiver, up to ₹100 a statement'],
 'Shaurya SELECT SBI Card': ['₹7,000 Pantaloons or Yatra voucher at ₹5 lakh yearly spend', '₹500 Pizza Hut voucher when you spend ₹50,000 in a quarter', '1,500 points on paying the renewal fee', '1% fuel surcharge waiver, up to ₹250 a statement'],
 'Reliance SBI Card': ['₹500 Reliance Retail voucher on joining'],
 'Reliance SBI Card PRIME': ['₹3,000 Reliance Retail voucher on joining'],
 'Karnataka Bank SBI Card PRIME': ['Welcome e-gift voucher worth ₹3,000', '8 domestic and 4 international lounge visits a year', '₹1,000 Pizza Hut voucher on ₹50,000 spend in a quarter', 'Annual fee waived on ₹3 lakh yearly spend'],
 'Karnataka Bank SimplySAVE SBI Card': ['2,000 bonus points when you spend ₹2,000 in the first 60 days', 'Annual fee waived on ₹1 lakh yearly spend', '1% fuel surcharge waiver, up to ₹100 a month'],
 'City Union Bank SimplySAVE SBI Card': ['2,000 bonus points when you spend ₹2,000 in the first 60 days', 'Annual fee waived on ₹1 lakh yearly spend', '1% fuel surcharge waiver, up to ₹100 a month'],
 # HDFC Bank
 'HDFC Bank INFINIA Credit Card': ['Priority Pass with access to 1,000+ airport lounges worldwide', 'Free golf games and green fee waivers at select courses', 'Forex markup of just 2%', 'Air accident cover of ₹3 crore and overseas medical cover', 'Fuel surcharge waiver up to ₹1,000 a month'],
 'HDFC Bank Diners Club Privilege Credit Card': ['Swiggy One and Times Prime memberships', 'Buy one, get one movie tickets on BookMyShow at weekends', '3 lounge visits a quarter', 'Air accident cover and overseas medical cover included'],
 'Shoppers Stop Black HDFC Bank Credit Card': ['₹1,500 voucher and Shoppers Stop Black membership', 'Lounge access in India and abroad every quarter', 'Large air accident and overseas hospital cover', 'Fuel surcharge waiver up to ₹500 a month'],
 'HDFC Bank Millennia Credit Card': ['1,000 points when you pay the joining fee', '₹1,000 voucher or a lounge visit on ₹1 lakh spend in a quarter', 'Fuel surcharge waiver up to ₹250 a month'],
 'HDFC Bank PIXEL Play Credit Card': ['Fuel surcharge waiver up to ₹250 a month'],
 'HDFC Bank PIXEL Go Credit Card': ['Fuel surcharge waiver up to ₹250 a month'],
 'Tata Neu Infinity HDFC Bank Credit Card': ['1,499 NeuCoins on your first spend', 'Up to 8 domestic lounge visits a year on ₹50,000 quarterly spend, plus international visits', 'Annual fee waived on ₹3 lakh yearly spend', 'Fuel surcharge waiver up to ₹500 a month'],
 'Tata Neu Plus HDFC Bank Credit Card': ['499 NeuCoins on your first spend', 'Up to 4 domestic lounge visits a year', 'Annual fee waived on ₹1 lakh yearly spend'],
 'IndianOil HDFC Bank Credit Card': ['Annual fee waived on ₹50,000 yearly spend', 'Fuel surcharge waiver up to ₹250 a month'],
 'Shoppers Stop HDFC Bank Credit Card': ['₹500 Shoppers Stop voucher and First Citizen membership'],
 'HDFC Bank MoneyBack+ Credit Card': ['500 points when you pay the joining fee', '₹500 voucher on ₹50,000 spend in a quarter', 'Annual fee waived on ₹50,000 yearly spend'],
 'HDFC Bank Freedom Credit Card': ['500 points when you pay the joining fee', 'Annual fee waived on ₹50,000 yearly spend'],
 'Marriott Bonvoy HDFC Bank Credit Card': ['A free hotel night each year, plus up to 3 more on ₹6, 9 and 15 lakh spend', 'Marriott Silver Elite status and 10 Elite Night Credits', '12 domestic and 12 international lounge visits a year', '8 golf games a year'],
 'HDFC Bank Regalia Gold Credit Card': ['Swiggy One and MMT Black memberships', '₹1,500 Myntra or Nykaa voucher on ₹1.5 lakh spend in a quarter', 'Flight vouchers worth ₹5,000 at ₹5 lakh and ₹7.5 lakh yearly spend', 'Domestic and Priority Pass international lounge visits', 'Annual fee waived on ₹4 lakh yearly spend'],
 'HDFC Bank Diners Club Black Metal Edition': ['Unlimited airport lounge access', '6 golf games a quarter', '10,000 bonus points on ₹4 lakh spend in a quarter', 'Club Marriott, Amazon Prime and Swiggy One memberships', 'Annual fee waived on ₹8 lakh yearly spend'],
 # ICICI Bank
 'MakeMyTrip ICICI Bank Credit Card': ['₹1,000 MakeMyTrip voucher on paying the joining fee', 'You get two cards, a RuPay card you can use on UPI and a Mastercard'],
 'ICICI Bank Emeralde Private Metal Credit Card': ['Taj Epicure Plus and EazyDiner Prime memberships and 12,500 points on joining', 'Unlimited golf rounds or lessons every month', 'EaseMyTrip vouchers at ₹4 lakh and ₹8 lakh yearly spend', 'Buy one, get one movie tickets on BookMyShow twice a month', 'No cancellation charges on domestic flight and hotel bookings up to ₹12,000', 'Annual fee waived on ₹10 lakh yearly spend'],
 'ICICI Bank Coral Credit Card': ['A free railway lounge visit every quarter', 'A free airport lounge visit a quarter if you spent ₹75,000 in the previous quarter', '25% off BookMyShow movie tickets twice a month if you spent ₹25,000 in the previous quarter'],
 'ICICI Bank Rubyx Credit Card': ['25% off movie tickets up to ₹150, twice a month, if you spent ₹25,000 in the previous quarter', '3,000 bonus points at ₹3 lakh yearly spend, then 1,500 for every further ₹1 lakh, up to 15,000 a year', '2 railway lounge visits a quarter', '1% fuel surcharge waiver on ₹400 to ₹4,000'],
 # Re-checked 1 Jan 2027; sources are noted beside the rows in rows_a.py.
 'Aditya Birla SBI Card SELECT': ['6,000 points (worth ₹1,500) after you pay the joining fee', '1% fuel surcharge waiver, up to ₹100 a month'],
 'Aditya Birla SBI Card': ['2,000 welcome points (worth ₹500) within 60 days of paying the fee'],
 'SBI Card PRIME Advantage': ['A ₹3,000 e-gift voucher after you pay the joining fee'],
 'SBI Unnati Credit Card': ['1% fuel surcharge waiver on ₹500 to ₹3,000, up to ₹100 a month'],
 'Adani One ICICI Bank Platinum Credit Card': ['Flight vouchers worth ₹2,000 if you spend ₹10,000 within 60 days of activation', '8 premium lounge upgrades a year', '25% off, up to ₹100, on BookMyShow movie tickets twice a month if you spent ₹25,000 in the previous quarter', '1% fuel surcharge waiver on fuel up to ₹4,000'],
 'Adani One ICICI Bank Signature Credit Card': ['Flight vouchers worth ₹5,000 if you spend ₹25,000 within 60 days of activation', '16 premium lounge upgrades a year', '2 Pranaam airport assistance services a year, the second after ₹3 lakh spend', '4 valet parking uses a year', 'Buy one, get up to ₹500 off the second BookMyShow ticket, twice a month, if you spent ₹25,000 in the previous quarter', '1% fuel surcharge waiver on fuel up to ₹4,000'],
 'ICICI Bank Sapphiro Credit Card': ['Welcome vouchers from Tata CLiQ, EaseMyTrip, Croma and EazyDiner', '1 round of golf for every ₹50,000 spent in the previous month, up to 4 a month', '1% fuel surcharge waiver on fuel up to ₹4,000'],
 'ICICI Bank Expressions Credit Card': ['1% fuel surcharge waiver on ₹400 to ₹4,000 at HPCL pumps', 'Choose from over 175 card designs'],
 'ICICI Bank HPCL Coral Credit Card': ['1% fuel surcharge waiver on ₹400 to ₹4,000 at HPCL pumps'],
 'ICICI Bank HPCL Super Saver Credit Card': ['2,000 reward points as a joining benefit', '25% off, up to ₹100, on BookMyShow movie tickets twice a month if you spent ₹25,000 in the previous quarter'],
 'ICICI Bank Parakram Credit Card': ['1% fuel surcharge waiver'],
 'Emirates Skywards ICICI Bank Emeralde Credit Card': ['Skywards Gold membership if you spend ₹15 lakh in a card year, with at least ₹50,000 of it on Emirates.com', 'Buy one, get up to ₹750 off the second BookMyShow ticket, 4 times a month, if you spent ₹25,000 in the previous quarter', '1% fuel surcharge waiver on fuel up to ₹4,000'],
 'Emirates Skywards ICICI Bank Sapphiro Credit Card': ['Silver membership continues each year you spend ₹5 lakh', 'Buy one, get up to ₹500 off the second BookMyShow ticket, twice a month, if you spent ₹25,000 in the previous quarter', '1% fuel surcharge waiver on ₹400 to ₹4,000'],
 'Emirates Skywards ICICI Bank Rubyx Credit Card': ['Skywards Blue membership', '1% fuel surcharge waiver on ₹400 to ₹4,000'],
 # Axis Bank
 'Axis Bank Burgundy Private Credit Card': ['No annual fee while you hold an Axis Burgundy Private relationship', 'No forex markup on spends abroad', '50 domestic and 4 international golf rounds or lessons a year', '8 airport meet-and-assist services a year'],
 'Axis Bank ACE Credit Card': ['1% fuel surcharge waiver, up to ₹500 a month', 'Joining fee returned if you spend ₹10,000 within 45 days'],
 'Flipkart Axis Bank Credit Card': ['₹250 Flipkart voucher on a first spend within 30 days, if you paid the joining fee', 'Annual fee waived on yearly spend above ₹3.5 lakh', '1% fuel surcharge waiver, up to ₹400 a month', 'Discounts at partner restaurants'],
 'Axis Bank NEO Credit Card': ['Up to ₹300 cashback on your first utility bill paid within 30 days of getting the card'],
 'Axis Bank SELECT Credit Card': ['10,000 EDGE points (worth ₹2,000) on your first spend within 30 days', '6 rounds of golf a year', 'Buy one, get one movie ticket on District, up to ₹250 off twice a month, if you spent ₹25,000 in the previous 3 months'],
 'Axis Bank My Zone Credit Card': ['A year of SonyLIV Premium after your first spend within 30 days', '1% fuel surcharge waiver, up to ₹400 a month'],
 'Axis Bank Magnus Credit Card': ['4 international guest lounge visits a year'],
 'Axis Bank Reserve Credit Card': ['Unlimited domestic and international lounge access, with guest visits', 'Free golf rounds every year', 'Forex markup of just 1.5%', 'Free movie tickets on BookMyShow'],
 'Axis Bank Atlas Credit Card': ['2,500 EDGE Miles on your first spend', '2,500 EDGE Miles at ₹3 lakh yearly spend, 2,500 more at ₹7.5 lakh and 5,000 more at ₹15 lakh', 'Up to 18 domestic and 12 international lounge visits as you move up its tiers'],
 'Axis Bank Privilege Credit Card': ['12,500 EDGE points on joining', '₹5,000 vouchers for every ₹2.5 lakh spend'],
 # Kotak
 'Kotak 811 Credit Card': ['500 points when you spend ₹3,000 in the first 30 days', 'Annual fee waived on ₹50,000 yearly spend', 'Free PVR tickets on ₹75,000 yearly spend'],
 'League Platinum Credit Card': ['5,000 points (worth ₹500) on joining', '8 points per ₹150 spent', 'Cover against fraud on a lost or stolen card'],
 'IndianOil Kotak Credit Card': ['1,000 points when you spend ₹500 in the first 30 days', '₹2 lakh personal accident cover'],
 'Kotak White Credit Card': ['Up to 4 international and 8 domestic lounge visits a year', 'Milestone benefits worth up to ₹27,000 a year'],
 'Kotak Zen Credit Card': ['Bonus points at ₹3 lakh and ₹6 lakh yearly spend', '2 domestic lounge visits a quarter if you spent ₹75,000 in the previous quarter, and 3 international visits a year'],
 '811 #DreamDifferent Credit Card': ['1% fuel surcharge waiver and a railway surcharge waiver'],
 'Kotak White Reserve Credit Card': ['Milestone benefits worth up to ₹67,000 a year', 'Airport lounge access'],
 'NRI Royale Signature Credit Card': ['Domestic lounge access in India', 'Fuel and railway surcharge waivers'],
 'Metro Kotak Credit Card': ['Cashback at METRO wholesale stores', 'Up to 48 days interest free'],
 # IDFC FIRST
 'IDFC FIRST Private Credit Card': ['No forex markup on spends abroad', 'Unlimited golf in India and an international round every quarter', 'Welcome points worth ₹12,500 when the first-year fee is paid', 'Points worth ₹1 each on travel booked in the IDFC FIRST app'],
 'IDFC FIRST Millennia Credit Card': ['₹500 voucher on ₹5,000 spend in the first 30 days', '4 railway lounge visits a quarter', '25% off movie tickets, up to ₹100, once a month', '₹2 lakh personal accident cover'],
 'IDFC FIRST Classic Credit Card': ['₹500 voucher on ₹5,000 spend in the first 30 days', '4 railway lounge visits a quarter', '25% off movie tickets every month'],
 'IDFC FIRST Select Credit Card': ['₹500 voucher on ₹5,000 spend in the first 30 days', 'Airport and railway lounge visits every quarter', '₹1 crore air accident cover and trip cancellation cover up to ₹10,000', 'Buy one, get one movie ticket a month after ₹20,000 spend in the previous month'],
 'IDFC FIRST Wealth Credit Card': ['Airport and railway lounge visits every quarter', 'Golf rounds or lessons every month', 'Buy one, get one movie tickets every month', '₹1 crore air accident cover'],
 'IDFC FIRST WOW! Credit Card': ['No forex markup on spends abroad', 'Up to ₹200 cashback on your first four UPI payments with the optional UPI card (₹199 plus GST), for a limited period'],
 'IDFC FIRST Power Credit Card': ['Welcome benefits worth ₹2,250', 'Up to 5% savings on fuel at HPCL', '₹2 lakh personal accident cover'],
 'IDFC FIRST SWYP Credit Card': ['₹500 Amazon voucher on ₹5,000 spend', 'Monthly bonus points as your spending grows', '4 railway lounge visits a quarter', 'Roadside assistance'],
 # YES Bank
 'YES Bank FinBooster Credit Card': ['Credit shield of ₹2.5 lakh', 'Monthly partner offers on Zepto, Swiggy and Goibibo'],
 'YES Bank MARQUEE Credit Card': ['40,000 welcome points and ET Prime membership', 'Unlimited international lounge access and 6 domestic visits a quarter', 'Forex markup of just 1%', 'Buy one, get one movie tickets and 4 golf green fee waivers a year'],
 'YES Bank RESERV Credit Card': ['Domestic and international lounge access', 'Forex markup of just 1.75%', 'Joining fee waived on ₹40,000 spend in 30 days'],
 'YES Bank ELITE+ Credit Card': ['2 domestic lounge visits a quarter', '25% off BookMyShow tickets', 'Golf green fee waivers and lessons', 'Joining fee waived on ₹20,000 spend in 30 days'],
 'YES Bank SELECT Credit Card': ['A domestic lounge visit every quarter', 'Golf green fee waivers and lessons', 'Joining fee waived on ₹10,000 spend in 30 days'],
 'YES Bank ACE Credit Card': ['Joining fee waived on ₹5,000 spend in the first month', 'Lost card and electronics cover'],
 'YES Bank Wellness Plus Credit Card': ['2 domestic lounge visits a quarter', 'A yearly health check-up and fitness sessions every month'],
 'YES Bank Wellness Credit Card': ['2 domestic lounge visits a quarter', 'Yearly health, eye and dental check-ups'],
 'YES Bank ANQ Phi Credit Card': ['3 international lounge visits a year'],
 'YES Bank POP-CLUB Credit Card': ['Joining benefits worth ₹5,000 on Blinkit, Cleartrip and Zomato'],
 'YES Bank RIO Credit Card': ['2 domestic lounge visits a quarter'],
 'Uni YES Bank Credit Card': ['No forex markup on spends abroad', '1% back as Uni Coins on all spends'],
 'YES Private Prime Credit Card': ['₹9,000 Oberoi vouchers as a welcome benefit', 'Forex markup of just 0.5%', 'Concierge service'],
 # Standard Chartered
 'Standard Chartered Rewards Credit Card': ['4 domestic lounge visits a year', 'Extra points on months you spend over ₹20,000'],
 'Standard Chartered EaseMyTrip Credit Card': ['Instant discounts on EaseMyTrip hotels and flights', '2 domestic lounge visits a year'],
 'Standard Chartered Ultimate Credit Card': ['6,000 bonus points on paying the joining fee', '5% cashback at duty-free stores', 'Access to 1,000+ airport lounges worldwide', 'Forex markup of just 2%'],
 'Standard Chartered Super Value Titanium Credit Card': ['5% cashback on fuel, phone and utility bills, within monthly caps'],
 'Standard Chartered Priority Visa Infinite Credit Card': ['Extra points on overseas spends', 'Domestic lounge visits every quarter and Priority Pass', 'Air accident and overseas medical cover'],
 'Standard Chartered Platinum Rewards Credit Card': ['Extra points on dining and fuel'],
 # HSBC
 'HSBC Visa Platinum Credit Card': ['₹500 cashback on ₹5,000 spend in the first month', '5X points once yearly spend crosses ₹4 lakh', 'Fuel surcharge waiver up to ₹3,000 a year'],
 'HSBC Live+ Credit Card': ['₹1,000 cashback when you log in to the app and spend ₹25,000 in the first 30 days', '2 domestic and 1 international lounge visits a year', 'Annual fee waived if you spend more than ₹2 lakh a year'],
 'HSBC Premier Credit Card': ['20,000 bonus points once you start using the card', 'Forex markup of just 0.99%', 'Unlimited lounge access in India and abroad, with 8 guest visits', '1% fuel surcharge waiver on ₹400 to ₹4,000', 'International travel insurance for lost luggage and delays', 'Buy one, get one movie tickets on BookMyShow and District'],
 'HSBC Taj Credit Card': ['Taj InnerCircle Platinum membership and free stays at Taj hotels', 'Unlimited international lounge access', 'Buy one, get one movie tickets twice a month'],
 'HSBC TravelOne Credit Card': ['₹1,000 cashback and a ₹3,000 hotel voucher on ₹10,000 spend in 30 days', '6 domestic and 4 international lounge visits a year', '4 golf rounds and 12 lessons a year', 'Buy one, get one movie tickets twice a month'],
 # BOBCARD
 'BOBCARD Vikram Credit Card': ['3 months of Disney+ Hotstar on activation', 'Built-in insurance cover'],
 'BOBCARD Indian Coast Guard Rakshamah Credit Card': ['1,000 reward points on activation', 'Amazon Prime for a year on ₹1 lakh spend', '8 lounge visits and 4 golf sessions a year'],
 'IRCTC BOBCARD': ['1,000 bonus points on a ₹1,000 spend in the first 45 days', 'Up to 4 railway lounge visits a year'],
 'Nainital Bank Renaissance BOBCARD': ['Annual fee waived on ₹25,000 yearly spend', 'Complimentary insurance'],
 'HPCL ENERGIE BOBCARD': ['500 bonus points on ₹5,000 spend in the first 60 days', '25% off movie tickets on the District app, up to ₹100, twice a month', '4 lounge visits a year', 'Annual fee waived on ₹50,000 yearly spend'],
 'Snapdeal BOBCARD': ['₹500 Snapdeal vouchers on joining'],
 'Assam Rifles The Sentinel BOBCARD': ['1,000 reward points on activation', 'Amazon Prime for a year on ₹1 lakh spend in 90 days', '8 lounge visits and 4 golf sessions a year', '3 free add-on cards'],
 'CMA One BOBCARD': ['4,000 reward points a quarter on ₹1 lakh spend', '12 lounge visits a year', 'Forex markup of just 2%'],
 'BOBCARD Easy': ['3 add-on cards free for life', 'Up to 50 days interest free'],
 'BOBCARD Eterna': ['Unlimited domestic lounge access', 'Bonus rewards on ₹50,000 spend in 60 days and ₹5 lakh in a year', 'Buy one, get one movie ticket and golf benefits'],
 'ICAI Exclusive BOBCARD': ['4,000 reward points a quarter on ₹1 lakh spend', '12 lounge visits a year', '3 free add-on cards'],
 'ICSI Diamond BOBCARD': ['12 lounge visits a year', 'Forex markup of just 2%', 'Accident and professional indemnity cover'],
 'BOBCARD Premier': ['A lounge visit every quarter', 'Annual fee waived on ₹1.2 lakh yearly spend'],
 'BOBCARD Select': ['Annual fee waived on ₹70,000 yearly spend', 'Up to 3 free add-on cards'],
 'BOBCARD Prime': ['Issued against a fixed deposit of ₹15,000 or more, with no income proof needed', 'Up to 3 free add-on cards'],
}
# Minimum income where a listing gives one for the card.
INCOME = {
 'Equitas Tiga Credit Card': '₹4.2 lakh a year',
 'HSBC Taj Credit Card': 'Age 25 to 75, Indian citizens only',
 'HSBC Premier Credit Card': 'HSBC Premier customers only, with ₹50 lakh average quarterly balance, or ₹3 lakh net monthly salary credited to HSBC, or an HSBC home loan of ₹1.15 crore',
 'ICICI Bank Emeralde Private Metal Credit Card': 'By invitation', 'IDFC FIRST Private Credit Card': 'By invitation', 'Axis Bank Burgundy Private Credit Card': 'By invitation',
 'HDFC Bank INFINIA Credit Card': 'By invitation',
 'IDFC FIRST Millennia Credit Card': '₹3 lakh a year', 'IDFC FIRST Select Credit Card': '₹12 lakh a year',  # card pages, 25 Dec 2026
 'SBI Card ELITE': '₹60,000 a month', 'Air India SBI Signature Credit Card': '₹60,000 a month',
 'SBI Card PRIME': '₹32,000 a month', 'SimplyCLICK SBI Card': '₹20,000 a month', 'SimplySAVE UPI SBI Card': '₹20,000 a month',
 'BPCL SBI Card': '₹20,000 a month', 'Yatra SBI Card': '₹20,000 a month', 'SBI Card PULSE': '₹2 lakh a year',
 'Axis Bank SELECT Credit Card': '₹6 lakh a year', 'Axis Bank Atlas Credit Card': '₹12 lakh a year (salaried), ₹15 lakh (self-employed)',
 'HSBC Visa Platinum Credit Card': '₹4 lakh a year', 'HSBC Live+ Credit Card': 'Age 18 to 65 and income of ₹6 lakh a year if salaried; age 25 to 65 and ₹12 lakh a year if self-employed', 'HSBC TravelOne Credit Card': '₹4 lakh a year',
 'YES Private Prime Credit Card': 'By invitation',
}
ELIG = {
 'sbi-card': ['Age 21 or older', 'Salaried, self-employed or a pensioner with a regular income'],
 'icici-bank': ['Age 21 or older', 'Salaried applicants usually need about ₹20,000 a month; self-employed about ₹2.4 lakh a year'],
 'axis-bank': ['Age 18 to 70', 'Resident Indian or NRI', 'Most cards need about ₹15,000 a month'],
 'hdfc-bank': ['Age 21 or older', 'Salaried or self-employed with a regular income'],
 'kotak-mahindra-bank': ['Age 18 or older', 'Resident Indian, salaried or self-employed'],
 'idfc-first-bank': ['Age 18 or older', 'Salaried or self-employed'],
 'yes-bank': ['Age 21 to 60', 'Salaried or self-employed with a stable income'],
 'standard-chartered': ['Age 18 to 65', 'Living in a city where the bank issues cards', 'A regular monthly income'],
 'hsbc': ['Age 18 to 65', 'Living in a city where the bank issues cards'],
 'bank-of-baroda': ['Age 18 to 65'],
}

# Points transfer: card name -> (programme, partners, note). Partners are airline and hotel programmes.
_HDFC = ['Air India Maharaja Club', 'Singapore Airlines KrisFlyer', 'Qatar Airways Privilege Club', 'Etihad Guest', 'Air Canada Aeroplan', 'Marriott Bonvoy', 'Accor ALL']
# Axis list after the April and September 2026 changes: Marriott Bonvoy and Club ITC left, Accor and Qatar came back (pointsfly.ai and pointsmath.com partner tables, Dec 2026).
_AXIS = ['Accor ALL', 'Air Canada Aeroplan', 'Flying Blue', 'Air India Maharaja Club', 'The British Airways Club', 'Cathay Asia Miles', 'Ethiopian ShebaMiles', 'Etihad Guest', 'Finnair Plus', 'JAL Mileage Bank', 'Qantas Frequent Flyer', 'Qatar Airways Privilege Club', 'Singapore Airlines KrisFlyer', 'Thai Royal Orchid Plus', 'Turkish Airlines Miles&Smiles', 'United MileagePlus', 'Vietnam Airlines Lotusmiles', 'Wyndham Rewards', 'AirAsia Rewards', 'Hilton Honors', 'IHG One Rewards', 'IndiGo BluChip', 'Lufthansa Miles & More', 'Orchid Rewards', 'Postcard Sunshine Club', 'Radisson Rewards', 'SpiceJet SpiceClub']
_HSBC = ['Air India Maharaja Club', 'Singapore Airlines KrisFlyer', 'Qatar Airways Privilege Club', 'Etihad Guest', 'Turkish Airlines Miles&Smiles', 'Marriott Bonvoy', 'Accor ALL', 'Shangri-La Circle']
_AMEX = ['Air India Maharaja Club', 'Singapore Airlines KrisFlyer', 'Qatar Airways Privilege Club', 'Cathay Asia Miles', 'Virgin Atlantic Flying Club', 'Marriott Bonvoy']
_SBIT = ['Air India Maharaja Club', 'Air Canada Aeroplan', 'Cathay Asia Miles', 'Qantas Frequent Flyer', 'Emirates Skywards', 'Turkish Airlines Miles&Smiles', 'United MileagePlus', 'Accor ALL', 'Club ITC']
# rewards-program-TnC-miles.pdf, read 29 Dec 2026.
_SBIT_NOTE = 'Air India, Air Canada, Cathay and Qantas are at 1:1; Emirates, Turkish Airlines, United, Accor and Club ITC need 2 credits for 1.'
_KOTAK = ['Air India Maharaja Club', 'Accor ALL', 'Air Canada Aeroplan', 'Qatar Airways Privilege Club', 'United MileagePlus', 'Marriott Bonvoy']
TRANSFER = {
 # airindia.com partner page (read 1 Jan 2027): Times Black 1:1. The ICICI cards at 6:1 are at the end of this file.
 'Times Black ICICI Bank Credit Card': ('ICICI Bank reward points', ['Air India Maharaja Club'], 'Points move 1:1.'),
 'Equitas PowerMiles Credit Card': ('Equitas reward points', ['Air India Maharaja Club'], 'Points move 1:1.'),
 'Axis Bank Burgundy Private Credit Card': ('EDGE Reward Points', _AXIS, 'Points move at 5 to 4, the best rate on any Axis card.'),
 'HDFC Bank INFINIA Credit Card': ('HDFC reward points', _HDFC, 'Up to 1.5 lakh points a month across transfers and SmartBuy redemptions.'),
 'HDFC Bank Diners Club Black Credit Card': ('HDFC reward points', _HDFC, ''),
 'HDFC Bank Diners Club Black Metal Edition': ('HDFC reward points', _HDFC, ''),
 'HDFC Bank Regalia Gold Credit Card': ('HDFC reward points', _HDFC, 'Transfer rates are lower than on Infinia and Diners Black.'),
 'Axis Bank Atlas Credit Card': ('EDGE Miles', _AXIS, 'Since 1 January 2027, 2 EDGE Miles become 1 mile with most partners. AirAsia, Hilton, IHG, IndiGo, Lufthansa, Orchid, Postcard, Radisson and SpiceJet give 1 for 1. You can move up to 1.2 lakh EDGE Miles a year to those nine and 30,000 to all the others together, and each transfer costs ₹199 plus GST.'),
 # Magnus and SELECT yearly limits: Card Insider (16 Dec 2026), CardAdvisor; same split in Axis's transfer terms. Partner groups as in the Atlas notice.
 'Axis Bank Magnus Credit Card': ('EDGE Reward Points', _AXIS, 'Most partners give 2 miles for 5 points; some, including Accor and Qatar Airways, give 1 for 5. You can move up to 4 lakh points a year to AirAsia, Hilton, IHG, IndiGo, Lufthansa, Orchid, Postcard, Radisson and SpiceJet, and 1 lakh to all the others together.'),
 'Axis Bank Reserve Credit Card': ('EDGE Reward Points', _AXIS, 'Yearly transfer limits apply.'),
 'Axis Bank Olympus Credit Card': ('EDGE Reward Points', _AXIS, 'Yearly transfer limits apply.'),
 'Axis Bank SELECT Credit Card': ('EDGE Reward Points', _AXIS, 'Most partners give 1 mile for 10 points. You can move up to 4 lakh points a year to AirAsia, Hilton, IHG, IndiGo, Lufthansa, Orchid, Postcard, Radisson and SpiceJet, and 1 lakh to all the others together.'),
 'Axis Bank Privilege Credit Card': ('EDGE Reward Points', _AXIS, 'Transfers are at a lower rate than on Magnus and Reserve, with a yearly limit.'),
 'Axis Bank Rewards Credit Card': ('EDGE Reward Points', _AXIS, 'Transfers are at a lower rate than on Magnus and Reserve, with a yearly limit.'),
 'HSBC TravelOne Credit Card': ('HSBC reward points', _HSBC, 'Most partners at 1:1.'),
 'HSBC Premier Credit Card': ('HSBC reward points', _HSBC, 'Most partners at 1:1. Points never expire.'),
 'American Express Membership Rewards Credit Card': ('Membership Rewards points', _AMEX, ''),
 'American Express Platinum Travel Credit Card': ('Membership Rewards points', _AMEX, ''),
 'American Express Platinum Reserve Credit Card': ('Membership Rewards points', _AMEX, ''),
 'American Express Platinum Card': ('Membership Rewards points', _AMEX, ''),
 'SBI Card Miles Elite': ('Travel Credits', _SBIT, _SBIT_NOTE),
 'SBI Card MILES PRIME': ('Travel Credits', _SBIT, _SBIT_NOTE),
 'SBI Card MILES': ('Travel Credits', _SBIT, _SBIT_NOTE),
 'AURUM SBI Card': ('SBI Card reward points', ['Air India Maharaja Club', 'Qatar Airways Privilege Club', 'Club ITC'], ''),
 'Kotak Air Credit Card': ('Air Miles', _KOTAK, 'Minimum 1,000 miles a transfer.'),
 'Kotak Air+ Credit Card': ('Air Miles', _KOTAK, 'Minimum 1,000 miles a transfer.'),
 'Kotak Air+ Prime Credit Card': ('Air Miles', _KOTAK, 'Minimum 1,000 miles a transfer.'),
 'Kotak Solitaire Credit Card': ('Air Miles', _KOTAK, 'Minimum 2,000 miles a transfer.'),
 'Kotak White Credit Card': ('White Pass points', ['Air India Maharaja Club'], 'At 3 points to 1 Maharaja Point.'),
 'Kotak White Reserve Credit Card': ('White Pass points', ['Air India Maharaja Club'], 'At 3 points to 1 Maharaja Point.'),
 'YES Bank MARQUEE Credit Card': ('YES reward points', ['Air India Maharaja Club'], 'Minimum 2,000 points a transfer.'),
 'YES Bank RESERV Credit Card': ('YES reward points', ['Air India Maharaja Club'], 'Minimum 2,000 points a transfer.'),
 'YES Bank ELITE+ Credit Card': ('YES reward points', ['Air India Maharaja Club'], 'Minimum 2,000 points a transfer.'),
}
# Co-branded travel cards: points or miles land straight in the partner's programme.
DIRECT = [
 ('emirates skywards', 'Emirates Skywards'), ('indigo', 'IndiGo BluChips'), ('6e rewards', 'IndiGo BluChips'), ('etihad', 'Etihad Guest'),
 ('air india', 'Air India Maharaja Club'), ('marriott', 'Marriott Bonvoy'), ('intermiles', 'InterMiles'), ('miles & more', 'Lufthansa Miles & More'),
 ('spicejet', 'SpiceJet SpiceClub'), ('taj', 'Taj InnerCircle'), ('tata neu', 'Tata NeuCoins'),
]

# Points with a single use and no transfer. Text completes "Points can be redeemed only as ...".
REDEEM_ONLY = {
 'Adani One ICICI Bank Platinum Credit Card': 'payment on the Adani One app or website, for flights, hotels, duty-free shopping and other Adani services',
 'Adani One ICICI Bank Signature Credit Card': 'payment on the Adani One app or website, for flights, hotels, duty-free shopping and other Adani services',
 'MakeMyTrip ICICI Bank Credit Card': 'myCash (₹1 each), which you can use only on MakeMyTrip',
 # SBI booklets, read 29 Dec 2026: Reliance s.11.6 (both cards), IRCTC s.11.3, OLA s.11.4.
 'Reliance SBI Card': 'Reliance Retail vouchers (₹0.25 a point)',
 'Reliance SBI Card PRIME': 'Reliance Retail vouchers (₹0.25 a point)',
 'IRCTC SBI Card Premier': 'AC train tickets on IRCTC (₹1 a point). They move to your IRCTC loyalty account by the 15th of each month',
 'IRCTC SBI Platinum Card': 'AC train tickets on IRCTC (₹1 a point). They move to your IRCTC loyalty account by the 15th of each month',
 'OLA Money SBI Card': 'OLA Money wallet balance (₹1 a point), added to your wallet automatically',
 'Apollo SBI Card SELECT': 'Apollo Health Credits, which you can use only at Apollo',
}

# Field corrections checked against more than one listing (2026-12-16).
PATCH = {
 # Re-checked 1 Jan 2027; sources are noted beside the rows in rows_a.py.
 'ICICI Bank Sapphiro Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹6,00,000 in a year', 'eligibility': ['Age 21 or older', 'Salaried: ₹75,000 a month', 'Self-employed: ₹9 lakh a year']},
 'ICICI Bank Expressions Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹1,50,000 in a year'},
 'ICICI Bank HPCL Super Saver Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹1,50,000 in a year'},
 'Adani One ICICI Bank Platinum Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹3,00,000 in a year'},
 'Adani One ICICI Bank Signature Credit Card': {'eligibility': ['Age 21 or older', 'Salaried: ₹75,000 a month', 'Self-employed: ₹9 lakh a year'], 'feeWaiver': 'Annual fee waived if you spend more than ₹6,00,000 in a year'},
 'Times Black ICICI Bank Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹25,00,000 in a year', 'eligibility': ['Age 21 or older', 'Salaried: ₹2 lakh a month', 'Self-employed: ₹24 lakh a year'], 'cons': ['Points are worth only ₹0.40 each against your card bill']},
 'Emirates Skywards ICICI Bank Emeralde Credit Card': {'eligibility': ['Age 21 or older', 'Salaried: ₹2.5 lakh a month', 'Self-employed: ₹30 lakh a year'], 'cons': ['The annual fee cannot be waived by spending']},
 'Emirates Skywards ICICI Bank Sapphiro Credit Card': {'eligibility': ['Age 21 or older', 'Salaried: ₹1.5 lakh a month', 'Self-employed: ₹18 lakh a year'], 'cons': ['The annual fee cannot be waived by spending']},
 # feeFreeYears: years before the annual fee starts, read by consOf in src/cards.js.
 'SBI Unnati Credit Card': {'feeFreeYears': 4, 'feeWaiver': 'No annual fee for the first 4 years', 'eligibility': ['Age 21 or older', 'A fixed deposit of ₹25,000 or more with SBI, which secures the card']},
 'SBI Card PRIME Advantage': {'eligibility': ['Age 21 or older', 'A fixed deposit with SBI, which secures the card']},
 'Axis Bank SELECT Credit Card': {'eligibility': ['Age 18 to 70', 'Resident Indian or NRI', 'Minimum income: ₹6 lakh a year']},
 'Axis Bank Atlas Credit Card': {'eligibility': ['Age 18 to 70', 'Resident of India', 'Minimum income: ₹12 lakh a year (salaried), ₹15 lakh (self-employed)'], 'cons': ['From 1 July 2027 the annual fee is ₹10,000 plus GST', 'Since 1 January 2027, most airline transfers need 2 EDGE Miles for 1 mile']},
 'Marriott Bonvoy HDFC Bank Credit Card': {'eligibility': ['Age 21 to 60 (salaried) or 21 to 65 (self-employed)', 'Salaried: gross income above ₹1 lakh a month', 'Self-employed: income tax return above ₹15 lakh a year'], 'cons': ['The annual fee cannot be waived by spending']},
 # Magnus: joining fee nil and who can get a new card, from Axis's live fee terms (mitc-credit-cards.pdf, replaced 30 Dec 2026; read 1 Jan 2027
 # with curl, as WebFetch serves the older copy). New waiver rule: Axis's Magnus revision notice. Residents only: BankBazaar.
 'Axis Bank Magnus Credit Card': {'eligibility': ['Age 18 to 70', 'Resident of India', '₹30 lakh or more held with Axis Bank, or an active Burgundy salary account with a net salary of ₹2 lakh or more a month'],
   'feeWaiver': 'Annual fee waived if you spend ₹25,00,000 or more in a year',
   'cons': ['New cards go only to customers with ₹30 lakh or more with Axis Bank, or a Burgundy salary account with ₹2 lakh or more net salary a month', 'From 1 July 2027 the annual fee is ₹15,000 plus GST. Spending will no longer waive it: you will need ₹30 lakh or more with Axis Bank, or a Burgundy salary account with regular salary credits']},
 # MakeMyTrip: two cards, RuPay on UPI and 1 myCash = ₹1 from ICICI's 2024 launch notice (about-us/news-room).
 # ICICI says 'over ₹3 lakh' for both (card pages, 29 Dec 2026).
 'MakeMyTrip ICICI Bank Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹3,00,000 in a year', 'cons': ['Spends abroad earn no myCash']},
 # Reliance s.11.5: UPI at Reliance Retail stores earns the base rate only.
 'Reliance SBI Card': {'cons': ['On the RuPay version, UPI payments at Reliance stores earn only 1 point per ₹100']},
 'Reliance SBI Card PRIME': {'cons': ['On the RuPay version, UPI payments at Reliance stores earn only 2 points per ₹100']},
 'ICICI Bank Rubyx Credit Card': {'feeWaiver': 'Annual fee waived if you spend more than ₹3,00,000 in a year'},
 # SBI notice from 1 Jul 2026: no points on 'UPI (non-PhonePe App spends)'. 2,000 cap on other spends: cardinsider.com (10 Dec 2026), bankbazaar.com (18 Dec 2026).
 # catalogue False: the general 'rewards catalogue' text is wrong for this card.
 'PhonePe SBI Card SELECT BLACK': {'catalogue': False, 'cons': ['UPI payments earn points only in the PhonePe app'], 'rewardBullets': ['10 points per ₹100 on recharges, bills and travel in the PhonePe app, up to 1,500 points a month', '10 points per ₹100 on insurance paid in the PhonePe app, up to 500 points a month', '5 points per ₹100 on online spends, up to 1,000 points a month', '1 point per ₹100 on other spends, including scan-and-pay UPI in the PhonePe app, up to 2,000 points a month']},
 'HSBC Premier Credit Card': {'joiningFee': 12000, 'annualFee': 20000, 'feeWaiver': 'Renewal fee waived while you remain a qualifying HSBC Premier customer',
   'forexMarkupPct': 0.99, 'lounge': 'Unlimited domestic and international lounge access, plus 8 international guest visits a year', 'baseRewardPct': 3,
   'rewards': '3 reward points per ₹100, and points move 1:1 to airline and hotel partners',
   'rewardBullets': ['3 reward points per ₹100 on all spends', 'Up to 12X points on hotels, flights and car rentals booked through HSBC Travel with Points', 'Points move 1:1 to airline and hotel partners and never expire', 'Insurance, utilities and education earn the base rate, on up to ₹1 lakh a month'],
   'features': {'rewards': 0.95, 'travel': 0.95, 'premium': 1, 'insurance': 0.8, 'education': 0.8, 'bills': 0.6, 'welcome': 0.7}},
 'IDFC FIRST Private Credit Card': {'baseRewardPct': 1.67},
 # IDFC FIRST: zero forex on every card from 9 Sep 2026, and points still earned abroad. The bank first said they would
 # stop on 26 Oct 2026, then reversed it (Credit-Card-Communication-13-Sep-26.pdf); some comparison sites still show the first notice.
 # Earn rates as separate lines from the banks' pages (2026-12-18), so % back can be worked out.
 'IDFC FIRST Millennia Credit Card': {'lounge': '4 railway lounge visits a quarter, after ₹20,000 spend in the previous calendar month', 'rewardBullets': ["10 points per ₹200 (10X) on dining, travel, spends abroad and on your birthday", "3 points per ₹200 (3X) on other spends", "1 point per ₹200 on utilities, insurance, railways and FASTag", "Zero forex markup on international spends", "₹500 welcome voucher when you spend ₹5,000 within 30 days", "1% fuel surcharge waiver, up to ₹200 a month", "Interest from 8.5% to 46.2% a year"]},
 'IDFC FIRST Select Credit Card': {'lounge': '1 domestic airport lounge visit a quarter, after ₹20,000 spend in the previous calendar month', 'rewardBullets': ["10 points per ₹200 (10X) on dining, travel, spends abroad and on your birthday", "3 points per ₹200 (3X) on other spends", "1 point per ₹200 on utilities, insurance, railways and FASTag", "Zero forex markup on international spends", "₹500 gift voucher when you spend ₹5,000 within 30 days", "1% fuel surcharge waiver, up to ₹300 a statement cycle", "Interest from 8.5% to 46.2% a year"]},
 'IDFC FIRST WOW! Credit Card': {'baseRewardPct': 0.5, 'rewardBullets': ["4 points per ₹200 (4X) on all spends in India and abroad", "1 point per ₹200 on utilities, insurance, railways and FASTag", "Issued against a fixed deposit of at least ₹20,000, so it suits first-time card users", "Zero forex markup", "1% fuel surcharge waiver, up to ₹200 a month", "Interest from 8.5% to 46.2% a year"]},
 'Amazon Pay ICICI Bank Credit Card': {'rewardBullets': ["5% back on Amazon for Prime members (3% for others)", "2% back at 100+ Amazon Pay partner merchants", "1% back on other spends", "No joining fee and no annual fee", "1% fuel surcharge waiver", "Forex markup of 1.99% on international spends"],
   # Eligibility from the card's page (25 Dec 2026).
   'eligibility': ['Age 18 or older', 'Income of at least ₹30,000 a month, salaried or self-employed', 'By invitation only'],
   # ICICI's page and FAQ, 1 Jan 2027: 'This is an invite-only programme.' It still has an apply link, so no status.
   'cons': ['By invitation only, so not everyone can apply']},
 # Axis Bank's card page, cashback terms (Jun 2026) and preferred partners list (Jul 2026), checked 25 Dec 2026.
 'Flipkart Axis Bank Credit Card': {'joiningFee': 500, 'annualFee': 500,
   'feeWaiver': 'Annual fee of ₹500 from the second year is waived on yearly spends above ₹3.5 lakh. Rent and wallet loads do not count. Some cards are issued with the first year free, so check the fee on your application form.',
   'rewards': '7.5% cashback on Myntra, 5% on Flipkart and Cleartrip, 4% on Swiggy, Uber, PVR and FITPASS, 1% elsewhere',
   'rewardBullets': ['7.5% cashback on Myntra, up to ₹4,000 a statement quarter', '5% cashback on Flipkart, up to ₹4,000 a statement quarter', '5% cashback on Cleartrip, up to ₹4,000 a statement quarter', '4% cashback on Swiggy food delivery, Uber, PVR and FITPASS, with no cap', '1% cashback on other spends, with no cap'],
   'eligibility': ['Age 18 to 70', 'Resident of India'],
   'exclusions': ['Fuel', 'Rent', 'Wallet loads', 'Utility and telecom bills', 'Insurance', 'Education', 'Government payments', 'Gold and jewellery', 'EMI purchases', 'Flipkart and Myntra gift cards'],
   'exclusionsSource': 'https://www.axis.bank.in/docs/default-source/default-document-library/cashback-tncs---final.pdf'},
 # HDFC Bank's card page, Millennia terms (20 Jul 2026) and MITC (21 Dec 2026, 3.5% forex), checked 25 Dec 2026.
 'HDFC Bank Millennia Credit Card': {'rewards': '5% cashback on 10 brands including Amazon, Flipkart, Myntra, Swiggy and Zomato; 1% on other spends',
   'rewardBullets': ['5% cashback on Amazon, BookMyShow, Cult.fit, Flipkart, Myntra, Sony LIV, Swiggy, Tata CLiQ, Uber and Zomato, up to ₹1,000 a month', '1% cashback on other spends, up to ₹1,000 a month'],
   'eligibility': ['Age 21 to 40', 'Salaried: net income above ₹35,000 a month', 'Self-employed: income tax return above ₹6 lakh a year'],
   'exclusions': ['Fuel', 'Rent', 'Government payments', 'Wallet loads', 'EMI purchases', 'Education fees paid through third-party apps'],
   'exclusionsSource': 'https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/millennia-credit-card/pdf/millennia-tnc-20th-jul26.pdf'},
 # AU's LIT Credit Card Guide v2.0 (Nov 2026), https://www.au.bank.in/campaign/lit-product-guide.pdf . Feature prices exclude GST.
 'AU Bank LIT Credit Card': {'rewards': '1 point per ₹100, plus paid add-ons from ₹49 such as 10X points, cashback or no forex markup; pay only for what you switch on',
   'rewardBullets': ['1 point per ₹100 on eligible spends, with no add-ons needed', '5X points on online or offline spends for ₹199 plus GST per 90 days, or 10X for ₹299 plus GST, up to 10,000 points a statement', '2% cashback on everything for ₹599 plus GST per 90 days, up to ₹3,000 back', 'No forex markup for ₹249 plus GST per 90 days', 'A domestic airport lounge visit for ₹399 plus GST if you spend ₹30,000 in the next 90 days, or ₹799 plus GST with no spend condition', '1% fuel surcharge waiver on ₹400 to ₹5,000 for ₹49 plus GST per 90 days, up to ₹1,500 back'],
   'exclusions': ['Fuel, rent, transport, education, government payments and EMI purchases earn no reward points'],
   'exclusionsSource': 'https://www.au.bank.in/campaign/lit-product-guide.pdf'},
 'ICICI Bank Coral Credit Card': {'rewardBullets': ["2 points per ₹100 on retail spends", "1 point per ₹100 on utilities and insurance", "25% off, up to ₹100, on BookMyShow movie tickets twice a month if you spent ₹25,000 in the previous quarter", "1% fuel surcharge waiver on ₹400 to ₹4,000 at HPCL pumps"]},
 'ICICI Bank Platinum Chip Credit Card': {'rewardBullets': ["2 points per ₹100 on retail spends", "1 point per ₹100 on utilities and insurance", "No joining fee and no annual fee", "1% fuel surcharge waiver on ₹400 to ₹4,000 at HPCL pumps"]},
 'HSBC Live+ Credit Card': {'rewardBullets': ["10% cashback on dining, food delivery, grocery, shopping and utility spends, up to ₹1,200 a month", "1.5% cashback with no cap on most other spends", "₹1,000 welcome cashback: log in to the HSBC India app and spend ₹25,000 within 30 days"]},
 'HDFC Bank Regalia Gold Credit Card': {'forexMarkupPct': 2, 'lounge': 'Up to 3 domestic visits a quarter after ₹60,000 spend in the previous quarter, plus Priority Pass visits abroad',
   'baseReward': '4 points per ₹150, including insurance, utilities and education (insurance capped at 2,000 points a month)',
   'features': {'online': 0.8, 'rewards': 0.8, 'insurance': 0.6, 'education': 0.6, 'bills': 0.6, 'travel': 0.6},
   'cons': ['Lounge visits are unlocked only after ₹60,000 spend in the previous quarter']},
}

# ICICI points move to Air India at 6 to 1, minimum 2,000 (airindia.com ICICI partner page, 1 Jan 2027: all ICICI credit cards).
# lowValue: so poor a rate that it should not raise the rating (read by ratingParts in src/finder.js).
for _n in ('ICICI Bank Sapphiro Credit Card', 'ICICI Bank HPCL Coral Credit Card', 'ICICI Bank Expressions Credit Card', 'ICICI Bank HPCL Super Saver Credit Card',
           'ICICI Bank Parakram Credit Card', 'ICICI Bank Coral Credit Card', 'ICICI Bank Platinum Chip Credit Card', 'ICICI Bank Rubyx Credit Card'):
    PATCH.setdefault(_n, {})['transfer'] = {'programme': 'ICICI Bank reward points', 'partners': ['Air India Maharaja Club'], 'lowValue': True,
        'note': '6 points become 1 Maharaja Point, with a minimum of 2,000 points. You can also redeem points for vouchers and products.'}

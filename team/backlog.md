# Backlog

The product owner keeps this in order, best first. Move finished items to `team/log.md`.

Score = reach (1 to 5) x value to the reader (1 to 5), divided by effort (1 to 3).

Reach is the product owner's own estimate, not a measured number.

## Guides
| Topic | Search it answers | Reach | Value | Effort | Score |
|---|---|---|---|---|---|
| How many credit cards to hold, and how to split spending between two | how many credit cards should I have | 3 | 4 | 2 | 6 |
| What using a credit card abroad really costs: markup plus GST, worked per ₹1 lakh spent | credit card foreign transaction fee | 3 | 4 | 2 | 6 |
| Credit card charged or sent without asking: what the RBI rules give you (unsolicited cards, one month's notice of new charges) | unsolicited credit card complaint RBI | 2 | 4 | 2 | 4 |
| What a reward point is worth in rupees, by bank (point values need a bank source first) | credit card reward point value | 3 | 4 | 3 | 4 |

## Site improvements
| Change | Why | Reach | Value | Effort | Score |
|---|---|---|---|---|---|
| Invitation-only cards (15, such as Amazon Pay ICICI and HDFC INFINIA): show "By invitation only" beside the name in lists and the finder, and above the Apply button. Settle why Freecharge Plus and CRED IndusInd have a `status` for the same reason | Amazon Pay ICICI is named best lifetime free card for cashback, but not everyone can get it | 4 | 4 | 2 | 8 |
| Rewrite the long search descriptions: card reviews, "best" lists and card charge pages (58 pages) | They run past 200 characters, and three HDFC charge pages are cut off mid-sentence | 3 | 2 | 1 | 6 |
| Correct how points are redeemed on the Tata cards (card expert first): Tata Neu pages say to use NeuCoins "for flights, stays or upgrades"; Tata Card and Tata Card SELECT show the general redemption text though we value their points on Tata vouchers | Readers may be told the wrong use for their points | 2 | 3 | 1 | 6 |
| RuPay UPI page: put the note on what the table shows directly above it, explain myCash on the MakeMyTrip pick, and show a cashback figure or rename the slice row | Product owner's notes from 29 December 2026 | 3 | 2 | 1 | 6 |
| Shorten the 49 long titles (nearly all loan pages; dining is the only card list) | Google may cut them off | 2 | 2 | 1 | 4 |
| South Indian Bank page: show the two SBI co-branded cards as cards, and avoid "All 2" in headings | They sit in a small line below the list and are easy to miss | 1 | 3 | 1 | 3 |

## Cards to re-check first
- `axis-bank-magnus-credit-card`: joining fee kept at ₹12,500. Axis's fee terms say so, and nil only for a Burgundy salary account opened on or after 1 July 2026. Card Insider shows ₹15,000 in one place and ₹12,500 in another. No source says a new card needs ₹30 lakh with Axis: that is the fee waiver rule from 1 July 2027. Axis's card page could not be read; check both there, and the residents-only rule (BankBazaar only).
- Adani One ICICI cards: the value of a point is held back. ICICI gives none and sites disagree. Add it only with a bank figure. The 0.5 rate on utilities and insurance comes from comparison sites; ICICI's page does not list it.
- `times-black-icici-bank-credit-card`: counted at ₹0.40 a point, the only exact figure ICICI gives. Recount if ICICI publishes a rate for a named use.
- `marriott-bonvoy-hdfc-bank-credit-card`: HDFC's card page caps the 2-point rate at ₹1.5 lakh a month on all other spends; Marriott's terms put that cap on groceries only. We follow HDFC. Confirm.
- `axis-bank-reserve-credit-card`, `axis-bank-burgundy-private-credit-card`, `axis-bank-olympus-credit-card`: yearly transfer limits not shown. Axis's readable terms are from 2024 (Reserve 1 lakh and 4 lakh, Burgundy Private 3 lakh and 12 lakh, Olympus not listed). Axis's fee terms also give Olympus a ₹20,000 joining fee and 1.8% forex markup; add them at its re-check.
- Secured cards (`sbi-unnati-credit-card`, `sbi-card-prime-advantage-credit-card` and others): the "score of 750 or more" line is added to every card by `reviewHtml` in `src/cards.js`. Leave it out when `features.easy` is 0.9 or more.
- `sbi-unnati-credit-card`: the fee starts in year 5; `feeFreeYears: 4` is in the data for `consOf` to read. Card Insider marks this card and `aditya-birla-sbi-card-select-credit-card` as discontinued; SBI's notices don't, though its card list shows neither. Confirm.
- `aditya-birla-sbi-card-select-credit-card`, `sbi-card-prime-advantage-credit-card`: lounge visits taken out. Comparison sites give 4 and 8 a year, but SBI's lounge list of January 2026 names neither card.
- ICICI cards still without the Air India transfer (Emeralde, Manchester United, Platinum, RuPay and others): add them to the 6 to 1 list at the end of `perks.py` when each is re-checked. The 8 cards on it carry `transfer.lowValue`, which `ratingParts` must honour.
- `axis-bank-my-zone-credit-card`, `axis-bank-neo-credit-card`: Air India lists "other eligible cards" at 20 to 1. Find out whether these two count.
- `axis-bank-magnus-credit-card`: on 1 July 2027 the fee becomes ₹15,000 and spending no longer waives it. `axis-bank-atlas-credit-card`: on 1 July 2027 the fee becomes ₹10,000. Magnus for Burgundy: transfer rates were cut on 1 January 2027.
- Axis NEO and My Zone were offered lifetime free until 31 December 2026; check whether the offer was extended.
- Aditya Birla, Sapphiro and PRIME Advantage: yearly spend bonuses left out until the spends that count are confirmed.
- `irctc-rupay-sbi-card`: still shows "1% to 10%" and the general redemption text. SBI's terms for the IRCTC card pay 4% for most of the year and 10% only in two periods, with points used only for train tickets; check that they cover the RuPay card.
- `phonepe-sbi-card-purple-credit-card`: rewards also changed on 1 July 2026. SBI's page gives 3 points per ₹100 on PhonePe and 2 online; ours shows no rates.
- IDFC FIRST: zero forex markup on all its cards since 9 September 2026. Classic, Wealth, Power, SWYP, EA₹N, Digital, IndiGo dual, Quantum+, LIC Classic and LIC Select show no figure.
- Air India SBI Platinum: missing card. Its domestic lounge visits fell from 8 to 4 a year on 10 January 2026.
- MILES cards: SBI values a Travel Credit at ₹0.50 on travel bookings (what we use), ₹1 as air miles or hotel points and ₹0.25 in its catalogue. Decide whether the 1:1 partners should count in the rating.
- `kotak-811-credit-card`: confirm the value of a point with Kotak.
- HSBC cards: minimum age for self-employed applicants is 25 on Live+; check the others.
- Missing cards: South Indian Bank SBI PRIME.
- `aurum-sbi-card`: sites disagree on whether it is by invitation only; SBI's page has an Apply button, so the line was removed.
- Store-only points: Reliance (₹0.25), IRCTC (₹1), OLA Money and MakeMyTrip points are now valued at the rupee figure the bank or two sites give, and their pages hide the calculator. Still to bring in line: Tata cards (valued, but the calculator shows), and Apollo, Landmark (no value). Re-rate them together.
- Elite Advantage: SBI Card gives "5X" without the points per ₹100. Explain it once confirmed, without a wrong % back.
- `lit-credit-card`: add that bill payments through BBPS earn no points and utilities earn at most 100 points a payment.
- `au-small-finance-bank` LIT: forex markup without the add-on is not confirmed.
- The finder's "Up to X% back" shows a card's top rate even when it is for another kind of spend. Check it for every priority.
- `irctc-sbi-card-premier-credit-card`: SBI's booklet contradicts itself on train tickets: 10 points per ₹125 in the terms (8%), 10 per ₹100 in its FAQ (10%). We show the lower one. Its 8 lounge visits come from two comparison sites, not SBI.
- `bpcl-sbi-card`: SBI's notice sets the fee waiver at ₹1 lakh from 1 May 2026, but its December 2026 key fact statement still says ₹50,000. We show ₹1 lakh.
- `makemytrip-icici-bank-credit-card`: now on the RuPay UPI list, but ICICI does not say what a UPI payment earns. That page labels its hotel rate as "Main reward"; confirm the UPI rate.
- SBI cards from 1 December 2026: 1% fee on a transport payment over ₹30,000, and on fuel once it passes ₹50,000 in a billing cycle (key fact statement). Add it to the SBI fee pages.
- `phonepe-sbi-card-select-black-credit-card`: say what points can be used for (PhonePe: statement credit or gift vouchers). The general text was taken off the page; setting `catalogue` to false does this for any card.
- `reliance-sbi-card`, `reliance-sbi-card-prime-credit-card`: the yearly voucher milestones were taken out. Comparison sites say only spends at participating Reliance Retail stores count; add them back with that condition once checked.
- `shaurya-sbi-card`: 5,000-point monthly cap on the 5-point rate (SBI notices). `bpcl-sbi-card-octane-credit-card`: fuel paid by UPI earns no points and gets no surcharge waiver (booklet 11.4). IRCTC cards: ticket points count on the base fare only.
- RuPay UPI page: re-check the shop fee "put off as of 24 December 2026" line on every run until a date is announced.

## Waiting on the owner

# Backlog

The product owner keeps this in order, best first. Move finished items to `team/log.md`.

Score = reach (1 to 5) x value to the reader (1 to 5), divided by effort (1 to 3).

Reach is the product owner's own estimate, not a measured number.

## Guides
| Topic | Search it answers | Reach | Value | Effort | Score |
|---|---|---|---|---|---|
| Billing cycle, statement date and due date, with a dated example (the interest page covers this in one short paragraph with no dates; banks' own pages already rank, so ours needs the worked example) | credit card billing cycle and due date | 4 | 4 | 2 | 8 |
| How many credit cards to hold, and how to split spending between two | how many credit cards should I have | 3 | 4 | 2 | 6 |
| What using a credit card abroad really costs: markup plus GST, worked per ₹1 lakh spent | credit card foreign transaction fee | 3 | 4 | 2 | 6 |
| Credit card charged or sent without asking: what the RBI rules give you (unsolicited cards, one month's notice of new charges) | unsolicited credit card complaint RBI | 2 | 4 | 2 | 4 |
| What a reward point is worth in rupees, by bank (point values need a bank source first) | credit card reward point value | 3 | 4 | 3 | 4 |

## Site improvements
| Change | Why | Reach | Value | Effort | Score |
|---|---|---|---|---|---|
| Rewrite the long search descriptions: card reviews, "best" lists and card charge pages (58 pages) | They run past 200 characters, and three HDFC charge pages are cut off mid-sentence | 3 | 2 | 1 | 6 |
| Correct how points are redeemed on the Tata cards (card expert first): Tata Neu pages say to use NeuCoins "for flights, stays or upgrades"; Tata Card and Tata Card SELECT show the general redemption text though we value their points on Tata vouchers | Readers may be told the wrong use for their points | 2 | 3 | 1 | 6 |
| Movies list: Marriott Bonvoy HDFC shows its hotel rate as the movie benefit, because the page picks the wrong reward line. Check the other lists too | Readers see the wrong benefit | 2 | 3 | 1 | 6 |
| Shorten the 49 long titles (nearly all loan pages; dining is the only card list) | Google may cut them off | 2 | 2 | 1 | 4 |
| South Indian Bank page: show the two SBI co-branded cards as cards, and avoid "All 2" in headings | They sit in a small line below the list and are easy to miss | 1 | 3 | 1 | 3 |
| RuPay UPI page: put the note on what the table shows directly above it, explain myCash on the MakeMyTrip pick, and show a cashback figure or rename the slice row | Product owner's notes from 29 December 2026 | 3 | 2 | 1 | 6 |
| Cards no longer issued: hide eligibility, documents and calculator, and keep them out of the finder after priorities are picked too (`src/client.js`) | Readers can't get these cards | 2 | 3 | 1 | 6 |
| Rewards calculator page: remove the note about monthly interest and minimum due | It has nothing to do with rewards | 2 | 2 | 1 | 4 |

## Cards to re-check first
- `aditya-birla-sbi-card-select-credit-card`, `aditya-birla-sbi-card`, `sbi-card-prime-advantage-credit-card`, `sbi-unnati-credit-card`: due on 29 December 2026 but swapped out for the priority cards, so first next time. SBI's booklet gives Aditya Birla 10 points per ₹100 at partner stores and 5 on dining, entertainment and hotels.
- `irctc-rupay-sbi-card`: still shows "1% to 10%" and the general redemption text. SBI's terms for the IRCTC card pay 4% for most of the year and 10% only in two periods, with points used only for train tickets; check that they cover the RuPay card.
- `phonepe-sbi-card-purple-credit-card`: rewards also changed on 1 July 2026. SBI's page gives 3 points per ₹100 on PhonePe and 2 online; ours shows no rates.
- IDFC FIRST: zero forex markup on all its cards since 9 September 2026. Classic, Wealth, Power, SWYP, EA₹N, Digital, IndiGo dual, Quantum+, LIC Classic and LIC Select show no figure.
- Air India SBI Platinum: missing card. Its domestic lounge visits fell from 8 to 4 a year on 10 January 2026.
- MILES cards: SBI values a Travel Credit at ₹0.50 on travel bookings (what we use), ₹1 as air miles or hotel points and ₹0.25 in its catalogue. Decide whether the 1:1 partners should count in the rating.
- `kotak-811-credit-card`: confirm the value of a point with Kotak.
- HSBC cards: minimum age for self-employed applicants is 25 on Live+; check the others.
- Missing cards: South Indian Bank SBI PRIME.
- `aurum-sbi-card`: sites disagree on whether it is by invitation only; SBI's page has an Apply button, so the line was removed.
- Store-only points: Reliance (₹0.25), IRCTC (₹1), OLA Money and MakeMyTrip points are now valued at the rupee figure the bank or two sites give, and their pages hide the calculator. Still to bring in line: Tata cards (valued, but the calculator shows), and Apollo, Aditya Birla, Landmark (no value). Re-rate them together.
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
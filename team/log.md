# Team log

Newest first. One entry per run: what changed, what QA found, what was held back and why.

## 2027-01-01
- **New:** guide "Credit card billing cycle and due date: which bill is my purchase on?", with a dated example.
- **Improved:** the card finder never suggests the 16 cards that are closed, paused or marked as restricted (they have a `status`), and their pages no longer show eligibility, documents or the value calculator. A transfer at a poor rate (`transfer.lowValue`, such as 6 ICICI points to 1 Air India point) no longer raises a rating. The movies list no longer takes "Marriott" for OTT. The rewards calculator note now fits the page. Cards for people with no credit history no longer ask for a 750 score.
- **Card data:** re-checked 22 cards; the two Axis and ICICI notes shared by other cards were corrected too. Axis Atlas is not taking new applications (4.4 to 3.0). SBI Unnati is free for 4 years. Magnus earns 24 points instead of 35 above ₹1.5 lakh from today. Emirates Skywards ICICI Rubyx is closed to applications.
- **QA:** the first round passed the guide and the finder and failed six card details: Adani Signature's utilities rate, Magnus's fee and cap wording, Axis transfer limits, Times Black at 2% although ICICI gives ₹0.40 a point, and a missing Marriott cap. All fixed. The second round passed everything except Magnus: Axis's fee terms changed on 30 December 2026 and now limit new cards to customers with ₹30 lakh with the bank or a Burgundy salary account. The old joining fee, income, voucher and Burgundy lines were taken out, and the bank's new condition, read again in its live document, was put in.
- **Product owner:** rejected "open to new applicants", since some finder cards are by invitation, and the wording of the Atlas notice. Both changed.
- **Held back:** a rupee value for Adani points, and whether SBI Unnati is still issued (sites disagree).

## 2026-12-29
- **Improved:** `/credit-cards/rupay-upi/` now answers "will I be charged?" first: who pays, what ₹2,000 means, the shop fee planned for 15 October 2026 and put off, which payments fail, and limits. The answers and their sources live in `data/page-answers.json`. This took the guide slot; no new page.
- **Improved:** card pages without a known everyday rate start the value calculator empty instead of at 1%. Cards no longer issued have no Apply button. "Before monthly caps" is now "before caps".
- **Card data:** re-checked 20 cards, all corrected. SBI Card no longer issues Paytm, Paytm SELECT, OLA Money, Air India Signature or Yatra; all are flagged. Etihad Guest SBI was withdrawn and its page redirects to SBI Card MILES. Large moves: PhonePe SBI SELECT BLACK 3.2 to 4.2, MakeMyTrip ICICI 3.3 to 4.2, Air India Signature 3.9 to 3.0.
- **QA:** failed the first round on redemption text (IRCTC, Reliance PRIME), IRCTC Platinum's 60-day bonus, the calculator line and Reliance's point value. Failed the second on an Apply button on OLA Money, a missing condition on Reliance's vouchers and PhonePe's redemption text. All three were taken out.
- **Product owner:** rejected the first version for an undated October answer, no reason why personal-type QRs fail, and PhonePe's app condition being hard to find; accepted the second.
- **Held back:** what each RuPay card earns on UPI where the bank doesn't say, one daily UPI limit (banks differ), and Reliance's yearly vouchers.

## 2026-12-25
- **New:** guide "How to close a credit card and check it is really closed".
- **Improved:** card lists show the yearly spend that waives the fee, and the Annual fee filter can pick cards by it. The cardholder rights block follows RBI's 2025 rules (the 2022 ones it cited are repealed) and no longer links out.
- **Card data:** re-checked 20 cards, 12 of them SBI Card. 19 changed; Platinum Chip did not. Largest corrections: Flipkart Axis joining fee ₹500 instead of free, Amazon Pay ICICI by invitation only, FIRST Millennia welcome voucher at ₹5,000 spend instead of ₹50,000, SBI Card PULSE has no free Priority Pass visits.
- **QA:** failed the first round on three cards. Apollo SBI Card SELECT had become our top movie card although it has no ticket offer; AURUM said "by invitation only" without the bank confirming it; AU LIT left out limits on paid add-ons. The second round found that the fixes gave SBI Card ELITE Advantage a wrong 0.5% on its 5X line and left Apollo's value calculator starting at an unsupported 1%. The new wording and Apollo's calculator were taken out.
- **Product owner:** rejected the first version for not saying clearly that Apollo points work only at Apollo, and for using "ombudsman" before explaining it, and then for Apollo's calculator. All settled.
- **Held back:** a rupee value for Apollo points, the ELITE Advantage points per ₹100, LIT forex markup, and monthly caps on Doctor's, PRIME and PULSE (sources disagree or only one site gives them).

## 2026-12-23, first run
- **New:** guide "How to get your credit card's annual fee waived", and the guides section itself.
- **Improved:** two South Indian Bank cards that had two pages each now have one, with redirects. Card page titles fit in search results. Fee waiver amounts use Indian grouping.
- **Card data:** re-checked HSBC Live+, ICICI Coral, Kotak Zen, Kotak 811 and IDFC FIRST Gaj. All five needed corrections.
- **QA:** failed the first round on four points (Kotak Zen point value ₹0.25 instead of ₹0.20, the Kotak rule worded too broadly, GST and card year not explained, quick answer missing "differs by card"). All fixed. The second round failed on the minimum age for HSBC Live+ (25 if self-employed) and asked for clearer waiver and lounge wording; also fixed.
- **Accepted** by the product owner.
- **Held back:** Flipkart Axis joining fee (sources disagree), and any claim that GST always comes back with a waived fee (no bank document found).

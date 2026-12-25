# Team log

Newest first. One entry per run: what changed, what QA found, what was held back and why.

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

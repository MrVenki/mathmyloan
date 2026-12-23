# Team log

Newest first. One entry per run: what changed, what QA found, what was held back and why.

## 2026-12-23, first run
- **New:** guide "How to get your credit card's annual fee waived", and the guides section itself.
- **Improved:** two South Indian Bank cards that had two pages each now have one, with redirects. Card page titles fit in search results. Fee waiver amounts use Indian grouping.
- **Card data:** re-checked HSBC Live+, ICICI Coral, Kotak Zen, Kotak 811 and IDFC FIRST Gaj. All five needed corrections.
- **QA:** failed the first round on four points (Kotak Zen point value ₹0.25 instead of ₹0.20, the Kotak rule worded too broadly, GST and card year not explained, quick answer missing "differs by card"). All fixed. The second round failed on the minimum age for HSBC Live+ (25 if self-employed) and asked for clearer waiver and lounge wording; also fixed.
- **Accepted** by the product owner.
- **Held back:** Flipkart Axis joining fee (sources disagree), and any claim that GST always comes back with a waived fee (no bank document found).

# MathMyLoan

SEO-first static site comparing loan rates, fees and EMI across Indian banks. Generated from `data/products.json`; the site itself has no runtime dependencies.

```bash
npm test         # data rules, scraper rules, EMI maths
npm run build    # writes dist/
npm run scrape   # reads every bank's official rate page and writes data/drafts.json (no AI)
```

## The accuracy rule (important)
A rate is published only if it has an official `https` source URL, a `retrievedOn` date within `maxAgeDays` (90), a sane starting rate, and is not flagged `review`. Anything else is hidden at build time and logged. Pages always show the source link and check date, and say the figure is a *starting* rate.

## Pages generated per verified product
- `/{loan}/` hub with a bank-picker comparison tool and rate table
- `/{loan}/{bank}/` bank page (rate, fee, prepayment, tenure, FAQ, EMI links)
- `/{loan}/{bank}/emi-{amount}-lakh-{years}-years/` EMI at the starting rate and at +0.5 to +2 points
- `/{loan}/{a}-vs-{b}/` for every pair of verified banks in a loan type
- `/{loan}-emi-calculator/`, home, about, privacy, sitemap, robots, IndexNow key

## Rate scraper and admin (how rates get updated)
1. **Sources** (`data/sources.json`): official bank pages. `loan: "*"` means "every loan this page lists". `render: true` reads the page in headless Chrome, `manual: true` marks a rate checked by hand, and `base` + `plus` work out a rate the bank states as a margin over another of its loans.
2. **Scraper** (`src/scrape/`, `npm run scrape`): fetches each page (plain HTTP, headless Chrome for script-driven or bot-protected pages, PDF text for rate sheets) and finds each loan's rate with no AI:
   - a learned rule: the exact line where the approved rate was last seen (numbers blanked), so the next run reads the new number from the same place;
   - otherwise the approved rate itself, if it is still on the page (and a rule is learned from it);
   - otherwise keyword rules: lines about that loan type, lowest plausible rate, ignoring benchmarks, spreads, fees and penal rates.
   The scraper identifies itself (`MathMyLoanBot`) and respects refusals: a page that denies automated access or shows a bot check is reported as "could not read", so you check that bank by hand.
   Results go to `data/drafts.json` as *same*, *changed*, *check carefully*, *new*, *could not read* or *check by hand*. Live rates never change here.
3. **Email**: when there is something new to review, a summary goes to `MAIL_TO` with a link to the admin page.
4. **Admin** (`/admin/`, not indexed): review each draft with the page text it came from, edit the rate, conditions, fee, prepayment and tenure, then approve or reject. "Confirm unchanged rates" refreshes the check date of every rate that was found unchanged. Rates, Banks and Sources tabs edit everything directly. "Publish to site" commits the changed files in one commit, which rebuilds the site in about two minutes.
5. **New bank**: add it in Admin → Banks, then its rate pages in Sources (or run `node scripts/discover-sources.mjs <slug> <homepage>` to find them), then run the scraper.

### Running it
- **GitHub**: `.github/workflows/scrape.yml` runs daily at 06:00 IST and on demand (Admin → Scraper → Run, or the Actions tab). It commits only `data/drafts.json` and `data/scrape-rules.json`.
- **Your computer**: `npm ci`, then `npm run scrape` (add `-- --push` to commit and push the drafts, `-- --bank sbi` for one bank). Needs Google Chrome installed for script-driven pages.
- **Daily on this PC**: the Windows task "MathMyLoan daily scrape" runs `scripts/scrape-local.ps1` at 07:00 (or as soon as the PC is on after that). It pulls, scrapes and pushes the drafts, and logs to `scrape-local.log`. Some bank sites (SBI, IDFC First, IOB) only answer from India, so this run is fuller than GitHub's. Run it now with `Start-ScheduledTask 'MathMyLoan daily scrape'`; remove it with `Unregister-ScheduledTask 'MathMyLoan daily scrape'`.

### Setup
- **Admin sign-in**: a GitHub fine-grained token for this repository with *Contents: read and write* and *Actions: read and write* (GitHub → Settings → Developer settings → Fine-grained tokens). The token stays in your browser.
- **Email**: repository secrets `SMTP_USER`, `SMTP_PASS`, `MAIL_TO` (and optionally `SMTP_HOST`, default smtp.gmail.com, and `SMTP_PORT`, default 465). With Gmail, `SMTP_PASS` is an app password (Google Account → Security → 2-Step Verification → App passwords). For local runs put the same keys in a `.env` file (git-ignored).

## Credit cards (`data/cards.json`)
The site leads with credit cards. A card is shown only with an `https` `sourceUrl`, a `retrievedOn` date within `maxAgeDays`, and no `review` flag. `sourceType` is `official` (the issuer's own page, the default) or `comparison` (BankBazaar or CardTrail, used only where the issuer's page can't be read; needs `sourceName`). Every card page says which. Fees may be `null` ("Not stated") but must be present. Loan rates stay official-only.

Most cards are generated from `scripts/cards/rows/*.py` by `python3 scripts/cards/build_cards.py` (it keeps hand-entered official cards and replaces the generated ones, marked `"generated": true`). Optional fields: `rewardBullets`, `exclusions` (+ `exclusionsSource`), `officialUrl`, `note` (eligibility), `status` (closed, paused or by invitation only: the card keeps its page and its place in lists, but the finder leaves it out), `feeFreeYears` (1 to 10, when the yearly fee starts only after that many years), `extraSource`, `transfer` (where points go: `{programme, partners, note}`, plus `lowValue: true` when the rate is too poor to count in the rating, `{direct}` for a co-branded account, or `{only}` when points have a single use; set in `rows/perks.py`). Card pages show a review built from these facts: pros, cons, reward bullets and exclusions (the card's own list when known, otherwise a labelled list of commonly excluded spends).

When a page moves or a duplicate card is removed, add `"/old/address/": "/new/address/"` to `data/redirects.json`. The build writes a small page at the old address that sends readers and search engines to the new one, and leaves the old address out of the sitemap and search. It skips the entry, with a warning, if the new page isn't built or the old page still is. `npm run qa` fails if a redirect is missing or any page still links to the old address.

`data/page-answers.json` adds a sourced answer to a "best cards" page: a quick answer box and jump links under the intro, and a full section after "Best by type". It is keyed by the page's name in `DEEP` in `src/cards.js` (`upi` is `/credit-cards/rupay-upi/`). Everything is plain text. The short answer (60 words at most), every table row and every block list the `sources` they rest on in `src`; sources are never shown. `checkPageAnswer` in `src/data.js` holds the rules, a bad entry stops the build, and `npm run qa` warns when a source was checked over 90 days ago.

`issuers` lists card issuers (`slug`, `name`, `short`; a slug that matches a bank in `banks.json` reuses its logo). Each entry in `cards`:

```json
{"slug": "card-name", "issuer": "hdfc-bank", "name": "Card Name", "categories": ["cashback"],
 "joiningFee": 500, "annualFee": 500, "feeWaiver": "text from the issuer", "waiverSpend": 100000,
 "rewards": "one line from the issuer", "rewardRatePct": 1, "interestMonthlyPct": 3.6, "forexMarkupPct": 3.5,
 "lounge": "text", "highlights": ["..."], "applyUrl": "https://...", "sourceUrl": "https://...", "retrievedOn": "2026-12-16"}
```

`features` (optional) feeds the card finder: a strength from 0 to 1 for `cashback`, `rewards`, `online`, `dining`, `travel`, `fuel`, `movies`, `bills`, `easy` (first card, e.g. FD-backed), `welcome`, `upi`, `rail`, `premium`, `insurance`, `education` and `govt`. The finder groups its 18 priorities into Save money, Everyday spends, Travel and Big payments. "No annual fee", "low forex markup" and lounge access are worked out from the card's own numbers. Scoring lives in `src/finder.js` and is mirrored in `src/client.js`.

Card pages: `/credit-cards/card-finder/` (pick up to 5 priorities, cards ranked by match, plus static "best for" lists), `/credit-cards/compare/` (at most 3 cards, each picked by bank then card; `#c=slug1,slug2` preselects; the table is drawn from `/cards-data.json`), `/credit-cards/banks/` and `/credit-cards/{issuer}/` (every card of one bank). Long card lists have a search box and bank, type and annual fee filters; the fee filter also has options for the yearly spend that waives the fee (`waiverSpend`), and each card shows that spend. Site search: the header box and `/search/` read `search-index.json` (every indexed page except EMI-amount and bank-vs-bank pages).

Look and feel: the indiapropertytalk palette (saffron `#E8650A`, navy `#1A3A5C`, teal `#00897B`), Plus Jakarta Sans headings and Inter body text.

Categories: `lifetime-free` (added automatically when both fees are 0), `cashback`, `rewards`, `travel`, `fuel`, `shopping`, `premium`. Pages: `/credit-cards/` hub, `/credit-cards/{category}/` (only when it has a card), `/credit-cards/{issuer}/{card}/`, four card calculators and a guide on how card interest works. Loan pages keep their addresses and sit under the "Loans" menu.

## Security
- The site is static (GitHub Pages): no server, database, user accounts or passwords. The only thing that writes is the admin page, and it can only do what the GitHub token you sign in with allows. Use a fine-grained token limited to this repository, with an expiry date.
- Every page has a Content Security Policy meta tag (`CSP` in `src/build.js`): scripts only from this site, network calls only to this site and the lead worker, fonts from Google Fonts. **When you add an outside service (analytics, ads, a chat widget), add its address there, or the browser will block it.** The admin page has a stricter policy: its own script only, network calls only to `api.github.com`.
- Data placed in inline `<script>` tags goes through `inlineJson`, which escapes `<`.
- Secrets live only in GitHub repository secrets (or a git-ignored `.env` for local runs). The IndexNow key in `config.json` is public by design: search engines read it from the site.
- The lead form's server side (rate limiting, CORS, storage) is the Cloudflare worker in the separate `DealAgents/worker` repository.

## Adding data by hand
Add an entry to `data/products.json` copied from the bank's official page, with `sourceUrl` and `retrievedOn`, or use the admin Rates tab.

## One-time setup
1. Domain: set `siteUrl` and `basePath: ""` in `config.json`, add a `CNAME` file in the Pages settings, and add the origin to the worker's `SITE_ORIGIN` (comma separated).
2. `contactEmail` in `config.json` (shown in the privacy policy).
3. Pages source: GitHub Actions. Add the site to Google Search Console and submit `sitemap.xml`.
4. Redeploy the lead worker (`DealAgents/worker`, `npx wrangler deploy`) so `/lead` accepts bank and loan fields.
5. Sign a DSA or lead-partner agreement before forwarding leads to any bank.

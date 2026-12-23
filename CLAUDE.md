# MathMyLoan

Static site for Indian credit cards (first) and loans (second). Plain Node 22, no framework. `README.md` explains the data files, the scraper and the pages.

- `npm test` runs the tests, `npm run build` writes `dist/`, `npm run qa` builds and checks the whole site.
- Pushing to `main` publishes the site.
- Generated cards: edit `scripts/cards/rows/*.py`, then run `python3 scripts/cards/build_cards.py`. Don't edit them in `data/cards.json`.
- Owner's standing rules: `team/rules.md`. Read it before changing content, card data or layout.

## The team
Six roles live in `.claude/agents/`: product-owner, card-expert, architect, marketing, developer, qa. `/site-team` runs them in order and publishes what QA and the product owner approve. Guides are written as described in `team/guide-format.md`.

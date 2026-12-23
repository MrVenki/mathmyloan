# How to write a guide

One file per guide: `content/guides/{slug}.md`, published at `/credit-cards/guides/{slug}/`. The build adds the hub page, sitemap entry, structured data, search entry and links from every page in `related`. `npm test` rejects a file that breaks a rule (`checkGuide` in `src/guides.js`).

```
---json
{
 "title": "Search title, 25 to 65 characters",
 "h1": "Page heading, 15 to 90 characters",
 "desc": "Search description, 100 to 160 characters",
 "query": "the one search this page answers",
 "answer": "The direct answer in 20 to 80 words. A reader who stops here has what they came for.",
 "published": "2026-12-23",
 "updated": "2026-12-23",
 "faq": [["Question?", "Answer."], ["Question?", "Answer."], ["Question?", "Answer."]],
 "related": ["/credit-cards/fuel/", "/credit-card-interest-calculator/"],
 "sources": [{"url": "https://...", "checkedOn": "2026-12-23", "supports": "which statement this backs"}]
}
---
## First section
Text...
```

- `sources` is for our records and is never shown on the site. At least two. Every rule, fee or figure in the text needs one, unless it comes from card data or is plain arithmetic.
- The body uses `##`, `###`, paragraphs, `- ` and `1. ` lists, `| tables |`, `**bold**` and `[links](/on-this-site/)`. No HTML, no outside links, no `# ` heading. Leave a blank line around lists and tables. At least 500 words and three `##` sections.

## Card facts come from the data

Never type a card's fee or reward. Use a tag, so the guide changes when the card data changes:

| Tag | Shows |
|---|---|
| `{{card-slug}}` | the card's name, linked to its page |
| `{{card-slug annualFee}}` | a fact: `name`, `joiningFee`, `annualFee`, `waiverSpend`, `monthlyTarget` (waiver spend / 12), `forexMarkup`, `baseReward`, `rewards`, `lounge` |
| `{{cards slugs=slug-a,slug-b}}` | a table of those cards, on its own line |
| `{{cards list=fuel top=5}}` | the top cards of a category, on its own line |

These tables always sort by rating. So does your own table when every row starts with a `{{card-slug}}`. A fact the data doesn't have fails the check; leave it out rather than typing it. In worked examples with made-up spends, say it is an example.

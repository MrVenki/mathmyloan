// Credit card guides: articles written as content/guides/{slug}.md and published at
// /credit-cards/guides/{slug}/. Card facts in an article are pulled from data/cards.json with
// {{...}} tags, so an article can never disagree with a card's own page.
// The format is described in team/guide-format.md; checkGuide() enforces it in the tests.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, CARD_CATEGORIES } from './data.js';
import { ratingOf, feeSum, feeFrom } from './finder.js';

export const GUIDES_HUB = '/credit-cards/guides/';
const DIR = path.join(ROOT, 'content', 'guides');
const TAG = /\{\{([^{}]+)\}\}/g;
const rupees = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;

// Facts an article may quote: {{card-slug annualFee}}.
export const FACTS = {
  name: (c) => c.name,
  joiningFee: (c) => (c.joiningFee == null ? null : c.joiningFee === 0 ? 'no joining fee' : `${rupees(c.joiningFee)} + GST`),
  annualFee: (c) => (c.annualFee == null ? null : c.annualFee === 0 ? 'no annual fee' : `${rupees(c.annualFee)} + GST${feeFrom(c)}`),
  waiverSpend: (c) => (c.waiverSpend == null ? null : rupees(c.waiverSpend)),
  monthlyTarget: (c) => (c.waiverSpend == null ? null : rupees(Math.ceil(c.waiverSpend / 12))),
  forexMarkup: (c) => (c.forexMarkupPct == null ? null : `${c.forexMarkupPct}%`),
  baseReward: (c) => { const p = c.baseRewardPct ?? c.rewardRatePct; return p == null ? null : `${p}%`; },
  rewards: (c) => c.rewards || null,
  lounge: (c) => c.lounge || null,
};

// Names that must never appear on the site (owner's rule: no sources shown).
export const SOURCE_NAMES = /\b(bank\s?bazaar|paisa\s?bazaar|card\s?trail|card\s?maven|card\s?advisor|card\s?express|save\s?sage|technofino|card\s?expert|pick\s?my\s?card)\b/i;
const FILLER = /\b(not stated|in today's (?:fast-paced )?world|delve|look no further|unlock the (?:power|potential)|game.?changer|it is important to note)\b/i;

export function parseGuide(slug, text) {
  const m = /^---json\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(text);
  if (!m) throw new Error(`${slug}: must start with a ---json block closed by ---`);
  return { slug, ...JSON.parse(m[1]), body: m[2].trim(), url: `${GUIDES_HUB}${slug}/` };
}

export function readGuides(dir = DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md'))
    .map((f) => parseGuide(f.slice(0, -3), fs.readFileSync(path.join(dir, f), 'utf8')))
    .sort((a, b) => b.published.localeCompare(a.published) || a.slug.localeCompare(b.slug));
}

const parseList = (tag) => {
  const m = /^cards (slugs|list)=([a-z0-9,-]+)(?: top=(\d+))?$/.exec(tag.trim());
  return m && { kind: m[1], value: m[2], top: m[3] ? Number(m[3]) : 5 };
};
const words = (s) => s.replace(TAG, ' x ').replace(/\]\([^)]*\)/g, ' ').split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;

// Problems that stop a guide from being published. `cards` is the raw card list from data/cards.json.
export function checkGuide(g, cards, today = new Date().toISOString().slice(0, 10)) {
  const bad = [];
  const bySlug = new Map(cards.map((c) => [c.slug, c]));
  const date = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d ?? '') && !Number.isNaN(Date.parse(d)) && d <= today;
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug)) bad.push('bad slug');
  for (const [k, lo, hi] of [['title', 25, 65], ['desc', 100, 160], ['h1', 15, 90], ['query', 5, 80]]) {
    const n = (g[k] ?? '').length;
    if (n < lo || n > hi) bad.push(`${k} is ${n} characters, needs ${lo} to ${hi}`);
  }
  const aw = words(g.answer ?? '');
  if (aw < 20 || aw > 80) bad.push(`answer is ${aw} words, needs 20 to 80`);
  if (!date(g.published)) bad.push('bad published date');
  if (!date(g.updated) || g.updated < g.published) bad.push('bad updated date');
  if (!Array.isArray(g.faq) || g.faq.length < 3 || g.faq.some((x) => !Array.isArray(x) || x.length !== 2 || x.some((s) => typeof s !== 'string' || !s))) bad.push('needs 3 or more [question, answer] FAQs');
  if (!Array.isArray(g.sources) || g.sources.length < 2) bad.push('needs 2 or more sources');
  for (const s of g.sources ?? []) if (!/^https:\/\//.test(s.url ?? '') || !date(s.checkedOn) || !s.supports) bad.push(`source needs https url, checkedOn and supports: ${s.url}`);
  if (!Array.isArray(g.related) || g.related.length < 2 || g.related.some((u) => !/^\/[a-z0-9/-]+\/$/.test(u))) bad.push('needs 2 or more related site pages');
  if (words(g.body) < 500) bad.push(`body is ${words(g.body)} words, needs 500 or more`);
  if (/^# /m.test(g.body)) bad.push('no "# " heading in the body, the page heading is h1');
  if ((g.body.match(/^## /gm) ?? []).length < 3) bad.push('needs 3 or more "## " sections');
  const shown = [g.title, g.desc, g.h1, g.answer, g.body, ...(g.faq ?? []).flat()].join('\n');
  if (SOURCE_NAMES.test(shown)) bad.push(`names a source: ${SOURCE_NAMES.exec(shown)[0]}`);
  if (FILLER.test(shown)) bad.push(`filler wording: ${FILLER.exec(shown)[0]}`);
  if (/https?:\/\/|www\./i.test(shown)) bad.push('external links are not allowed');
  if (/<[a-z!/]/i.test(shown)) bad.push('HTML is not allowed');
  if (/—/.test(shown)) bad.push('use commas or full stops, not long dashes');
  if (TAG.test([g.title, g.desc, g.h1].join(''))) bad.push('no {{tags}} in title, desc or h1');
  TAG.lastIndex = 0;
  for (const [, tag] of shown.matchAll(TAG)) {
    const list = parseList(tag);
    if (list?.kind === 'slugs') { for (const s of list.value.split(',')) if (!bySlug.has(s)) bad.push(`unknown card ${s}`); continue; }
    if (list) { if (!CARD_CATEGORIES.includes(list.value)) bad.push(`unknown list ${list.value}`); continue; }
    const [slug, fact, ...rest] = tag.trim().split(/\s+/);
    if (!bySlug.has(slug)) bad.push(`unknown card ${slug}`);
    else if (fact && (rest.length || !FACTS[fact])) bad.push(`unknown fact ${tag}`);
    else if (fact && FACTS[fact](bySlug.get(slug)) == null) bad.push(`${slug} has no ${fact} in the card data`);
  }
  return bad;
}

// Figures typed by hand rather than pulled from card data: QA checks each one against the sources.
export const typedFigures = (g) => [...[g.answer, g.body, ...g.faq.flat()].join('\n').replace(TAG, '').matchAll(/₹\s?[\d,.]+(?:\s?(?:lakh|crore))?|\d+(?:\.\d+)?\s?%|\b\d+ (?:working )?(?:days?|months?|years?)\b/g)].map((m) => m[0]);

export function guideSite({ layout, esc, href, faqLd, faqHtml, fmtDate, write, cfg, cards, allCards, stars }) {
  const guides = readGuides();
  const live = new Map(cards.map((c) => [c.slug, c]));
  const raw = new Map(allCards.map((c) => [c.slug, c]));
  const cardUrl = (c) => `/credit-cards/${c.issuer}/${c.slug}/`;
  // Standing rule: every card list is highest rated first, ties to the lower fee.
  const byRating = (list) => [...list].sort((a, b) => ratingOf(b) - ratingOf(a) || feeSum(a) - feeSum(b) || a.name.localeCompare(b.name));

  const table = ({ kind, value, top }) => {
    const list = byRating(kind === 'slugs' ? value.split(',').map((s) => live.get(s)).filter(Boolean) : cards.filter((c) => c.categories.includes(value))).slice(0, kind === 'slugs' ? undefined : top);
    if (!list.length) return '';
    return `<div class="scroll"><table><thead><tr><th>Card</th><th>Rating</th><th>Annual fee</th><th>Main reward</th></tr></thead><tbody>${list.map((c) => `<tr><td><a href="${href(cardUrl(c))}">${esc(c.name)}</a></td><td>${stars(ratingOf(c))}</td><td>${c.annualFee == null ? '' : c.annualFee === 0 ? 'Free' : rupees(c.annualFee) + feeFrom(c)}</td><td>${esc(c.rewards ?? '')}</td></tr>`).join('')}</tbody></table></div>`;
  };
  const tagText = (tag, link) => {
    const [slug, fact] = tag.trim().split(/\s+/);
    const c = raw.get(slug);
    if (!c) throw new Error(`guide uses unknown card ${slug}`);
    if (fact) return esc(FACTS[fact](c) ?? '');
    return link && live.has(slug) ? `<a href="${href(cardUrl(c))}">${esc(c.name)}</a>` : esc(c.name);
  };
  const plain = (s) => s.replace(TAG, (_, t) => tagText(t, false));
  const inline = (s) => esc(s)
    .replace(TAG, (_, t) => tagText(t, true))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[([^\]]+)\]\((\/[a-z0-9/#-]*)\)/g, (_, t, u) => `<a href="${href(u)}">${t}</a>`);
  const cells = (row) => row.replace(/^\||\|$/g, '').split('|').map((c) => inline(c.trim()));

  // A table whose every row starts with a {{card}} is a card list, so it follows the sort rule too.
  const cardRows = (rows) => {
    const found = rows.map((r) => raw.get(/^\|\s*\{\{([a-z0-9-]+)\}\}\s*\|/.exec(r)?.[1]));
    return found.every(Boolean) ? byRating(found).map((c) => rows[found.indexOf(c)]) : rows;
  };

  // The small part of Markdown the guides use: ## and ###, paragraphs, - and 1. lists, | tables |.
  const markdown = (text) => text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean).map((b) => {
    const list = /^\{\{(cards [^{}]+)\}\}$/.exec(b);
    if (list) { const l = parseList(list[1]); if (l) return table(l); }
    const lines = b.split('\n').map((l) => l.trim());
    const h = /^(#{2,3}) (.+)$/.exec(lines[0]);
    if (h) return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>${lines.length > 1 ? markdown(lines.slice(1).join('\n')) : ''}`;
    if (lines.every((l) => /^- /.test(l))) return `<ul class="clean">${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join('')}</ul>`;
    if (lines.every((l) => /^\d+\. /.test(l))) return `<ol>${lines.map((l) => `<li>${inline(l.replace(/^\d+\. /, ''))}</li>`).join('')}</ol>`;
    if (lines.length > 2 && lines[0].startsWith('|') && /^\|[\s|:-]+\|$/.test(lines[1])) return `<div class="scroll"><table${lines.slice(2).some((l) => l.split('|').slice(2).some((c) => c.replace(TAG, '').trim().length > 30)) ? ' class="txt"' : ''}><thead><tr>${cells(lines[0]).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${cardRows(lines.slice(2)).map((l) => `<tr>${cells(l).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('\n');

  const titled = (s) => (s.length + cfg.siteName.length + 3 <= 65 ? `${s} | ${cfg.siteName}` : s);
  const hubCrumbs = [{ name: 'Credit cards', url: '/credit-cards/' }, { name: 'Guides', url: GUIDES_HUB }];
  const tile = (g) => `<a class="tcard" href="${href(g.url)}"><b>${esc(g.h1)}</b><span class="d">${esc(g.desc)}</span><span class="go">Read the guide</span></a>`;
  const org = { '@type': 'Organization', name: cfg.siteName, url: `${cfg.siteUrl}/` };

  const guidePage = (g) => {
    const qa = g.faq.map(([q, a]) => [plain(q), plain(a)]);
    const more = guides.filter((x) => x !== g).slice(0, 3);
    return layout({
      title: titled(g.title),
      desc: g.desc,
      url: g.url,
      crumbs: [...hubCrumbs, { name: g.h1, url: g.url }],
      jsonld: [faqLd(qa), { '@context': 'https://schema.org', '@type': 'Article', headline: g.h1, description: g.desc, datePublished: g.published, dateModified: g.updated, inLanguage: 'en-IN', mainEntityOfPage: cfg.siteUrl + g.url, image: `${cfg.siteUrl}/icon-512.png`, author: org, publisher: org }],
      updated: g.updated,
      toc: true,
      body: `<h1>${esc(g.h1)}</h1>
<p class="meta-line"><span>Updated ${esc(fmtDate(g.updated))}</span><span>${Math.max(2, Math.round(words(g.body) / 220))} min read</span></p>
<div class="answer"><p class="k">Quick answer</p><p>${inline(g.answer)}</p></div>
${markdown(g.body)}
<h2>Frequently asked questions</h2>
${faqHtml(qa)}
${more.length ? `<h2>More credit card guides</h2><div class="grid">${more.map(tile).join('')}</div>` : ''}
<p class="note-line">Card features, fees and offers change from time to time. Confirm the current terms with the card issuer before you apply.</p>`,
    });
  };

  return {
    guides,
    // "Guides on this topic" chips for any page an article lists under "related".
    linksFor: (url) => {
      const list = guides.filter((g) => g.related.includes(url)).slice(0, 4);
      return list.length ? `<h2>Guides on this topic</h2><p class="chips">${list.map((g) => `<a href="${href(g.url)}">${esc(g.h1)}</a>`).join('')}</p>` : '';
    },
    writeAll: () => {
      if (!guides.length) return;
      write(`${GUIDES_HUB.slice(1)}index.html`, layout({
        title: titled('Credit Card Guides for India'),
        desc: 'Plain-language credit card guides for India: fees, interest, rewards, eligibility and how to pick the right card, with worked examples in rupees.',
        url: GUIDES_HUB,
        crumbs: hubCrumbs,
        updated: guides.map((g) => g.updated).sort().at(-1),
        body: `<h1>Credit card guides</h1>
<p class="lead">Short, plain answers to common credit card questions, with worked examples in rupees.</p>
<div class="grid">${guides.map(tile).join('\n')}</div>
<p class="chips"><a href="${href('/credit-cards/card-finder/')}">Find my card</a><a href="${href('/credit-cards/compare/')}">Compare cards</a><a href="${href('/credit-cards/')}">All credit cards</a></p>`,
      }));
      for (const g of guides) write(`${g.url.slice(1)}index.html`, guidePage(g));
    },
  };
}

# Ironwork Guide: weekly content playbook

This file tells whoever (or whatever) runs the weekly content update exactly what to do. Read it fully before writing anything.

## Goal

Build ironworkguide.com into the most useful, most-cited reference on the web for iron railings, driveway gates, gate repair, and wrought iron / aluminum fence in the US. Every page should be something a homeowner, Google, or an AI assistant would trust and quote.

Quality beats volume. Google penalizes sites that publish lots of thin or repetitive AI pages, and one bad batch can hurt the whole domain.

## Each weekly run: what to produce

The update runs **once a week**. Each run produces:

1. **1–2 new city directory pages**: the next unchecked major metros in `CONTENT_BACKLOG.md`, added to `src/data/cities.json` with `"partners": []`.
2. **1–2 new guides** from `CONTENT_BACKLOG.md`, as markdown files in `src/content/guides/`.
3. **Once a month (the first run of the month)**: refresh the 1–2 oldest guides. Re-check every number against current sources, update tables, set `updated:` to today.
4. Optionally, add a few more verified companies or `website` links to existing city pages.

Then: tick the finished items in `CONTENT_BACKLOG.md`, set `lastReviewed` in `src/config.ts` to the current month, add any new pages to `public/llms.txt`, run `npm run build`, and open a pull request (see "Shipping").

## Hard rules (never break these)

1. **Every number has a source found in this run.** Search the web for each price, percentage or statistic. Put the sources in the guide's `sources:` front matter. If you can't find a source, leave the number out.
2. **Never invent a business, address, phone number, rating, review, year founded or service.** Directory listings may only contain facts found in public sources (company sites, BBB, Houzz, Angi, Yelp, Thumbtack, Google Business info shown in search, chamber listings). Record the source URL in the listing's `source` field.
3. **No quoting reviews.** Don't copy customer reviews or long passages from any site. Paraphrase in your own words. Never more than one short quote (under 15 words) from any source.
4. **Never add, remove or edit `partners` entries in `src/data/cities.json`.** Only Cody manages featured partners. When adding a new city, set `"partners": []`. In regular listings, never describe companies more favorably because they're clients, and don't list a featured partner a second time in the regular listings.
5. **No medical, legal or code advice stated as certain.** For codes and permits, say what the rule typically is, cite the official source (city or state code site), and tell readers to confirm with their local building department.
6. **No duplicate pages.** Before writing, check `src/content/guides/` and `src/data/cities.json` for overlapping topics. Don't write "X cost in Houston" and "X cost in Dallas" as near-copies; city-specific guides must contain genuinely local information (local code, climate, permit process, real local price data).
7. **Don't touch** `src/config.ts` (except `lastReviewed`), the layout, the lead form, or `for-pros`/`about` pages unless Cody asks.

## Writing style

- Plain English, short sentences, no filler. Written for a homeowner, not a contractor.
- Lead with the answer. The `quickAnswer` field must directly answer the page's main question in 1–3 sentences with the key numbers. This is what AI assistants quote.
- Use tables for prices and comparisons.
- 700–1,400 words for most guides. Don't pad.
- Include 3–5 FAQs that are real questions people ask (use "People also ask" and forum questions as inspiration; write your own answers).
- Link internally: to the cost calculator, related guides, and relevant city directory pages.
- No hype words ("ultimate," "best ever," "game-changer"), no emojis.
- Titles: specific and searchable, e.g. "Cable Railing Cost per Foot (Installed)". Description ≤ 160 characters.

## Guide file format

Copy the front matter of an existing guide in `src/content/guides/`. Required fields: `title`, `description` (≤170 chars), `category` (one of: Cost guide, Comparison, How to choose, Codes & permits, Repair & maintenance, Styles), `published`, `quickAnswer`, `sources` (at least one). Optional: `updated`, `cities` (directory slugs), `faqs`.

File name = URL slug, lowercase with hyphens, e.g. `cable-railing-cost.md` → `/guides/cable-railing-cost/`.

## City directory format

Add an object to `src/data/cities.json` with: `slug` (`city-st`), `city`, `state`, `stateName`, `metroLabel`, `areas` (6–10 real suburbs/neighborhoods), `intro` (2–3 sentences, genuinely local), `localNotes` (3 practical, locally specific tips, e.g. climate, HOA prevalence, historic districts, coastal corrosion), and `listings` (aim for 8–15 companies).

Each listing: `name`, `area`, `services` (short tags), `summary` (one sentence, your own words, only facts from the source), `source` (URL where you found it). Add `website` (the company's own site, not a directory page) whenever you can confirm it; the page links to it. Prefer companies that clearly do railings, gates or ornamental/metal fence. Skip anything that looks closed or that you can't verify.

## Shipping

1. `npm install` (first time) then `npm run build`. Fix any errors. The build must pass.
2. Create a branch `content/YYYY-MM-DD`, commit, push.
3. Open a pull request titled `Weekly content: <Month D, YYYY>`. In the description, list every new and updated page with a one-line summary, and list anything you skipped and why.
4. Do **not** merge. Cody reviews and merges; merging publishes the site.

## Ideas for original data (high value, do when possible)

The most-cited pages have numbers nobody else has. When Cody provides real quote or project data (e.g. a CSV in `data/quotes/`), use it to publish "Ironwork Guide cost data" sections showing real local price ranges, clearly labeled with sample size and date range. Never fabricate or "estimate" such data.

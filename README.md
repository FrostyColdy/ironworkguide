# ironworkguide.com

Cost guides, comparisons and a directory of local iron railing, gate and fence companies.

## Going live (one-time setup, ~15 minutes)

1. **Buy the domain** `ironworkguide.com` (Namecheap or anywhere).
2. **Create a free Cloudflare account** and go to **Workers & Pages → Create → Pages → Connect to Git**. Pick this repo.
   - Build command: `npm run build`
   - Output directory: `dist`
   Every merge to `main` now publishes automatically.
3. **Connect the domain**: in the Cloudflare Pages project, add the custom domain `ironworkguide.com`. Cloudflare shows the DNS change to make at your registrar (or move the domain's nameservers to Cloudflare).
4. **Turn on the forms**: submit the "Get quotes" form once on the live site. FormSubmit sends a confirmation email to cody@aimrev.com; click the link once and every future submission arrives in that inbox. (To change the inbox, edit `leadEmail` and `formAction` in `src/config.ts`.)
5. **Tell Google**: add the site to Google Search Console and submit `https://ironworkguide.com/sitemap-index.xml`. Do the same in Bing Webmaster Tools (Bing data feeds ChatGPT search).

## Weekly content

A scheduled weekly run adds 1–2 new cities and 1–2 guides and opens a pull request. Review it on GitHub; merging publishes. Rules: `CONTENT_PLAYBOOK.md`. Queue: `CONTENT_BACKLOG.md`.

## Editing

- Prices / guide text: `src/content/guides/`
- Cities and listings: `src/data/cities.json`
- Site name, lead email, "last reviewed" date: `src/config.ts`

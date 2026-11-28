# ironworkguide.com

Static Astro site: cost guides, comparisons and a city directory for iron railings, driveway gates, gate repair, and wrought iron / aluminum fence. Owner: Cody (AIM REV). Leads from the site's forms go to cody@aimrev.com and are routed to partner shops.

- Guides: `src/content/guides/*.md` (schema in `src/content.config.ts`)
- City directory data: `src/data/cities.json`
- Site settings: `src/config.ts`
- Build: `npm install && npm run build` (output in `dist/`)

For any content work, follow `CONTENT_PLAYBOOK.md` exactly and pick work from `CONTENT_BACKLOG.md`. Never invent businesses, prices or statistics; every number needs a source found during the run. Never merge to `main` yourself; open a pull request for Cody to review.

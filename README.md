# Catalina Alvarado website

Static site for Catalina Alvarado, loan officer and branch manager, Fairway Home Mortgage (NMLS #244848). Built with [Astro](https://astro.build).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
npm run check    # after a build: links, metadata, structured data, off-limits topics
```

## Settings

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Production address, for example `https://example.com`. Canonicals, sitemap, robots.txt, llms.txt and structured data use it. On Vercel it falls back to the production domain. |
| `PUBLIC_LEAD_ENDPOINT` | Optional. URL that accepts the contact form as JSON (`name`, `contact`, `state`, `timing`, `body`, `source`). Without it, the form opens an email to Catalina. |

## Where things live

- `src/data/site.ts`: name, NMLS, phone, office, reviews. Change a fact here and every page, the footer and the structured data follow.
- `src/content/questions/*.md`, `src/content/loans/*.md`: one file per page. `answer` is the short answer shown under the title and quoted in structured data. Keep it to 40 to 70 words that make sense alone.
- `src/data/loan-limits-2027.json`: from FHFA's county file. Columns are county, then limits for 1 to 4 units.

## Content rules

- Do not discuss interest rates or ITIN loans. `npm run check` fails if they appear.
- Every figure needs an official source in `sources`. Change `updated` only when the facts were re-checked.
- Fairway compliance reviews changes before they go live.

## Dates to remember

- **January:** Nevada Home Is Possible price and income limits.
- **Late November:** next year's FHFA and FHA loan limits.
- **Quarterly:** review score and count in `site.ts`, CalHFA terms, Dream For All rounds.

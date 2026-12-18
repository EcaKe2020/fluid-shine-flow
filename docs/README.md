# ECA Networks website: working docs

| Doc                                        | For                       | What's in it                                                                                                                                                                                |
| ------------------------------------------ | ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [technical-seo.md](technical-seo.md)       | Web engineer              | Why the guides weren't indexed and what fixed it; **the launch runbook**; URL rules; structured data; Core Web Vitals budgets and results; what the build checks; issues for the store team |
| [guides-authoring.md](guides-authoring.md) | Technical desk, writers   | How to write, price, link and publish a guide; the Engineered Answers checklist; the pre-publish QA checklist; merging guides                                                               |
| [content-briefs.md](content-briefs.md)     | Technical desk, marketing | Briefs for the 12 flagship guides: keyword, long-tails, quotable answer, outline, tables, worked example, FAQs, links, data to collect                                                      |
| [measurement.md](measurement.md)           | Marketing, management     | KPIs, GA4 and Search Console setup, the monthly AI citation check, the 90-day calendar                                                                                                      |
| [seasonal-theme.md](seasonal-theme.md)     | Web engineer              | The Christmas 2026 theme (ribbon, logo hat, home greeting): the one-line switch, preview, weights and how to make the next one                                                              |

## Commands

| Command                   | Does                                                                                                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run dev`             | Local site with live reload. Guide checks print in the terminal.                                                                                        |
| `npm run prices:sync`     | Reads store prices for every `{{TOKEN}}` into `src/content/price-catalog.ts`. Run before a publishing build.                                            |
| `npm run build`           | Checks guides, builds and prerenders every page, writes the sitemap, feeds, `llms.txt` files and redirects, then audits the output. Fails on any error. |
| `npm run seo:check`       | Re-runs the post-build audit on `dist/`.                                                                                                                |
| `npm run indexnow`        | After a deploy: tells Bing and other IndexNow engines about every sitemap URL (or pass paths).                                                          |
| `npm run images:optimize` | Rebuilds the AVIF, WebP and JPEG copies of photos after a source photo changes.                                                                         |

## Ground rules

- Never invent a price, stock level, certification, delivery promise or service level. Store
  prices come from `{{TOKENS}}`. Market figures carry an "indicative … Dec 2026" label and a
  source.
- Never change a live URL without a redirect (`redirectFrom`).
- Everything is reversible:
  - the seasonal theme is one flag;
  - redirects are generated, so removing a `redirectFrom` removes its rule;
  - the guide standard is opt-in per guide (`qa: "strict"`).

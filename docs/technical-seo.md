# Technical SEO: findings, fixes and the launch runbook

Status on 18 December 2026. Every fix described here is built and passes `npm run build`. None
of it is live until the build is deployed.

## 1. Why the guides were not indexed

| #   | Finding                                                                          | Evidence                                                                                                                                                                                             | Fix                                                                                                                                                                                           |
| --- | -------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | **A duplicate of the old site is still live at `fluid-shine-flow.lovable.app`.** | `/`, `/insights` and `/solutions/*` return 200 there. The copy has no canonical tag and its robots.txt allows Googlebot. Before the migration, the site's own canonical tags pointed at that domain. | **Done 18 Dec 2026:** the Lovable project was deleted. `/` and `/insights` there now return 404 (section 2, step 2).                                                                          |
| 2   | **The old guide URLs returned 404 with no redirect.**                            | `/insights/` and the six `/insights/<slug>` pages were in the old sitemap, so Google kept finding dead URLs.                                                                                         | Every old address now has a 301 to its new URL, generated into `public/.htaccess` from each guide's `redirectFrom` (40 rules). The build fails if a target page doesn't exist.                |
| 3   | **Thin, overlapping pages.**                                                     | Median guide was 469 words. 25 of 32 were under 600 words, and six were ~200-word stubs. 17 had no table. Several planned topics duplicated existing guides.                                         | The Engineered Answers standard and the build checks (section 6). Overlapping topics are upgraded in place, not duplicated (see `content-briefs.md`).                                         |
| 4   | **Weak internal linking.**                                                       | "Related" links always took the first guides of each section, so many guides had no inbound links.                                                                                                   | Each guide names its own related guides. The site now has category hubs, a guide index, guide links on product and solution pages, and in-text links. The deepest page is 2 clicks from home. |
| 5   | **Heavy JavaScript.**                                                            | Guide pages loaded 183.9 KB gz, because every page bundled the text of every guide. `/products/` loaded 305 KB gz.                                                                                   | Guide text now loads per guide. Images are no longer inlined, and the toaster and PDF library load on demand. Every page is now under 150 KB gz (section 5).                                  |

Checked and fine: pages return 200 to browsers and to Googlebot, robots.txt allows all
crawlers (search, AI search and social), and http/www redirects take one hop.

## 2. Launch runbook (do in this order)

1. **Deploy** the contents of `dist/client/` as usual. Then spot-check:
   - `curl -sI https://ecanetworks.co.ke/guides/cabling/poe-power-budget/` returns `200`;
   - `curl -sI https://ecanetworks.co.ke/insights/sizing-poe-budget` returns `301` with
     `Location: https://ecanetworks.co.ke/guides/cabling/poe-power-budget/`;
   - `curl -sI https://ecanetworks.co.ke/guides/sizing-poe-budget` returns the same 301.
2. **Unpublish `fluid-shine-flow.lovable.app`.** Done 18 Dec 2026: the project was deleted,
   and `/` and `/insights` there return 404. Google drops 404 pages on its next visits. If
   anyone republishes it, use this codebase: every page here declares
   `https://ecanetworks.co.ke/...` as canonical, so Google would credit the real domain.
3. **Google Search Console** (Domain property for `ecanetworks.co.ke`):
   - Sitemaps: submit `https://ecanetworks.co.ke/sitemap.xml` (60 URLs: pages including the
     three branch pages, solutions, 6 guide hubs, 32 guides). Resubmit after each deploy that adds guides.
   - URL Inspection: run "Test live URL", then "Request indexing", for `/guides/`, the six
     hubs (`/guides/fibre/`, `/guides/cabling/`, `/guides/networking/`, `/guides/security/`,
     `/guides/isp/`, `/guides/starlink/`), then the strict guides. Requests have a daily quota,
     so work down that list over several days.
   - Pages report: expect old URLs under "Page with redirect", which is correct. Watch
     "Discovered – currently not indexed" and "Crawled – currently not indexed" for
     `/guides/` URLs. Those usually mean thin content, so upgrade that guide next.
   - Don't use the Removals tool for old URLs: it only hides them for about six months. The 301s
     move their signals to the new URLs.
4. **Bing Webmaster Tools** (the site is verified by `BingSiteAuth.xml`): submit the same
   sitemap. Then run `npm run indexnow` once after the deploy. It submits every sitemap URL
   to IndexNow (Bing, Yandex and others), which also feeds Copilot and ChatGPT search.
   After publishing a single guide: `npm run indexnow -- /guides/<category>/<slug>/`.
5. **Fill in the shop coordinates** in `src/components/site/BusinessSchema.tsx` (`GEO`).
   Copy them from the Google Business Profile pins for the Nairobi, Eldoret and Mombasa
   counters. They are left empty on purpose: never guess coordinates. Mombasa is new: create and
   verify its profile first, with the same name format, "Meru Road, near Fantasy Restaurant",
   +254 707 309 309 and the hours on the site, then copy its pin. Don't reuse the store's geo meta tag either,
   because it holds the generic Nairobi centre point.
6. **Two weeks later:** check the Pages report and the `/guides/` filter in Performance (see
   `measurement.md`).

## 3. URL rules

- Guides live at `/guides/{category}/{slug}/`. Categories: `fibre`, `cabling`, `networking`,
  `security`, `isp`, `starlink`. Each category has a hub page at `/guides/{category}/`.
- Slugs are lowercase words joined by hyphens, at most five words, with no year and no
  parameters. The build rejects anything else.
- Every URL ends in `/`. The server 301s the slashless form, and canonicals, sitemap and links
  all use the slash.
- **Never rename a live URL without a redirect.** To move or merge a guide, add the old path to the
  surviving guide's `redirectFrom` (no trailing slash). The build writes the 301 and refuses
  a redirect from a page that still exists. Hand-written exceptions (`/insights`, `/price-list`)
  are in `EXTRA_REDIRECTS` in `scripts/seo-files.ts`.

## 4. Structured data (JSON-LD)

| Page                      | Types                                                                                                                                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every page                | Organization (contact points, brands, `sameAs` = store and social profiles); LocalBusiness + ElectronicsStore ×3 (Nairobi, Eldoret and Mombasa counters: address, opening hours); WebSite with SearchAction |
| Every page except home    | BreadcrumbList                                                                                                                                                                                              |
| Guide                     | WebPage, Article (author = ECA Networks technical desk, dates, word count, `speakable` = headline and short answer, `citation`), ImageObject, FAQPage, BreadcrumbList                                       |
| Guide hub and guide index | CollectionPage, ItemList of guides, BreadcrumbList                                                                                                                                                          |
| Legal pages               | WebPage + BreadcrumbList                                                                                                                                                                                    |

Know the limits:

- **SearchAction** points at `/guides/?q=`, which works as a site search. Google retired the
  sitelinks search box in November 2024, so it brings no Google feature. It is kept because it
  costs nothing and other consumers can read it.
- **FAQ rich results** have been limited to government and health sites since 2023. FAQPage
  markup is still worth it, because Bing and AI answer engines read it. Don't expect FAQ
  snippets in Google.
- **`geo`** is emitted only once the coordinates are filled in (runbook step 5).

## 5. Core Web Vitals

**Budgets** (the audit enforces the first one):

| Metric                      | Target                         | How it is checked                                             |
| --------------------------- | ------------------------------ | ------------------------------------------------------------- |
| JavaScript per page         | ≤ 150 KB gzipped               | `seo-audit.mjs`: an error on `/guides/*`, a warning elsewhere |
| LCP (largest content paint) | < 2.5 s on 4G mobile           | PageSpeed Insights and CrUX after deploy                      |
| CLS (layout shift)          | ≈ 0 (Google's "good" is < 0.1) | Lab: 0 on the home page, ≤ 0.013 on every other page tested   |
| INP (interaction delay)     | < 200 ms                       | Field data only (CrUX), once traffic is enough                |

**JavaScript per page, gzipped** (18 Dec 2026 build):

| Page                     | Before   | Now, Christmas theme on | Theme off |
| ------------------------ | -------- | ----------------------- | --------- |
| Home                     | 180.2 KB | 147.3 KB                | 144.4 KB  |
| `/guides/`               | 177.1 KB | 146.8 KB                | 141.1 KB  |
| `/guides/cabling/` (hub) | 174.6 KB | 139.1 KB                | 136.5 KB  |
| A guide                  | 183.9 KB | 147.0 KB                | 141.3 KB  |
| `/products/`             | 305 KB   | 137.6 KB                | 143.8 KB  |
| `/contact/`              | —        | 135.0 KB                | 140.4 KB  |
| `/solutions/security/`   | —        | 145.2 KB                | 142.6 KB  |

The theme's own code is about 3 KB. The rest of the difference is the bundler grouping shared
code differently when the theme is on, which is why some pages get lighter. Switch the theme
off at the first deploy after 5 January (`seasonal-theme.md`).

**Font swap (fixed 18 Dec 2026).** The headline and body fonts download after the page first
paints, and the browser shows a stand-in font until then. The stand-in was much narrower, and
the home headline's width was set in `ch` (the width of a "0" in the current font). So the
headline took 5 lines in the stand-in and 3 in Unbounded, and the whole hero jumped when the
font arrived: CLS 0.093 in the lab. Two changes in `src/styles.css` and `Hero.tsx` fix it:

- Arial fallbacks scaled to match: "Unbounded Fallback" (`size-adjust: 120%`) and "Archivo
  Fallback" (`98%`), with ascent and descent overrides, next in each font stack. They need no
  download.
- The headline's maximum width is in `em` (14.03em, 11.4em at 1280 px and up). That is exactly
  the old 16ch and 13ch in Unbounded, so the page looks the same once the font is in.

With the web fonts blocked, the headline now keeps the same size and 3 lines at every width
tested, and CLS is 0. Phones without Arial (most Android) skip the fallback and behave as
before.

**Lab timing:** headless Edge on Windows, throttled to slow 4G (150 ms RTT, 1.6 Mbps) with 4×
slower CPU.

| Page       | LCP, quiet machine      | LCP, machine at 100% CPU |
| ---------- | ----------------------- | ------------------------ |
| A guide    | 2.5–2.9 s               | 3.9–6.4 s                |
| `/guides/` | ≈ 3.4 s                 | —                        |
| Home       | ≈ 4.5 s (hero headline) | 3.7–9.4 s                |

The network side is fine: the only render-blocking file (the 19 KB stylesheet) arrives by
0.83 s. Everything after that is CPU time, so the numbers swing with whatever else the test
computer is doing. The traces also show the first layout dominated by Windows font lookups,
which an Android phone doesn't pay. **These numbers can't settle LCP. Confirm with
PageSpeed Insights (mobile) right after deploy, and with CrUX field data once there is
traffic.**

**Next steps, if field LCP misses 2.5 s:**

- set `font-display: optional` on the Unbounded headline font;
- stop preloading Unbounded on guide pages, where the headline uses the body font.

**Images:** guide and card photos are AVIF with WebP fallback at 480 and 960 px, lazy-loaded
below the fold. Social previews are 1200×630 JPEG. Run `npm run images:optimize` after adding or
changing a source photo.

## 6. Internal linking rules (enforced)

Every guide links to:

- at least two other guides in its text, plus its related cards;
- its store collection (`data-cta="collection"`);
- the quotation desk (`data-cta="quote"`).

Every store collection lists the guides that help a buyer spec it. On this site that means the
product cards (`SPEC_GUIDES` in `src/lib/shop.ts`) and the solution pages. For the store
itself, the build publishes `https://ecanetworks.co.ke/guide-links.json` (collections → guides,
with titles, answers and URLs), so the store team can add "Spec it first" links to collection
pages without copying text by hand.

## 7. What the build checks

`npm run build` stops on any of these:

- **Guide checks** (`scripts/guide-checks.ts`):
  - registry complete and slugs unique;
  - URL rules; valid categories and store collections; dates;
  - plain-text answers and headlines;
  - at least 2 related guides that exist;
  - unique section anchors, and tables with even rows;
  - every in-text link resolves; every price token exists;
  - redirects valid and not shadowing live pages.
- **Strict guides** (`qa: "strict"`) must also pass the full Engineered Answers checklist (see
  `guides-authoring.md`). For the rest, the build prints the gaps as a backlog.
- **Post-build audit** (`scripts/seo-audit.mjs`, also `npm run seo:check`):
  - per page: title, description, canonical, robots, Open Graph, valid JSON-LD;
  - BreadcrumbList on every non-home page;
  - guide pages: Article + FAQPage + BreadcrumbList, 2+ guide links, collection and quote
    links, no unreplaced price tokens;
  - the JavaScript budget;
  - crawl depth ≤ 3 clicks from home, with no orphan pages;
  - every redirect target is a real page.

## 8. Issues for the store team (ecanetworks.com)

These are outside this codebase but affect search and the guides' links:

1. The store's 404 page is indexable (`robots: index` and a self canonical). It should send
   `noindex` and a real 404 status.
2. The **Routers** category is empty ("No products found"). This site now links to Wireless
   Devices instead. Fill the category or remove it.
3. The 24-core ADSS product's name and URL state different spans. The guides avoid quoting
   its span until one is corrected.
4. Some products have no price in their structured data, so guides can't quote them. They link
   to the store instead.
5. The store's geo meta tag is the generic Nairobi centre point (-1.2921, 36.8219), not the
   shop's location.

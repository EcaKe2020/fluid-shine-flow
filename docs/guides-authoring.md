# Writing and publishing a guide

Guides are written to the **Engineered Answers** standard. Each one opens with a short answer
an engineer would give and shows its working with a table and a Kenyan worked example. It
ends with a checklist and the questions buyers ask. Search engines and AI answer engines quote
pages shaped like this. The build checks the standard, so a guide marked strict can't go live
with a gap.

The reference guide, to copy, is `src/content/guides/poe-power-budget.ts`
(live at `/guides/cabling/poe-power-budget/`).

## 1. Where a guide lives

1. Create `src/content/guides/<slug>.ts`. The slug becomes the URL:
   `/guides/<category>/<slug>/`.
2. Add one import line for it to `src/content/guide-registry.ts`. The build fails with a
   reminder if you forget.
3. Optional: give it its own photo in `BY_SLUG` in `src/lib/guide-images.ts`. Otherwise it
   uses its category's photo.
4. Optional: if store buyers should see it, add the slug to that collection's list in
   `SPEC_GUIDES` (`src/lib/shop.ts`).

A guide file has two parts:

```ts
import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "poe-power-budget", // lowercase-hyphenated, ≤ 5 words, no year
  category: "cabling", // fibre | cabling | networking | security | isp | starlink
  title: "PoE power budget: sizing a switch so every camera stays powered", // the H1
  seoTitle: "PoE Power Budget: How to Size a PoE Switch in Kenya", // ≤ 60 chars, says Kenya
  keyword: "PoE power budget", // must appear in seoTitle
  description: "…150 to 160 characters, with a number or KSh figure…",
  answer: "…40 to 60 words, plain text, quotable on its own…",
  read: "6 min read",
  published: "21 September 2026",
  updated: "18 December 2026", // change whenever facts or prices change
  buyCategory: "structuredCabling", // store collection this guide sells into
  related: ["cat6-vs-cat6a-kenya", "90-metre-cabinet-rule"], // ≥ 2, most relevant first
  redirectFrom: ["/guides/sizing-poe-budget"], // old addresses that should 301 here
  qa: "strict", // the build now enforces the full checklist
} satisfies GuideMeta;

export const body = {
  intro: "…why the question matters; no prices here…",
  sections: [
    { heading: "…", paragraphs: ["…"], table: { caption: "…", headers: [], rows: [] } },
    {
      heading: "Worked example: …",
      kind: "worked-example",
      paragraphs: ["…"],
      ordered: true,
      points: ["…"],
    },
    { heading: "… checklist", kind: "checklist", paragraphs: ["…"], points: ["…"] },
  ],
  faqs: [{ q: "…", a: "…" }], // ≥ 3; they become the FAQPage structured data
  citations: [{ label: "…", href: "https://…" }], // sources for any figure that isn't ours
} satisfies GuideBody;
```

A section renders its paragraphs, then its table, then its points.

## 2. Links and prices inside the text

- **Links:** `[label](/guides/cabling/cat6-vs-cat6a-kenya/)` for site pages, or full `https://`
  URLs. The build fails on a link to a page that doesn't exist.
- **Store prices:** `{{POE_SWITCH_DLINK_28P}}`. On the page this becomes the store price, such
  as "KSh 38,000", linked to the product. A note on the page dates it.
  - **Never type a price into a guide.** Prices come from the store.
  - Tokens are listed in `src/content/price-tokens.json`, each mapped to a store product page.
  - Add a token by adding a line there, then running `npm run prices:sync`.
  - `npm run prices:sync` reads every token's price and stock status from the store's own
    product structured data into `src/content/price-catalog.ts`. **Run it right before you
    build for publishing.**
  - A product the store doesn't price shows as a "current store price" link instead of a
    figure.
- **Market prices (not ours):** a section may quote KSh figures only with a visible label that
  includes the word "indicative", for example `priceLabel: "Indicative market range, Dec 2026"`.
  The figures need a source you can show: real supplier quotes, or published price lists in
  `citations`. Never write prices into the intro or the answer.

## 3. The Engineered Answers checklist

For a guide with `qa: "strict"`, the build fails on any unmet item. For other guides, it lists
the gaps.

| #   | Item                  | Rule                                                                                                       |
| --- | --------------------- | ---------------------------------------------------------------------------------------------------------- |
| 1   | Short answer          | 40–60 words, plain text, answers the headline question directly                                            |
| 2   | SEO title             | ≤ 60 characters, contains the keyword and "Kenya"                                                          |
| 3   | Meta description      | 150–160 characters, contains a number or KSh figure                                                        |
| 4   | Comparison table      | At least one                                                                                               |
| 5   | Worked example        | A section with `kind: "worked-example"`, using a Kenyan setting. Label example inputs as examples.         |
| 6   | Checklist             | A section with `kind: "checklist"` and points                                                              |
| 7   | FAQ                   | At least 3 questions (they also feed FAQPage structured data)                                              |
| 8   | Guide links           | At least 2 in-text links to other guides, plus 2+ `related`                                                |
| 9   | Prices                | Store prices via `{{TOKENS}}` only. Typed KSh figures only in a section with an "indicative" `priceLabel`. |
| 10  | Store and quote links | Added by the page template: the `buyCategory` collection and the quotation desk                            |

## 4. Pre-publish QA checklist

The build covers what a machine can check. A person covers the rest. Before setting
`qa: "strict"` or publishing an update:

**Facts**

- [ ] Every technical figure is from a standard, a manufacturer page or our own measurement,
      with a source in `citations` where it isn't common knowledge.
- [ ] No invented certifications, stock levels, delivery promises or service levels. Claims
      about ECA only repeat what the site already states: three counters (Nairobi, Eldoret,
      Mombasa), same-day dispatch for orders before 2pm on working days, delivery to all 47
      counties, local warranty assessment, quotations within two business hours.
- [ ] Worked-example inputs are labelled as examples, and the arithmetic has been re-done
      on a calculator.
- [ ] Market price ranges (if any) carry the "indicative … Dec 2026" label and a source.

**Words**

- [ ] The answer still makes sense quoted alone, with no "as above" and no "this guide".
- [ ] The headline asks the question a buyer would type, and the answer replies in its first
      sentence.
- [ ] Kenyan context is real: places, power cuts, pole owners, county or Communications
      Authority rules where relevant.

**Build and page**

- [ ] `npm run prices:sync` then `npm run build`: no errors.
- [ ] Open the page on a phone width (`npm run preview`):
  - tables scroll inside their box;
  - prices show as KSh figures, not `{{…}}`;
  - links work.
- [ ] `updated` date changed if facts or prices changed.

**After deploy**

- [ ] `npm run indexnow -- /guides/<category>/<slug>/`
- [ ] Search Console, URL Inspection: test the live URL, then request indexing.
- [ ] Add the guide to the AI citation prompts in `measurement.md` if it targets a new
      question.

## 5. Merging or retiring a guide

1. Move the useful content into the surviving guide.
2. Add the old URL (`/guides/<category>/<old-slug>`, no trailing slash) and the retired guide's
   own `redirectFrom` entries to the survivor's `redirectFrom`.
3. Delete the old file and its line in `guide-registry.ts`.
4. Build. The build lists every link, related entry and `SPEC_GUIDES` reference that still
   points at the old slug. Fix them until it passes.
5. Deploy. The 301 is generated into `.htaccess` automatically.

## 6. Images

Guide photos are served as AVIF and WebP at 480 and 960 px, with a 1200×630 JPEG for social
previews. To add a new photo:

1. Put the original in `src/assets/`.
2. Add it to the list in `scripts/optimize-images.mjs` and run `npm run images:optimize`.
3. Reference it in `src/lib/guide-images.ts` with alt text that describes the photo.
4. Commit the generated files in `src/assets/optimized/`.

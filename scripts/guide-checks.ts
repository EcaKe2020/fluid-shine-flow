/**
 * Publishing checks for guides, run by the build through scripts/seo-files.ts.
 *
 * Errors stop `npm run build`. Every guide must pass the checks that keep pages, links,
 * prices and redirects correct. Guides marked `qa: "strict"` must also pass the Engineered
 * Answers checklist (docs/guides-authoring.md); for the others, the checklist gaps are
 * reported as a backlog, so the build shows how far each guide is from the standard.
 */
import fs from "node:fs";
import path from "node:path";
import { ALL_GUIDES } from "../src/content/guide-registry";
import {
  GUIDE_CATEGORIES,
  guidePath,
  guideTitle,
  headingId,
  wordCount,
  type Guide,
} from "../src/lib/guide-types";
import { parseInline, plainText } from "../src/lib/inline";
import { PRICE_CATALOG } from "../src/lib/prices";
import { toIsoDate } from "../src/lib/seo";
import { SHOP_CATEGORIES, SPEC_GUIDES } from "../src/lib/shop";

export type GuideCheckReport = {
  errors: string[];
  warnings: string[];
  /** Checklist item -> guides (not yet strict) that miss it. */
  backlog: Map<string, string[]>;
  strictCount: number;
};

/** A KSh or KES amount typed into the text, as opposed to a {{TOKEN}} filled from the store. */
const LITERAL_KSH = /\b(?:KSh|KES|Kshs?)\.?\s?\d/i;

function sectionTexts(s: Guide["sections"][number]) {
  return [
    s.heading,
    ...s.paragraphs,
    ...(s.points ?? []),
    ...(s.table ? [s.table.caption ?? "", ...s.table.headers, ...s.table.rows.flat()] : []),
  ];
}

function guideTexts(g: Guide) {
  return [g.intro, ...g.sections.flatMap(sectionTexts), ...g.faqs.flatMap((f) => [f.q, f.a])];
}

const normalise = (s: string) =>
  s
    .toLowerCase()
    .replace(/fiber/g, "fibre")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/**
 * The Engineered Answers checklist. Returns the items a guide misses, as short labels.
 * Kept in one place so the strict errors and the backlog report always agree.
 */
function checklistGaps(g: Guide): string[] {
  const gaps: string[] = [];
  const answerWords = wordCount(plainText(g.answer));
  if (answerWords < 40 || answerWords > 60) gaps.push(`answer is ${answerWords} words (40-60)`);
  if (!g.sections.some((s) => s.table)) gaps.push("no comparison table");
  if (!g.sections.some((s) => s.kind === "worked-example")) gaps.push("no worked example");
  if (!g.sections.some((s) => s.kind === "checklist" && (s.points?.length ?? 0) > 0))
    gaps.push("no checklist");
  if (g.faqs.length < 3) gaps.push(`${g.faqs.length} FAQs (at least 3)`);

  const title = guideTitle(g);
  if (title.length > 60) gaps.push(`SEO title is ${title.length} characters (60 max)`);
  if (!/kenya/i.test(title)) gaps.push("SEO title does not say Kenya");
  if (!g.keyword) gaps.push("no target keyword");
  else if (!normalise(title).includes(normalise(g.keyword)))
    gaps.push(`SEO title does not contain the keyword "${g.keyword}"`);

  const desc = g.description;
  if (!desc) gaps.push("no meta description");
  else {
    if (desc.length < 150 || desc.length > 160)
      gaps.push(`meta description is ${desc.length} characters (150-160)`);
    if (!/\d|KSh/.test(desc)) gaps.push("meta description has no number or KSh figure");
  }

  for (const s of g.sections) {
    const quotesKsh = sectionTexts(s).some((t) => LITERAL_KSH.test(t));
    if (quotesKsh && !s.priceLabel)
      gaps.push(`section "${s.heading}" quotes KSh figures without a priceLabel`);
    if (s.priceLabel && !/indicative/i.test(s.priceLabel))
      gaps.push(`section "${s.heading}" priceLabel does not say "indicative"`);
  }
  if (LITERAL_KSH.test(g.intro))
    gaps.push("intro quotes a KSh figure (move it into a labelled section)");

  const guideLinks = new Set(
    guideTexts(g)
      .flatMap(parseInline)
      .filter((p) => p.kind === "link" && p.href.startsWith("/guides/"))
      .map((p) => (p.kind === "link" ? p.href.replace(/\/?(#.*)?$/, "") : "")),
  );
  guideLinks.delete(guidePath(g));
  if (guideLinks.size < 2)
    gaps.push(`${guideLinks.size} in-text links to other guides (at least 2)`);
  return gaps;
}

/**
 * @param root     project root
 * @param pagePaths every page path that exists outside the guides, without trailing slash
 */
export function checkGuides(root: string, pagePaths: Iterable<string>): GuideCheckReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  const backlog = new Map<string, string[]>();
  const bySlug = new Map<string, Guide>();

  // --- every guide file is in the registry, once ---
  const dir = path.join(root, "src", "content", "guides");
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".ts"))
    .map((f) => f.replace(/\.ts$/, ""));
  for (const g of ALL_GUIDES) {
    if (bySlug.has(g.slug)) errors.push(`guide slug "${g.slug}" is used twice`);
    bySlug.set(g.slug, g);
  }
  for (const f of files) {
    if (!bySlug.has(f))
      errors.push(
        `src/content/guides/${f}.ts is not listed in src/content/guide-registry.ts, or its meta.slug is not "${f}"`,
      );
  }

  const tokens = JSON.parse(
    fs.readFileSync(path.join(root, "src", "content", "price-tokens.json"), "utf8"),
  ) as Record<string, string>;

  const validPaths = new Set<string>([
    ...pagePaths,
    "/guides",
    ...GUIDE_CATEGORIES.map((c) => `/guides/${c.id}`),
    ...ALL_GUIDES.map(guidePath),
  ]);
  const redirectSources = new Map<string, string>();

  for (const g of ALL_GUIDES) {
    const where = `guide ${g.slug}`;

    // URL rules: lowercase words and hyphens, five words at most, no dates.
    const words = g.slug.split("-");
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(g.slug))
      errors.push(`${where}: slug must be lowercase words joined by hyphens`);
    if (words.length > 5) errors.push(`${where}: slug has ${words.length} words (5 max)`);
    if (words.some((w) => /^(19|20)\d{2}$/.test(w))) errors.push(`${where}: slug contains a year`);

    if (!GUIDE_CATEGORIES.some((c) => c.id === g.category))
      errors.push(`${where}: unknown category "${g.category}"`);
    if (!(g.buyCategory in SHOP_CATEGORIES))
      errors.push(`${where}: unknown buyCategory "${g.buyCategory}"`);

    for (const field of ["published", "updated"] as const) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(toIsoDate(g[field])))
        errors.push(`${where}: ${field} "${g[field]}" is not a date like "21 September 2026"`);
    }
    if (toIsoDate(g.published) > toIsoDate(g.updated))
      errors.push(`${where}: published is after updated`);
    if (!/^\d+ min read$/.test(g.read))
      errors.push(`${where}: read "${g.read}" should look like "6 min read"`);

    // The answer and headline render as plain text and feed meta tags: no markup in them.
    for (const [field, text] of [
      ["answer", g.answer],
      ["title", g.title],
    ] as const) {
      if (parseInline(text).some((p) => p.kind !== "text"))
        errors.push(`${where}: ${field} must be plain text (no links or price tokens)`);
    }

    // Related guides: at least two, real, not itself.
    if (g.related.length < 2) errors.push(`${where}: needs at least 2 related guides`);
    for (const r of g.related) {
      if (r === g.slug) errors.push(`${where}: lists itself as related`);
      else if (!bySlug.has(r)) errors.push(`${where}: related guide "${r}" does not exist`);
    }
    if (new Set(g.related).size !== g.related.length)
      errors.push(`${where}: duplicate related guides`);

    if (g.faqs.length === 0) errors.push(`${where}: needs at least one FAQ`);

    // Sections: unique anchors, tables with even rows.
    const ids = new Set<string>();
    for (const s of g.sections) {
      const id = headingId(s.heading);
      if (ids.has(id)) errors.push(`${where}: two sections share the anchor #${id}`);
      ids.add(id);
      if (s.table) {
        s.table.rows.forEach((row, i) => {
          if (row.length !== s.table!.headers.length)
            errors.push(
              `${where}: table in "${s.heading}" row ${i + 1} has ${row.length} cells for ${s.table!.headers.length} headers`,
            );
        });
      }
    }

    // Inline links and price tokens.
    for (const part of guideTexts(g).flatMap(parseInline)) {
      if (part.kind === "link") {
        const href = part.href;
        if (href.startsWith("/")) {
          const clean = href.split("#")[0]!.replace(/\/+$/, "") || "/";
          if (!/\.[a-z0-9]+$/i.test(clean) && !validPaths.has(clean) && clean !== "/")
            errors.push(`${where}: link to ${href} does not match any page`);
        } else if (!/^https:\/\//.test(href)) {
          errors.push(`${where}: link "${href}" must be a site path or an https URL`);
        }
      } else if (part.kind === "price") {
        if (!(part.token in tokens))
          errors.push(
            `${where}: unknown price token {{${part.token}}} (add it to src/content/price-tokens.json)`,
          );
        else if (!PRICE_CATALOG.prices[part.token])
          warnings.push(
            `${where}: {{${part.token}}} has no store price yet; it shows as a store link`,
          );
      }
    }

    // Old addresses that 301 here.
    for (const from of g.redirectFrom ?? []) {
      if (!/^\/[a-z0-9/-]+[a-z0-9]$/.test(from))
        errors.push(
          `${where}: redirectFrom "${from}" must be a site path without a trailing slash`,
        );
      if (validPaths.has(from)) errors.push(`${where}: redirectFrom "${from}" is a live page`);
      const prior = redirectSources.get(from);
      if (prior) errors.push(`${where}: redirectFrom "${from}" is also claimed by ${prior}`);
      redirectSources.set(from, g.slug);
    }

    // The Engineered Answers checklist.
    const gaps = checklistGaps(g);
    if (g.qa === "strict") {
      for (const gap of gaps) errors.push(`${where} (strict): ${gap}`);
    } else {
      for (const gap of gaps) {
        const key = gap
          .replace(/^section ".*" (quotes|priceLabel)/, "a section $1")
          .replace(/"[^"]*"/g, "…")
          .replace(/^\d+ /, "too few ")
          .replace(/is \d+ (words|characters)/, "out of range");
        backlog.set(key, [...(backlog.get(key) ?? []), g.slug]);
      }
    }
  }

  for (const [collection, slugs] of Object.entries(SPEC_GUIDES)) {
    for (const s of slugs) {
      if (!bySlug.has(s)) errors.push(`SPEC_GUIDES.${collection}: guide "${s}" does not exist`);
    }
  }

  return {
    errors,
    warnings,
    backlog,
    strictCount: ALL_GUIDES.filter((g) => g.qa === "strict").length,
  };
}

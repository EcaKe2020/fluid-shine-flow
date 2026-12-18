/**
 * Guide metadata for the app, plus on-demand loading of guide text.
 *
 * Each guide file exports `meta` (headline, answer, URL parts: a few hundred bytes) and `body`
 * (the full text). Pages import every guide's metadata eagerly through a "?meta" import, which
 * the bundler trims to that one export, and a guide's body arrives in its own small chunk when
 * that guide is opened. Adding guides therefore doesn't add JavaScript to any other page.
 *
 * Build scripts that need every body at once use src/content/guide-registry.ts instead.
 */
import {
  GUIDE_CATEGORIES,
  type GuideBody,
  type GuideCategoryId,
  type GuideMeta,
} from "./guide-types";
import { toIsoDate } from "./seo";

const META = import.meta.glob<GuideMeta>("../content/guides/*.ts", {
  query: "?meta",
  import: "meta",
  eager: true,
});
const BODIES = import.meta.glob<GuideBody>("../content/guides/*.ts", { import: "body" });

/** Every guide, newest first (ties by headline). */
export const GUIDES: GuideMeta[] = Object.values(META).sort(
  (a, b) =>
    toIsoDate(b.updated).localeCompare(toIsoDate(a.updated)) || a.title.localeCompare(b.title),
);

const BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));

export function getGuide(slug: string): GuideMeta | undefined {
  return BY_SLUG.get(slug);
}

export function guidesIn(category: GuideCategoryId): GuideMeta[] {
  return GUIDES.filter((g) => g.category === category);
}

/** Categories that currently hold at least one guide, in display order, with their guides. */
export function categoriesWithGuides() {
  return GUIDE_CATEGORIES.map((c) => ({ ...c, guides: guidesIn(c.id) })).filter(
    (c) => c.guides.length > 0,
  );
}

/** The curated related guides first, topped up from the same category. */
export function relatedGuides(meta: GuideMeta, count = 3): GuideMeta[] {
  const picked: GuideMeta[] = [];
  const add = (g: GuideMeta | undefined) => {
    if (g && g.slug !== meta.slug && !picked.includes(g) && picked.length < count) picked.push(g);
  };
  meta.related.forEach((slug) => add(getGuide(slug)));
  guidesIn(meta.category).forEach(add);
  return picked;
}

/** Loads one guide's text. Resolves from a per-guide chunk on the client. */
export async function loadGuideBody(slug: string): Promise<GuideBody> {
  const load = BODIES[`../content/guides/${slug}.ts`];
  if (!load) throw new Error(`No guide file for "${slug}"`);
  return load();
}

import { SITE_URL } from "./eca";

/** Stable @id anchors so every page's structured data points at the same entities. */
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Maximum snippet, image and video previews: what search and answer engines need to quote us. */
export const ROBOTS_META = "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1";

/** Absolute URL for a bundled asset or file path (images, feeds). Use pageUrl() for pages. */
export function absUrl(pathOrUrl: string) {
  if (/^https?:\/\//.test(pathOrUrl)) return pathOrUrl;
  return `${SITE_URL}${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`;
}

/**
 * Canonical absolute URL for a page. Every page URL ends in a slash: the prerender writes
 * each route as a folder (about/index.html) and the web server 301s /about to /about/, so
 * the slash form is the only one that answers 200 without a redirect.
 */
export function pageUrl(path: string) {
  const clean = path.split("#")[0]!.replace(/\/+$/, "");
  return `${SITE_URL}${clean}/`;
}

const MONTHS: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

/** "21 September 2026" -> "2026-09-21". Falls back to the input if it is not in that shape. */
export function toIsoDate(human: string) {
  const m = human.trim().match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  const month = m ? MONTHS[m[2]!.toLowerCase()] : undefined;
  if (!m || !month) return human;
  return `${m[3]}-${month}-${m[1]!.padStart(2, "0")}`;
}

/** BreadcrumbList node. `path` is a site path such as "/guides". */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: pageUrl(item.path),
    })),
  };
}

/** Wraps nodes in a single @graph document. */
export function graph(...nodes: Record<string, unknown>[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/**
 * Meta description from prose: as many whole sentences as fit in `max` characters, or, when that
 * would leave it shorter than `min`, the text cut at a word boundary.
 */
export function describe(text: string, max = 160, min = 120) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  let out = "";
  for (const sentence of clean.split(/(?<=[.!?])\s+/)) {
    const next = out ? `${out} ${sentence}` : sentence;
    if (next.length > max) break;
    out = next;
  }
  if (out.length >= min) return out;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

/** Trims to a search-snippet length at a word boundary, preferring a full first sentence. */
export function snippet(text: string, max = 158) {
  const first = text.split(/(?<=[.!?])\s+/)[0] ?? text;
  if (first.length <= max) return first;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

/**
 * Inline markup allowed inside guide text:
 *
 *   [label](/guides/fibre/adss-span-rating/)   a link (site paths or https URLs)
 *   {{ADSS_12C_60M_4KM}}                        a live store price, filled from the catalogue
 *
 * One parser feeds the page renderer, the plain-text fields (meta descriptions, structured
 * data) and the markdown export in llms-full.txt, so all three always agree.
 */
import { PRICE_CATALOG, formatPrice } from "./prices";

export type InlinePart =
  | { kind: "text"; text: string }
  | { kind: "link"; label: string; href: string }
  | { kind: "price"; token: string };

const PATTERN = /\[([^\]]+)\]\(([^)\s]+)\)|\{\{([A-Z0-9_]+)\}\}/g;

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const m of text.matchAll(PATTERN)) {
    const at = m.index ?? 0;
    if (at > last) parts.push({ kind: "text", text: text.slice(last, at) });
    if (m[3]) parts.push({ kind: "price", token: m[3] });
    else parts.push({ kind: "link", label: m[1]!, href: m[2]! });
    last = at + m[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
  return parts;
}

/** What a price token reads as when the catalogue has no figure for it. */
export const UNPRICED = "current store price";

/** Text of a price token: the catalogue figure, or a neutral phrase when there is none. */
export function priceText(token: string) {
  const entry = PRICE_CATALOG.prices[token];
  return entry ? formatPrice(entry) : UNPRICED;
}

/** Plain text with markup removed: link labels kept, prices filled in. */
export function plainText(text: string) {
  return parseInline(text)
    .map((p) => (p.kind === "text" ? p.text : p.kind === "link" ? p.label : priceText(p.token)))
    .join("");
}

/** Markdown with absolute links, for machine-readable exports. */
export function markdownText(text: string, absolute: (href: string) => string) {
  return parseInline(text)
    .map((p) =>
      p.kind === "text"
        ? p.text
        : p.kind === "link"
          ? `[${p.label}](${absolute(p.href)})`
          : priceText(p.token),
    )
    .join("");
}

/** Every price token used in a set of strings. */
export function priceTokens(texts: string[]) {
  const found = new Set<string>();
  for (const t of texts) for (const p of parseInline(t)) if (p.kind === "price") found.add(p.token);
  return [...found];
}

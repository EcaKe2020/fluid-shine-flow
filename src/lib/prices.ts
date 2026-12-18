/**
 * Live store prices for {{PRICE_TOKENS}} in guide text.
 *
 * Figures come from the ECA Networks store's own product pages (their Product/Offer
 * structured data), fetched by `npm run prices:sync` into src/content/price-catalog.ts.
 * Nothing here is typed in by hand: a token with no catalogue entry renders as a link to the
 * store rather than a made-up number.
 */
import { PRICE_CATALOG as CATALOG } from "../content/price-catalog";

export type PriceEntry = {
  /** Product name as listed on the store. */
  name: string;
  url: string;
  /** Whole currency units, e.g. 220000. */
  price: number;
  currency: string;
  /** schema.org availability name, e.g. "InStock" or "OutOfStock". */
  availability: string;
};

export type PriceCatalog = {
  /** ISO date the store was last read. */
  checked: string;
  prices: Record<string, PriceEntry>;
};

export const PRICE_CATALOG: PriceCatalog = CATALOG;

/** "KSh 220,000". Grouping done by hand so server and browser output can never differ. */
export function formatPrice(entry: Pick<PriceEntry, "price" | "currency">) {
  const amount = String(Math.round(entry.price)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${entry.currency === "KES" ? "KSh" : entry.currency} ${amount}`;
}

/** "18 Dec 2026", for the "store price, checked ..." note under a guide. */
export function checkedLabel(iso = PRICE_CATALOG.checked) {
  const [y, m, d] = iso.split("-").map(Number);
  const month = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ][(m ?? 1) - 1];
  return `${d} ${month} ${y}`;
}

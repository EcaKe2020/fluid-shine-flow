import { SHOP_URL } from "./eca";

/**
 * Category pages on the ecanetworks.com store that are live AND list products
 * (re-checked 2026-12-18). Keep this list to collections a buyer can actually buy from:
 * a wrong guess here is a dead end on a page we fully control.
 *
 * The store's /category/routers page exists but lists no products ("No products found");
 * MikroTik, Ubiquiti and TP-Link routers and switches are filed under Wireless Devices.
 * Add `routers` back here only once that collection has stock in it.
 */
export const SHOP_CATEGORIES = {
  fibreOptics: { path: "/category/fiber-optics-solutions", label: "Fibre Optics Solutions" },
  adss: { path: "/category/adss-cables", label: "ADSS Cables" },
  structuredCabling: { path: "/category/structured-cabling", label: "Structured Cabling" },
  wireless: { path: "/category/wireless-devices", label: "Wireless Devices" },
  hsgq: { path: "/category/hsgq", label: "HSGQ" },
  security: { path: "/category/security-cameras", label: "Security Cameras" },
  power: { path: "/category/power-backup-solutions", label: "Power Backup Solutions" },
  pabx: { path: "/category/pabx-solutions", label: "PABX Solutions" },
} as const;

export type ShopCategoryKey = keyof typeof SHOP_CATEGORIES;

/**
 * The guides that help a buyer specify each collection, most useful first (guide slugs).
 * The products and solutions pages link to these, and the build publishes the map as
 * /guide-links.json so the store can show the same "spec it first" links on its own
 * category and product pages. The build stops if a slug here isn't a real guide.
 */
export const SPEC_GUIDES: Record<ShopCategoryKey, readonly string[]> = {
  fibreOptics: ["fiber-optic-cable-buying-guide", "fusion-splicer-price-kenya"],
  adss: ["adss-span-rating", "fiber-optic-cable-buying-guide"],
  structuredCabling: ["cat6-vs-cat6a-kenya", "poe-power-budget"],
  wireless: ["best-router-50-users-kenya", "wisp-equipment-list-kenya"],
  hsgq: ["gpon-olt-sizing", "gpon-olt-stick"],
  security: ["cctv-buying-guide-kenya", "nvr-storage-sizing"],
  power: ["router-power-backup-kenya", "solar-vs-ups-networking"],
  pabx: ["pabx-buying-guide-kenya"],
};

/** Shop link tagged with the section it was clicked from, same convention as shopUrl(). */
export function shopCategoryUrl(category: ShopCategoryKey, medium: string) {
  return `${SHOP_URL}${SHOP_CATEGORIES[category].path}?utm_source=corporate-site&utm_medium=${encodeURIComponent(medium)}`;
}

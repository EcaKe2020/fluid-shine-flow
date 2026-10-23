import { SHOP_URL } from "./eca";

/**
 * Category pages on the ecanetworks.com store, confirmed live (checked 2026-10-24).
 * Keep this list to categories that actually exist on the shop — a wrong guess here
 * is a dead link on a page we fully control.
 */
export const SHOP_CATEGORIES = {
  fibreOptics: { path: "/category/fiber-optics-solutions", label: "Fibre Optics Solutions" },
  adss: { path: "/category/adss-cables", label: "ADSS Cables" },
  structuredCabling: { path: "/category/structured-cabling", label: "Structured Cabling" },
  routers: { path: "/category/routers", label: "Routers" },
  wireless: { path: "/category/wireless-devices", label: "Wireless Devices" },
  hsgq: { path: "/category/hsgq", label: "HSGQ" },
  security: { path: "/category/security-cameras", label: "Security Cameras" },
  power: { path: "/category/power-backup-solutions", label: "Power Backup Solutions" },
  pabx: { path: "/category/pabx-solutions", label: "PABX Solutions" },
} as const;

export type ShopCategoryKey = keyof typeof SHOP_CATEGORIES;

/** Shop link tagged with the section it was clicked from, same convention as shopUrl(). */
export function shopCategoryUrl(category: ShopCategoryKey, medium: string) {
  return `${SHOP_URL}${SHOP_CATEGORIES[category].path}?utm_source=corporate-site&utm_medium=${encodeURIComponent(medium)}`;
}

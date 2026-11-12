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

/** Search-result titles for guides whose on-page headline is too long to display in full. */
const SEO_TITLES: Record<string, string> = {
  "how-to-start-an-isp-in-kenya": "Start an ISP in Kenya: CAK Licences & Costs 2026",
  "nfp-license-kenya-tiers-explained": "NFP Licence Kenya: Tier 1, 2 & 3 Fees Explained",
  "wisp-equipment-list-kenya": "WISP Equipment List for Kenya: Launch Checklist",
  "cost-to-start-internet-business-kenya": "Cost to Start an Internet Business in Kenya 2026",
  "fiber-optic-cable-buying-guide": "Fiber Optic Cable Buying Guide: ADSS vs Duct",
  "how-ftth-works-kenya": "How FTTH Works in Kenya: Fibre-to-the-Home Guide",
  "fusion-splicer-buying-guide": "Fusion Splicer Buying Guide: Core vs V-Groove",
  "gpon-vs-gepon-kenya": "GPON vs GEPON for Kenyan ISPs in 2026",
  "mikrotik-router-setup-guide": "MikroTik Router Setup for Small Business (2026)",
  "best-router-for-50-users-kenya": "Best Router for 50+ Users in Kenya: hAP vs CCR",
  "gpon-olt-buying-guide": "GPON OLT Buying Guide: Sizing Ports",
  "cat6-vs-cat6a-kenya": "CAT6 vs CAT6A: Which Cabling Fits Your Office?",
  "cctv-buying-guide-kenya": "CCTV Buying Guide: Analogue vs IP, DVR vs NVR",
  "power-backup-for-routers-kenya": "Router Power Backup During Load Shedding in Kenya",
  "solar-vs-ups-networking-kenya": "Solar vs UPS Backup for Networking in Kenya",
  "pabx-buying-guide-kenya": "PABX Buying Guide: Choosing the Right Office Setup",
  "starlink-kenya-price-2026": "Starlink Kenya Price 2026: Kit, Plans & Value",
  "starlink-vs-fiber-kenya": "Starlink vs Fiber in Kenya: Business Guide 2026",
  "starlink-for-isp-business-kenya": "Starlink for ISPs and Resellers in Kenya",
  "fiber-vs-wireless-internet-kenya": "Fiber vs Wireless Internet in Kenya for Business",
  "website-built-for-search-and-ai-answers": "Rebuilding Our Website for Google & AI Answers",
  "fiber-fusion-splicer-price-kenya": "Fiber Fusion Splicer Price in Kenya (2026)",
  "how-to-use-fiber-fusion-splicer": "How to Use a Fiber Fusion Splicer for FTTH",
  "fusion-splicing-vs-mechanical-splicing": "Fusion vs Mechanical Splicing vs Fast Connectors",
  "gpon-olt-stick-guide": "GPON OLT Stick: HSGQ SFP+ OLT for Small ISPs",
  "hsgq-access-point-fttr-wifi-6": "HSGQ Access Point: F881 Wi-Fi 6 Ceiling AP (FTTR)",
};

/** Title for the <title> tag and social cards. Falls back to the on-page headline. */
export function seoTitle(slug: string, headline: string) {
  return SEO_TITLES[slug] ?? headline;
}

/** Trims to a search-snippet length at a word boundary, preferring a full first sentence. */
export function snippet(text: string, max = 158) {
  const first = text.split(/(?<=[.!?])\s+/)[0] ?? text;
  if (first.length <= max) return first;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:]$/, "")}…`;
}

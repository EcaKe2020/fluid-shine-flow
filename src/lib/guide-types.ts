/**
 * The guide content model: types, categories and URL rules.
 *
 * Kept free of Vite-only features and asset imports so the build scripts
 * (scripts/seo-files.ts, scripts/guide-checks.ts) can import it as well as the app.
 * Guide text lives one file per guide in src/content/guides/.
 */
import type { ShopCategoryKey } from "./shop";

export type GuideCategoryDef = {
  /** URL segment: /guides/{id}/ */
  id: string;
  /** Short label for chips, breadcrumbs and cards. */
  name: string;
  /** H1 of the category hub page. */
  heading: string;
  /** <title> of the hub, without the brand suffix. At most 45 characters. */
  seoTitle: string;
  /** One-paragraph introduction for the hub and llms.txt. */
  blurb: string;
  /** Meta description of the hub: 150 to 160 characters with a number in it. */
  description: string;
  /** Matching /solutions/{slug}/ page. */
  solution: string;
  /** Shop collections the hub links to, most relevant first. */
  shop: readonly ShopCategoryKey[];
};

export const GUIDE_CATEGORIES = [
  {
    id: "fibre",
    name: "Fibre & FTTH",
    heading: "Fibre optic and FTTH guides for Kenya",
    seoTitle: "Fibre Optic & FTTH Guides for Kenya",
    blurb:
      "Aerial and duct cable selection, span ratings, splicing, link testing and the GPON equipment that lights an FTTH network, written for Kenyan pole routes and rollouts.",
    description:
      "Fibre guides for Kenya: ADSS span ratings for 6- to 48-core cable, single-mode vs multimode, fusion splicing, OTDR testing and GPON OLT sizing, with prices.",
    solution: "fibre-optic",
    shop: ["fibreOptics", "adss", "hsgq"],
  },
  {
    id: "cabling",
    name: "Structured cabling & PoE",
    heading: "Structured cabling and PoE guides for Kenya",
    seoTitle: "Structured Cabling & PoE Guides, Kenya",
    blurb:
      "CAT6 and CAT6A channels, cabinet positions, labelling and PoE power budgets for offices, schools and camera networks, specified to pass a certification test the first time.",
    description:
      "CAT6 vs CAT6A, the 90 m channel rule, PoE power budgets and the cost per network point for Kenyan offices and schools, from the ECA Networks technical desk.",
    solution: "structured-cabling",
    shop: ["structuredCabling", "wireless"],
  },
  {
    id: "networking",
    name: "Networking & Wi-Fi",
    heading: "Routing, Wi-Fi and network power guides",
    seoTitle: "Router, Wi-Fi & Backup Power Guides, Kenya",
    blurb:
      "Router sizing, MikroTik configuration, access points and the backup power that keeps a network up through load shedding.",
    description:
      "Router sizing for 50+ users, MikroTik set-up, Wi-Fi 6 access points and the UPS or solar backup that keeps a Kenyan office network up through load shedding.",
    solution: "networking-wireless",
    shop: ["wireless", "power"],
  },
  {
    id: "security",
    name: "CCTV, security & PABX",
    heading: "CCTV, security and PABX guides for Kenya",
    seoTitle: "CCTV, NVR & PABX Guides for Kenya",
    blurb:
      "Camera and recorder selection, storage sizing for a retention period, and office telephony that shares the same cabling.",
    description:
      "CCTV guides for Kenya: IP vs analogue cameras, NVR hard-drive sizing for 30 days of recording, PoE camera power budgets and PABX systems for the office.",
    solution: "security",
    shop: ["security", "pabx"],
  },
  {
    id: "isp",
    name: "ISP & WISP business",
    heading: "Starting and running an ISP in Kenya",
    seoTitle: "ISP & WISP Business Guides for Kenya",
    blurb:
      "Communications Authority licensing, launch budgets and equipment lists for anyone starting a fibre or wireless internet business in Kenya.",
    description:
      "How to start an ISP in Kenya: Communications Authority NFP licence tiers, launch budgets in KSh, WISP equipment lists and the fibre gear to connect homes.",
    solution: "networking-wireless",
    shop: ["wireless", "fibreOptics"],
  },
  {
    id: "starlink",
    name: "Starlink & connectivity",
    heading: "Starlink and business connectivity guides",
    seoTitle: "Starlink & Business Internet Guides, Kenya",
    blurb:
      "Starlink pricing and set-up, and how satellite compares with fibre and terrestrial wireless for Kenyan businesses, lodges and ISPs.",
    description:
      "Starlink in Kenya: kit price and monthly plans, Starlink vs fibre for business, satellite backhaul for ISPs and lodges, and power to run it 24 hours a day.",
    solution: "networking-wireless",
    shop: ["wireless", "power"],
  },
] as const satisfies readonly GuideCategoryDef[];

export type GuideCategoryId = (typeof GUIDE_CATEGORIES)[number]["id"];
export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export type GuideSection = {
  heading: string;
  /** Marks the sections the Engineered Answers checklist requires. */
  kind?: "worked-example" | "checklist";
  /** A section renders its paragraphs, then its table, then its points. */
  paragraphs: string[];
  points?: string[];
  ordered?: boolean;
  table?: { caption?: string; headers: string[]; rows: string[][] };
  /**
   * Visible label for KSh figures that are market estimates rather than live store prices,
   * e.g. "Indicative market range, Dec 2026". Required by the checklist wherever a section
   * quotes KSh amounts that are not {{PRICE_TOKENS}}.
   */
  priceLabel?: string;
};

export type GuideMeta = {
  /** URL slug: lowercase words joined by hyphens, at most five words, no dates. */
  slug: string;
  category: GuideCategoryId;
  /** On-page headline (the H1). */
  title: string;
  /** <title> and social title when the headline is too long. At most 60 characters. */
  seoTitle?: string;
  /** Meta description: 150 to 160 characters with a number or KSh figure. Defaults to the answer. */
  description?: string;
  /** The direct answer that opens the guide: 40 to 60 words, written to be quoted verbatim. */
  answer: string;
  /** Reading time, e.g. "6 min read". */
  read: string;
  /** Dates in "21 September 2026" form. */
  published: string;
  updated: string;
  /** Shop collection where the hardware this guide specifies is stocked. */
  buyCategory: ShopCategoryKey;
  /** Slugs of related guides, most relevant first. At least two. */
  related: string[];
  /** Old paths that permanently redirect here, without the trailing slash. */
  redirectFrom?: string[];
  /** The search phrase the guide targets. Required for strict guides: the SEO title must contain it. */
  keyword?: string;
  /** "strict" once the guide is written to the Engineered Answers checklist: the build enforces it. */
  qa?: "strict";
};

export type GuideBody = {
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  /** Third-party sources for figures that aren't ECA's own prices. Rendered rel="nofollow". */
  citations?: { label: string; href: string }[];
  /** An outside company the guide is about, shown in a labelled disclosure box. */
  partner?: { name: string; url: string; relationship: string };
};

export type Guide = GuideMeta & GuideBody;

export function getCategory(id: string): GuideCategory | undefined {
  return GUIDE_CATEGORIES.find((c) => c.id === id);
}

/** Site path of a guide, without the trailing slash (pageUrl/links add it). */
export function guidePath(meta: Pick<GuideMeta, "category" | "slug">) {
  return `/guides/${meta.category}/${meta.slug}`;
}

export function categoryPath(id: GuideCategoryId) {
  return `/guides/${id}`;
}

/** Search-result title for a guide: the short SEO title when set, else the headline. */
export function guideTitle(meta: Pick<GuideMeta, "seoTitle" | "title">) {
  return meta.seoTitle ?? meta.title;
}

/** Anchor id for a section heading: the guide page's table of contents and the build checks use it. */
export function headingId(heading: string) {
  return heading
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

/** Words in a string, counted the way readers and the checklist count them. */
export function wordCount(text: string) {
  return text.split(/\s+/).filter(Boolean).length;
}

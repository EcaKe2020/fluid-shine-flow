import type { GuideCategoryId } from "./guide-types";

/**
 * Card and social images for guides, served from the web-sized copies that
 * `npm run images:optimize` writes into src/assets/optimized/ (the originals are camera
 * files up to 5760 px wide). Cards get AVIF with a WebP fallback at 480 and 960 px wide;
 * social previews get a 1200 x 630 JPEG.
 */
// ?no-inline: always emit files. Without it Vite turns every image under 4 KB into a base64
// string inside the JavaScript that every page loads (it was 23 KB gzipped).
const FILES = import.meta.glob<string>("../assets/optimized/*.{avif,webp,jpg}", {
  eager: true,
  import: "default",
  query: "?no-inline",
});

function file(name: string) {
  const found = FILES[`../assets/optimized/${name}`];
  if (!found) throw new Error(`Missing optimized image ${name}: run npm run images:optimize`);
  return found;
}

export type GuideImage = {
  alt: string;
  /** 960 px WebP: the <img> src, for browsers that take neither srcset nor AVIF. */
  src: string;
  srcSet: string;
  avifSrcSet: string;
  /** 1200 x 630 JPEG for og:image and twitter:image. */
  og: string;
};

function photo(base: string, alt: string): GuideImage {
  return {
    alt,
    src: file(`${base}-960.webp`),
    srcSet: `${file(`${base}-480.webp`)} 480w, ${file(`${base}-960.webp`)} 960w`,
    avifSrcSet: `${file(`${base}-480.avif`)} 480w, ${file(`${base}-960.avif`)} 960w`,
    og: file(`${base}-og.jpg`),
  };
}

const IMG = {
  office: photo("about3", "Wireless router on an office desk with colleagues working behind it"),
  routerHands: photo("about6", "Technician plugging a network cable into a wireless router"),
  padlock: photo("about2", "Padlock resting on a wireless router, representing network security"),
  aerial: photo("aerial", "Technicians installing an aerial fibre optic cable on a pole"),
  counter: photo(
    "counter",
    "ECA Networks trade counter with fibre reels and switches on the shelf",
  ),
  patchWhite: photo("hero1", "White ethernet patch cables with RJ45 connectors"),
  patchColour: photo("hero5", "Bundle of coloured CAT6 patch cables"),
  cablesRack: photo("hero3", "Cables and connectors plugged into rack-mounted equipment"),
  building: photo("hero4", "Modern apartment building served by fibre to the home"),
  fibreStrands: photo("hero6", "Glowing fibre optic strands carrying light"),
  cabinetLight: photo("light-cabinet", "Network cabinet"),
  routerLight: photo("light-router", "Network router"),
  switchLight: photo("light-switch", "Network switch"),
  splicerLight: photo("light-splicer", "Fiber fusion splicer and splicing tools"),
  spoolLight: photo("light-spool", "Reel of fibre optic cable for FTTH"),
  logistics: photo("logistics", "Network equipment being loaded for delivery"),
  cabinet: photo("product-cabinet", "Network cabinet with rack mounting"),
  router: photo("product-router", "Rack-mounted routing hardware"),
  splicer: photo("product-splicer", "Fibre splicing and cleaving toolkit"),
  spool: photo("product-spool", "Reel of fibre optic cable"),
  switch: photo("product-switch", "Rack-mounted network switch"),
  rack: photo("rack", "Patched cabinet with structured cabling and switches"),
  splicing: photo("splicing", "Technician splicing fibre optic cable"),
  warehouse: photo("warehouse", "Warehouse aisles stocked with cable reels and cabinets"),
} satisfies Record<string, GuideImage>;

const BY_SLUG: Record<string, GuideImage> = {
  "how-to-start-isp-kenya": IMG.office,
  "nfp-license-kenya": IMG.warehouse,
  "wisp-equipment-list-kenya": IMG.routerHands,
  "internet-business-cost-kenya": IMG.counter,
  "adss-span-rating": IMG.aerial,
  "single-mode-vs-multimode": IMG.fibreStrands,
  "fibre-installation-consumables": IMG.splicing,
  "fiber-optic-cable-buying-guide": IMG.spool,
  "how-ftth-works-kenya": IMG.building,
  "fusion-splicer-buying-guide": IMG.splicer,
  "gpon-vs-gepon-kenya": IMG.switch,
  "mikrotik-router-setup": IMG.router,
  "best-router-50-users-kenya": IMG.routerLight,
  "gpon-olt-sizing": IMG.switchLight,
  "cat6-vs-cat6a-kenya": IMG.patchColour,
  "poe-power-budget": IMG.patchWhite,
  "90-metre-cabinet-rule": IMG.rack,
  "nvr-storage-sizing": IMG.cabinetLight,
  "cctv-buying-guide-kenya": IMG.padlock,
  "router-power-backup-kenya": IMG.cabinet,
  "solar-vs-ups-networking": IMG.logistics,
  "pabx-buying-guide-kenya": IMG.cablesRack,
  "starlink-kenya-price": IMG.logistics,
  "starlink-vs-fiber-kenya": IMG.fibreStrands,
  "starlink-isp-backhaul": IMG.aerial,
  "fiber-vs-wireless-kenya": IMG.office,
  "isp-website-ai-search": IMG.counter,
  "fusion-splicer-price-kenya": IMG.splicerLight,
  "how-to-use-fusion-splicer": IMG.splicing,
  "fusion-vs-mechanical-splicing": IMG.spoolLight,
  "gpon-olt-stick": IMG.switchLight,
  "hsgq-wifi-6-access-point": IMG.routerHands,
};

const BY_CATEGORY: Record<GuideCategoryId, GuideImage> = {
  fibre: IMG.fibreStrands,
  cabling: IMG.rack,
  networking: IMG.router,
  security: IMG.padlock,
  isp: IMG.office,
  starlink: IMG.aerial,
};

/** Photo for a guide's card and social preview: per guide first, its category as fallback. */
export function guideImage(slug: string, category: GuideCategoryId): GuideImage {
  return BY_SLUG[slug] ?? BY_CATEGORY[category];
}

/** Category cover photo. */
export function categoryImage(category: GuideCategoryId): GuideImage {
  return BY_CATEGORY[category];
}

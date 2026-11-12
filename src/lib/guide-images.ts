import type { Pillar } from "./articles";
import about2 from "@/assets/about2.webp";
import about3 from "@/assets/about3.webp";
import about6 from "@/assets/about6.webp";
import aerial from "@/assets/aerial.jpg";
import counter from "@/assets/counter.jpg";
import hero1 from "@/assets/hero1.webp";
import hero3 from "@/assets/hero3.webp";
import hero4 from "@/assets/hero4.webp";
import hero5 from "@/assets/hero5.webp";
import hero6 from "@/assets/hero6.webp";
import lightCabinet from "@/assets/light-cabinet.jpg";
import lightRouter from "@/assets/light-router.jpg";
import lightSplicer from "@/assets/light-splicer.jpg";
import lightSpool from "@/assets/light-spool.jpg";
import lightSwitch from "@/assets/light-switch.jpg";
import logistics from "@/assets/logistics.jpg";
import productCabinet from "@/assets/product-cabinet.jpg";
import productRouter from "@/assets/product-router.jpg";
import productSplicer from "@/assets/product-splicer.jpg";
import productSpool from "@/assets/product-spool.jpg";
import productSwitch from "@/assets/product-switch.jpg";
import rack from "@/assets/rack.jpg";
import splicing from "@/assets/splicing.jpg";
import warehouse from "@/assets/warehouse.jpg";

export type GuideImage = { src: string; alt: string };

const IMG = {
  office: { src: about3, alt: "Wireless router on an office desk with colleagues working behind it" },
  routerHands: { src: about6, alt: "Technician plugging a network cable into a wireless router" },
  padlock: { src: about2, alt: "Padlock resting on a wireless router, representing network security" },
  aerial: { src: aerial, alt: "Technicians installing an aerial fibre optic cable on a pole" },
  counter: { src: counter, alt: "ECA Networks trade counter with fibre reels and switches on the shelf" },
  patchWhite: { src: hero1, alt: "White ethernet patch cables with RJ45 connectors" },
  patchColour: { src: hero5, alt: "Bundle of coloured CAT6 patch cables" },
  cablesRack: { src: hero3, alt: "Cables and connectors plugged into rack-mounted equipment" },
  building: { src: hero4, alt: "Modern apartment building served by fibre to the home" },
  fibreStrands: { src: hero6, alt: "Glowing fibre optic strands carrying light" },
  cabinetLight: { src: lightCabinet, alt: "Network cabinet" },
  routerLight: { src: lightRouter, alt: "Network router" },
  switchLight: { src: lightSwitch, alt: "Network switch" },
  splicerLight: { src: lightSplicer, alt: "Fiber fusion splicer and splicing tools" },
  spoolLight: { src: lightSpool, alt: "Reel of fibre optic cable for FTTH" },
  logistics: { src: logistics, alt: "Network equipment being loaded for delivery" },
  cabinet: { src: productCabinet, alt: "Network cabinet with rack mounting" },
  router: { src: productRouter, alt: "Rack-mounted routing hardware" },
  splicer: { src: productSplicer, alt: "Fibre splicing and cleaving toolkit" },
  spool: { src: productSpool, alt: "Reel of fibre optic cable" },
  switch: { src: productSwitch, alt: "Rack-mounted network switch" },
  rack: { src: rack, alt: "Patched cabinet with structured cabling and switches" },
  splicing: { src: splicing, alt: "Technician splicing fibre optic cable" },
  warehouse: { src: warehouse, alt: "Warehouse aisles stocked with cable reels and cabinets" },
} satisfies Record<string, GuideImage>;

const BY_SLUG: Record<string, GuideImage> = {
  "how-to-start-an-isp-in-kenya": IMG.office,
  "nfp-license-kenya-tiers-explained": IMG.warehouse,
  "wisp-equipment-list-kenya": IMG.routerHands,
  "cost-to-start-internet-business-kenya": IMG.counter,
  "choosing-adss-span-rating": IMG.aerial,
  "single-mode-or-multimode": IMG.fibreStrands,
  "consumables-that-stall-installations": IMG.splicing,
  "fiber-optic-cable-buying-guide": IMG.spool,
  "how-ftth-works-kenya": IMG.building,
  "fusion-splicer-buying-guide": IMG.splicer,
  "gpon-vs-gepon-kenya": IMG.switch,
  "mikrotik-router-setup-guide": IMG.router,
  "best-router-for-50-users-kenya": IMG.routerLight,
  "gpon-olt-buying-guide": IMG.switchLight,
  "cat6-vs-cat6a-kenya": IMG.patchColour,
  "sizing-poe-budget": IMG.patchWhite,
  "90-metre-cabinet-rule": IMG.rack,
  "calculate-recorder-storage": IMG.cabinetLight,
  "cctv-buying-guide-kenya": IMG.padlock,
  "power-backup-for-routers-kenya": IMG.cabinet,
  "solar-vs-ups-networking-kenya": IMG.logistics,
  "pabx-buying-guide-kenya": IMG.cablesRack,
  "starlink-kenya-price-2026": IMG.logistics,
  "starlink-vs-fiber-kenya": IMG.fibreStrands,
  "starlink-for-isp-business-kenya": IMG.aerial,
  "fiber-vs-wireless-internet-kenya": IMG.office,
  "website-built-for-search-and-ai-answers": IMG.counter,
  "fiber-fusion-splicer-price-kenya": IMG.splicerLight,
  "how-to-use-fiber-fusion-splicer": IMG.splicing,
  "fusion-splicing-vs-mechanical-splicing": IMG.spoolLight,
  "gpon-olt-stick-guide": IMG.switchLight,
  "hsgq-access-point-fttr-wifi-6": IMG.routerHands,
};

const BY_PILLAR: Record<Pillar, GuideImage> = {
  "FTTH & Fibre Optics": IMG.fibreStrands,
  "Networking Gear & MikroTik": IMG.router,
  "ISP & WISP Business": IMG.office,
  "Security, Power & Structured Cabling": IMG.rack,
  "Starlink & Satellite Connectivity": IMG.aerial,
};

/** Photo for a guide card and social preview. Per-guide first, pillar as the fallback. */
export function guideImage(slug: string, pillar: Pillar): GuideImage {
  return BY_SLUG[slug] ?? BY_PILLAR[pillar];
}

/**
 * Every guide, metadata and body together, for the build scripts: sitemap, feeds, llms-full.txt,
 * redirects and the publishing checks (scripts/seo-files.ts, scripts/guide-checks.ts).
 *
 * The app never imports this file. Pages read guide metadata through src/lib/guides.ts and
 * load a guide's body only when that guide is opened, so no page ships every guide's text.
 *
 * Adding a guide: create src/content/guides/<slug>.ts, then list it here. The build stops with
 * a reminder if a guide file is missing from this list.
 */
import type { Guide } from "../lib/guide-types";
import * as _90MetreCabinetRule from "./guides/90-metre-cabinet-rule.ts";
import * as adssSpanRating from "./guides/adss-span-rating.ts";
import * as bestRouter50UsersKenya from "./guides/best-router-50-users-kenya.ts";
import * as cat6VsCat6aKenya from "./guides/cat6-vs-cat6a-kenya.ts";
import * as cctvBuyingGuideKenya from "./guides/cctv-buying-guide-kenya.ts";
import * as fiberOpticCableBuyingGuide from "./guides/fiber-optic-cable-buying-guide.ts";
import * as fiberVsWirelessKenya from "./guides/fiber-vs-wireless-kenya.ts";
import * as fibreInstallationConsumables from "./guides/fibre-installation-consumables.ts";
import * as fusionSplicerBuyingGuide from "./guides/fusion-splicer-buying-guide.ts";
import * as fusionSplicerPriceKenya from "./guides/fusion-splicer-price-kenya.ts";
import * as fusionVsMechanicalSplicing from "./guides/fusion-vs-mechanical-splicing.ts";
import * as gponOltSizing from "./guides/gpon-olt-sizing.ts";
import * as gponOltStick from "./guides/gpon-olt-stick.ts";
import * as gponVsGeponKenya from "./guides/gpon-vs-gepon-kenya.ts";
import * as howFtthWorksKenya from "./guides/how-ftth-works-kenya.ts";
import * as howToStartIspKenya from "./guides/how-to-start-isp-kenya.ts";
import * as howToUseFusionSplicer from "./guides/how-to-use-fusion-splicer.ts";
import * as hsgqWifi6AccessPoint from "./guides/hsgq-wifi-6-access-point.ts";
import * as internetBusinessCostKenya from "./guides/internet-business-cost-kenya.ts";
import * as ispWebsiteAiSearch from "./guides/isp-website-ai-search.ts";
import * as mikrotikRouterSetup from "./guides/mikrotik-router-setup.ts";
import * as nfpLicenseKenya from "./guides/nfp-license-kenya.ts";
import * as nvrStorageSizing from "./guides/nvr-storage-sizing.ts";
import * as pabxBuyingGuideKenya from "./guides/pabx-buying-guide-kenya.ts";
import * as poePowerBudget from "./guides/poe-power-budget.ts";
import * as routerPowerBackupKenya from "./guides/router-power-backup-kenya.ts";
import * as singleModeVsMultimode from "./guides/single-mode-vs-multimode.ts";
import * as solarVsUpsNetworking from "./guides/solar-vs-ups-networking.ts";
import * as starlinkIspBackhaul from "./guides/starlink-isp-backhaul.ts";
import * as starlinkKenyaPrice from "./guides/starlink-kenya-price.ts";
import * as starlinkVsFiberKenya from "./guides/starlink-vs-fiber-kenya.ts";
import * as wispEquipmentListKenya from "./guides/wisp-equipment-list-kenya.ts";

const MODULES = [
  _90MetreCabinetRule,
  adssSpanRating,
  bestRouter50UsersKenya,
  cat6VsCat6aKenya,
  cctvBuyingGuideKenya,
  fiberOpticCableBuyingGuide,
  fiberVsWirelessKenya,
  fibreInstallationConsumables,
  fusionSplicerBuyingGuide,
  fusionSplicerPriceKenya,
  fusionVsMechanicalSplicing,
  gponOltSizing,
  gponOltStick,
  gponVsGeponKenya,
  howFtthWorksKenya,
  howToStartIspKenya,
  howToUseFusionSplicer,
  hsgqWifi6AccessPoint,
  internetBusinessCostKenya,
  ispWebsiteAiSearch,
  mikrotikRouterSetup,
  nfpLicenseKenya,
  nvrStorageSizing,
  pabxBuyingGuideKenya,
  poePowerBudget,
  routerPowerBackupKenya,
  singleModeVsMultimode,
  solarVsUpsNetworking,
  starlinkIspBackhaul,
  starlinkKenyaPrice,
  starlinkVsFiberKenya,
  wispEquipmentListKenya,
];

export const ALL_GUIDES: Guide[] = MODULES.map((m) => ({ ...m.meta, ...m.body }));

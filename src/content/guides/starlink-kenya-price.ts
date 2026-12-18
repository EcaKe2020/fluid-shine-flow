import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "starlink-kenya-price",
  category: "starlink",
  title: "Starlink Kenya Price 2026: Kit Cost, Monthly Plans and Is It Worth It for Businesses?",
  seoTitle: "Starlink Kenya Price 2026: Kit, Plans & Value",
  answer:
    "Starlink in Kenya requires an upfront hardware kit plus a monthly subscription, with pricing tiers by use case. Residential, Roam and Business plans differ mainly in priority bandwidth, data allowances and permitted commercial use, not just price.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "wireless",
  related: ["starlink-vs-fiber-kenya", "starlink-isp-backhaul", "fiber-vs-wireless-kenya"],
  redirectFrom: ["/guides/starlink-kenya-price-2026"],
} satisfies GuideMeta;

export const body = {
  intro:
    "The plan you pick matters more than the headline speed number. Here is what actually changes between tiers, plus a 2026 regulatory shift worth knowing about before committing long-term.",
  sections: [
    {
      heading: "Plan tiers: what actually changes between them",
      paragraphs: [
        "For current kit and plan pricing, check Starlink's official Kenya pricing directly. Pricing and availability shift, and Starlink sets these numbers, not us.",
      ],
      points: [
        "Residential: the standard home/office plan, priced for individual premises use, generally not intended for commercial resale or network-sharing",
        "Roam: built for mobility (vehicles, temporary sites), typically at a data or priority cost trade-off versus a fixed Residential connection",
        "Business/Priority: higher cost, but designed for the commercial, higher-uptime use case that a WISP or business genuinely needs",
      ],
    },
    {
      heading: '2026\'s regulatory shift: why this matters for "is it worth it"',
      paragraphs: [
        "Kenya restructured its satellite licensing in 2026. Operators transmitting telecommunications signals into Kenya via satellite infrastructure now need an International Gateway Systems and Services (IGSS) licence, costing KES 15 million for a 15-year term or KES 45 million for a 25-year term, plus an annual fee of 0.4% of turnover with a KES 4 million minimum. A separate Landing Rights Authorisation (LRA) covers any company transmitting signals into Kenya via satellite or submarine cable, at $25,000 for a 15-year licence plus a $500 application fee, and depending on the services offered, an operator may need both.",
        "This applies at the operator level, SpaceX and other satellite providers, not directly to individual subscribers. But it replaces a flat licensing regime that cost roughly KES 1.6 million, a sharp increase that is a real cost pressure worth watching if you are weighing Starlink for a long-term business commitment in Kenya.",
      ],
    },
    {
      heading: "Realistic speeds in Kenya: Nairobi vs rural sites",
      paragraphs: [
        "Speed and latency depend on satellite coverage density and local network congestion, both of which vary by area and time of day. Check current published performance figures for your specific location rather than assuming a single national number.",
      ],
    },
    {
      heading: "Is it worth it compared to fibre or wireless?",
      paragraphs: [
        "Starlink's advantage is reach, it works where fibre and terrestrial wireless cannot. Where fibre is already available, it typically wins on cost-per-month and consistency.",
      ],
    },
  ],
  faqs: [
    {
      q: "Does Starlink work reliably during Kenya's rainy season?",
      a: "Heavy rain can cause brief signal degradation (rain fade) on any satellite connection. Check current published reliability data for realistic expectations in your area.",
    },
    {
      q: "Can Starlink replace fibre for a small office?",
      a: "It can, particularly where fibre is not available, but confirm current Business plan terms and pricing directly with Starlink for a commercial use case.",
    },
    {
      q: "Is there a contract, or can I cancel anytime?",
      a: "Terms vary by plan. Check Starlink's current official terms before committing.",
    },
    {
      q: "Does Starlink need a clear view of the sky to work?",
      a: "Yes. Obstructions such as trees and buildings directly affect performance, a genuine installation consideration, not a minor detail.",
    },
  ],
  citations: [
    {
      label: "Tech-ish Kenya: satellite licensing fees explained",
      href: "https://tech-ish.com/2026/04/13/kenya-satellite-licensing-fees-igss-2026/",
    },
    {
      label: "Communications Authority of Kenya",
      href: "https://www.ca.go.ke",
    },
  ],
} satisfies GuideBody;

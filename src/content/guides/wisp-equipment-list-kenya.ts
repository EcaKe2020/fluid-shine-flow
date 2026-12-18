import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "wisp-equipment-list-kenya",
  category: "isp",
  title: "WISP Equipment List: What You Need to Launch a Wireless ISP in Kenya",
  seoTitle: "WISP Equipment List for Kenya: Launch Checklist",
  answer:
    "A minimum WISP setup in Kenya needs a tower or elevated mounting point, a backhaul link to your upstream provider, a sector antenna for client distribution, a core router, and backup power. Everything else is scale, not a starting requirement.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "wireless",
  related: ["how-to-start-isp-kenya", "best-router-50-users-kenya", "router-power-backup-kenya"],
  redirectFrom: ["/guides/wisp-equipment-list-kenya"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Most first launches carry too much gear for their customer count, or the wrong gear for their site. Here is the minimum viable stack, and what to add as you grow.",
  sections: [
    {
      heading: "The minimum viable WISP stack",
      paragraphs: [],
      points: [
        "Mounting point: tower, mast, or rooftop with line of sight to your target coverage area",
        "Backhaul: fibre, microwave link, or Starlink connecting you to your upstream bandwidth",
        "Sector antenna(s): distributes signal to client-side radios across your coverage zone",
        "Core router: handles routing, bandwidth management and customer authentication",
        "Client-side CPEs: one radio per customer, sized to distance and line of sight",
        "Backup power: grid power in Kenya is not guaranteed uptime, this is not an optional add-on",
      ],
    },
    {
      heading: "Tower and mounting: buy, lease or rooftop?",
      paragraphs: [
        "A rooftop lease on a tall building is usually the fastest and cheapest way to get elevation in urban areas. A dedicated tower makes sense once you are covering a wider or more rural area and rooftop options run out. Do not over-invest in tower infrastructure before you have proven demand at that site.",
      ],
    },
    {
      heading: "Backhaul options compared",
      paragraphs: [],
      table: {
        headers: ["Option", "Best for"],
        rows: [
          ["Fibre", "Highest capacity, most stable, where it is already reachable"],
          [
            "Microwave / wireless link",
            "Fast to deploy, good for line-of-sight sites fibre hasn't reached",
          ],
          ["Starlink", "Sites with no fibre or line-of-sight microwave option"],
        ],
      },
    },
    {
      heading: "Client-side CPEs: what to stock for your first 50 customers",
      paragraphs: [
        "Stock for your first 20 to 50 signups, not your five-year target. Match CPE radio range and gain to your typical customer distance from the tower rather than buying one model for every distance band. Mismatched CPEs are the single most common cause of inconsistent client-side speeds in new WISP rollouts.",
      ],
    },
    {
      heading: "Power backup: why this is not optional in Kenya",
      paragraphs: [
        "A tower site that goes dark during a power cut takes every connected customer down with it. Budget backup power into every active site from day one, not as a later upgrade.",
      ],
    },
    {
      heading: "Budget allocation by phase",
      paragraphs: [
        "Rather than fixed figures, since equipment costs shift with currency and supplier, think in proportions.",
      ],
      table: {
        headers: ["Phase", "Where the budget concentrates"],
        rows: [
          [
            "Pilot (first site, under 50 customers)",
            "Mounting/rooftop lease, one backhaul link, one sector antenna, CPEs for early signups, one backup power unit",
          ],
          [
            "Growth (50 to 200 customers)",
            "Additional CPEs, a second sector or site, possible tower upgrade, redundant backhaul",
          ],
          [
            "Scale (200+ customers)",
            "Core network hardware upgrades (OLT if moving to fibre), NOC tooling, dedicated backup power per site",
          ],
        ],
      },
    },
    {
      heading: "Getting current pricing",
      paragraphs: [
        "For current equipment pricing at each phase, request a bulk quote. Pricing is matched to your specific site count and rollout plan rather than published as a flat list.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can I start a WISP without owning a tower?",
      a: "Yes. A rooftop lease is the standard way to start, especially in urban areas with existing tall buildings.",
    },
    {
      q: "What's the cheapest reliable backhaul option for a new WISP?",
      a: "It depends on what is already reachable at your site: fibre if it is nearby, microwave if you have line of sight to an upstream point, Starlink if neither is available.",
    },
    {
      q: "How much backup power capacity do I need per site?",
      a: "Enough to cover your core router, backhaul radio and any active switches through your typical outage length.",
    },
    {
      q: "Do I need different equipment for rural vs urban coverage?",
      a: "Yes. Urban sites usually favour shorter-range, higher-density CPEs; rural sites need longer-range radios and more careful line-of-sight planning.",
    },
  ],
} satisfies GuideBody;

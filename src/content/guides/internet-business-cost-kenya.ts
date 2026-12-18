import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "internet-business-cost-kenya",
  category: "isp",
  title: "How Much Does It Cost to Start an Internet Business in Kenya? (2026 Budget Framework)",
  seoTitle: "Cost to Start an Internet Business in Kenya 2026",
  answer:
    "Starting a small ISP or WISP in Kenya needs budget across four categories: CAK licensing, core network equipment, backhaul and bandwidth commitments, and three to six months of working capital. Founders consistently underestimate the last one, not the first three.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "wireless",
  related: ["how-to-start-isp-kenya", "wisp-equipment-list-kenya", "nfp-license-kenya"],
  redirectFrom: ["/guides/cost-to-start-internet-business-kenya"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Licensing is the one category with a real public number. Everything else scales with your rollout, which is exactly why a flat startup figure is more misleading than useful.",
  sections: [
    {
      heading: "The four cost categories",
      paragraphs: [
        "Licensing is the one category with real public numbers. A Tier 3 NFP licence, the right starting point for most new WISPs, carries a KES 5,000 application fee and a KES 200,000 initial licence fee, plus an annual fee of 0.4% of turnover or KES 160,000, whichever is higher. See our NFP licence tiers guide for the full breakdown, and confirm current figures on CAK's licensing page before budgeting.",
        "Equipment scales with rollout size, not fixed. Tower and mounting, backhaul, router, CPEs and backup power, see our WISP equipment list, cost vary by supplier, brand tier and site count, so request a bulk quote scoped to your actual rollout plan rather than budgeting off a generic number.",
        "Backhaul and bandwidth commitments are often contractual, not one-time. Most upstream providers require a minimum monthly commitment regardless of how many customers you have signed. Confirm this figure directly with your chosen upstream provider before finalising your launch budget.",
        "Working capital is the category that actually sinks new ISPs. Licensing and equipment are costs you can plan for precisely. What catches founders out is the three to six months between the network going live and revenue covering costs, during which staff, site rent and support run whether or not you have hit your customer target. Budget for this explicitly and separately from your equipment spend.",
      ],
    },
    {
      heading: "A simple way to think about allocation",
      paragraphs: [],
      table: {
        headers: ["Category", "Nature of the cost", "Where to get a real number"],
        rows: [
          ["Licensing", "Fixed, public", "CAK licensing page"],
          ["Equipment", "Variable, quote-based", "Request a bulk quote"],
          ["Backhaul commitment", "Recurring, contractual", "Your upstream provider"],
          [
            "Working capital",
            "Ongoing, easy to underestimate",
            "Your own six-month cash flow plan",
          ],
        ],
      },
    },
  ],
  faqs: [
    {
      q: "What's the minimum realistic budget to launch a small WISP in Kenya?",
      a: "It depends on rollout size and site count more than anything else. Licensing costs are fixed and public, but equipment and working capital scale with how many customers you are launching for. Request a quote scoped to your rollout for an accurate equipment number.",
    },
    {
      q: "Can I start with leased equipment to lower upfront cost?",
      a: "Some founders do lease or phase equipment purchases. Ask your supplier whether phased ordering across pilot and growth stages is an option.",
    },
    {
      q: "How long until a small ISP typically breaks even?",
      a: "This varies by market and pricing strategy. The three to six month working capital buffer above is a starting assumption to budget against, not a guarantee.",
    },
    {
      q: "Do I need a physical office to get licensed?",
      a: "CAK's application requires premises details as part of the licensing documentation. Confirm current requirements on their application form.",
    },
  ],
  citations: [
    {
      label: "Communications Authority of Kenya",
      href: "https://www.ca.go.ke",
    },
  ],
} satisfies GuideBody;

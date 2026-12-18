import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "nfp-license-kenya",
  category: "isp",
  title:
    "Network Facilities Provider (NFP) Licence in Kenya: Tier 1, 2 and 3 Fees Explained (2026)",
  seoTitle: "NFP Licence Kenya: Tier 1, 2 & 3 Fees Explained",
  answer:
    "Kenya's Network Facilities Provider (NFP) licence is split into three tiers by geographic coverage, and the fees rise sharply at each level. A Tier 3 (single-county) licence costs a fraction of Tier 1 (national), which is exactly why most new WISPs should not apply for national coverage on day one.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "fibreOptics",
  related: ["how-to-start-isp-kenya", "internet-business-cost-kenya", "wisp-equipment-list-kenya"],
  redirectFrom: ["/guides/nfp-license-kenya-tiers-explained"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Coverage tier decides both what you are allowed to build and what CAK charges you for the privilege. Here is the fee structure by tier and what should actually drive the decision.",
  sections: [
    {
      heading: "Fee structure by tier",
      paragraphs: [
        "Fees are reviewed periodically by CAK. Confirm current figures on the Communications Authority of Kenya's licensing page or application form TL-3.7 before budgeting.",
      ],
      table: {
        headers: [
          "Tier",
          "Coverage",
          "Application fee",
          "Initial licence fee",
          "Annual operating fee",
        ],
        rows: [
          [
            "Tier 3",
            "Single county",
            "KES 5,000",
            "KES 200,000",
            "0.4% of turnover or KES 160,000, whichever is higher",
          ],
          [
            "Tier 2",
            "Regional, multi-county",
            "KES 5,000",
            "KES 15,000,000",
            "0.4% of turnover or KES 800,000, whichever is higher",
          ],
          [
            "Tier 1",
            "National",
            "KES 5,000",
            "KES 15,000,000",
            "0.4% of turnover or KES 4,000,000, whichever is higher",
          ],
        ],
      },
    },
    {
      heading: "Why the jump from Tier 3 to Tier 2 is so steep",
      paragraphs: [
        "The initial licence fee jumps 75 times between Tier 3 and Tier 2. There is no middle ground. This is the single biggest reason a new WISP should start at Tier 3, prove the model in one county, and only move up once revenue justifies it, rather than licensing for regional coverage speculatively.",
      ],
    },
    {
      heading: "What CAK asks for, across all tiers",
      paragraphs: [],
      points: [
        "A cover letter on company letterhead",
        "The completed CAK application form",
        "A sworn affidavit",
        "Certificate of Incorporation and CR12",
        "Director and shareholder ID documents",
        "Tax compliance evidence",
        "A business and rollout plan",
        "Premises details",
      ],
    },
    {
      heading: "How long approval takes",
      paragraphs: [
        "Applications are processed first-come-first-served and typically take up to roughly 135 days once your documentation is complete. Plan your launch date around that, not around an optimistic best case.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need both an NFP and an ASP licence?",
      a: "Most WISPs need both. NFP covers the infrastructure you build, ASP covers selling access to customers.",
    },
    {
      q: "Can I upgrade from Tier 3 to Tier 2 later?",
      a: "Yes. This is the normal path once you have proven demand beyond one county.",
    },
    {
      q: "What happens if I operate above my licensed tier?",
      a: "You are operating outside your licence terms, which risks enforcement action. Apply for the tier that matches where you actually operate.",
    },
    {
      q: "Where do I submit an NFP application?",
      a: "Directly through CAK's licensing portal. See the official licensing procedures page for the current process.",
    },
  ],
  citations: [
    {
      label: "Communications Authority of Kenya",
      href: "https://www.ca.go.ke",
    },
  ],
} satisfies GuideBody;

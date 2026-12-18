import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "gpon-olt-sizing",
  category: "fibre",
  title: "GPON OLT Buying Guide: Sizing Ports to Subscriber Capacity",
  seoTitle: "GPON OLT Buying Guide: Sizing Ports",
  answer:
    "An 8-port GPON OLT can typically serve several hundred to over a thousand subscribers depending on your splitter ratio, making it the standard entry point for a WISP scaling past a handful of pilot customers.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "hsgq",
  related: ["gpon-olt-stick", "gpon-vs-gepon-kenya", "how-ftth-works-kenya"],
  redirectFrom: ["/guides/gpon-olt-buying-guide"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Port count alone does not tell you how many customers an OLT can serve. The splitter ratio you choose is what actually sets that number.",
  sections: [
    {
      heading: 'What "port count" actually means for subscriber capacity',
      paragraphs: [
        "Each OLT port feeds a splitter, which divides that one fibre connection across multiple subscribers. An OLT's real subscriber capacity is port count multiplied by your chosen splitter ratio, not the port count alone.",
      ],
    },
    {
      heading: "Splitter ratios explained",
      paragraphs: [],
      table: {
        headers: ["Ratio", "Subscribers per port", "Trade-off"],
        rows: [
          ["1:8", "8", "Lower subscriber count per port, higher per-subscriber bandwidth headroom"],
          ["1:16", "16", "Balanced choice for many small-to-mid deployments"],
          ["1:32", "32", "Higher subscriber density, more bandwidth sharing per port"],
          [
            "1:64",
            "64",
            "Maximum density, most bandwidth sharing, needs careful capacity planning",
          ],
        ],
      },
    },
    {
      heading: "Standalone vs chassis-based OLTs",
      paragraphs: [
        "A standalone OLT is a fixed-port, lower-complexity unit, a sensible starting point for a first deployment. A chassis-based OLT accepts modular line cards, letting you add capacity as you grow rather than replacing the whole unit, worth the extra planning for an operator confident about scaling past their first site.",
      ],
    },
    {
      heading: "Software and management considerations",
      paragraphs: [
        "Some OLT platforms carry ongoing management or licensing considerations beyond the hardware purchase. Confirm this directly with your supplier before committing, since it affects total cost of ownership over the OLT's life, not just day one.",
      ],
    },
    {
      heading: "Questions to ask a supplier before you buy",
      paragraphs: [],
      points: [
        "What's the real subscriber capacity at the splitter ratio I'm planning to use?",
        "Is this standalone or chassis-based, and does that match my growth plan?",
        "Are there ongoing licensing or management costs beyond the hardware?",
        "What ONU/ONT models is this OLT confirmed compatible with?",
      ],
    },
    {
      heading: "Getting current pricing",
      paragraphs: [
        "For current OLT models and sizing help matched to your subscriber plan, request a quote or WhatsApp the technical desk. Our team can help size the right port count and splitter ratio to your actual rollout, not just sell you the biggest box.",
      ],
    },
  ],
  faqs: [
    {
      q: "How many customers can one OLT port serve?",
      a: "It depends entirely on your splitter ratio, anywhere from 8 to 64+ subscribers per port depending on the ratio chosen.",
    },
    {
      q: "Is a standalone or chassis-based OLT better for a small WISP?",
      a: "Standalone is the simpler, more common starting point; chassis-based suits an operator planning clear near-term growth.",
    },
    {
      q: "Does the OLT need ongoing licensing fees?",
      a: "This varies by platform. Confirm directly with your supplier before purchase, as it affects total cost over time.",
    },
    {
      q: "Can I start with fewer ports and expand later?",
      a: "Yes, particularly with a chassis-based unit designed for modular expansion. Plan this in from the start if growth is likely.",
    },
  ],
} satisfies GuideBody;

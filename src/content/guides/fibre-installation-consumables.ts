import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "fibre-installation-consumables",
  category: "fibre",
  title: "Consumables that stall installations",
  answer:
    "Order sleeves, cleaning materials, labels, ties, patch cords and spare connectors with the main hardware. Each item is cheap, and each can stop a crew.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "fibreOptics",
  related: ["how-to-use-fusion-splicer", "fusion-vs-mechanical-splicing", "adss-span-rating"],
  redirectFrom: [
    "/guides/consumables-that-stall-installations",
    "/insights/consumables-that-stall-installations",
  ],
} satisfies GuideMeta;

export const body = {
  intro:
    "A bill of materials can include every major device and still leave installers waiting at the site gate.",
  sections: [
    {
      heading: "Build a close-out box",
      paragraphs: [
        "Pack the small items by work area rather than sending one mixed carton. Keep a controlled spare quantity for damaged connectors and late changes.",
      ],
      points: [
        "Splice protection sleeves",
        "Lint-free wipes and cleaning fluid",
        "Labels and cable ties",
        "Patch cords in measured lengths",
        "Spare adapters and fast connectors",
      ],
    },
    {
      heading: "Count before dispatch",
      paragraphs: [
        "Have the installer confirm the consumable list before the vehicle leaves. One idle crew day costs more than the full box.",
      ],
    },
  ],
  faqs: [
    {
      q: "How many spare connectors should a crew carry?",
      a: "A common rule is five percent of the planned terminations, rounded up, which covers ordinary breakage without turning into dead stock on a small job.",
    },
    {
      q: "Do consumables need to be quoted separately from hardware?",
      a: "They can sit on the same quotation. What matters is that they are itemised and checked off before dispatch, not folded into a vague allowance.",
    },
  ],
} satisfies GuideBody;

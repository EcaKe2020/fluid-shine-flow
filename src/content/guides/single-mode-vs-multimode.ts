import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "single-mode-vs-multimode",
  category: "fibre",
  title: "Single mode or multimode for a campus backbone",
  answer:
    "Use single mode for links leaving a building or likely to be upgraded. Keep multimode for short, fixed internal links where compatible optics already exist.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "fibreOptics",
  related: ["fiber-optic-cable-buying-guide", "how-ftth-works-kenya", "cat6-vs-cat6a-kenya"],
  redirectFrom: ["/guides/single-mode-or-multimode", "/insights/single-mode-or-multimode"],
} satisfies GuideMeta;

export const body = {
  intro:
    "The cable is rarely the expensive part of a campus backbone. Civil work, access and downtime usually cost more than the fibre itself.",
  sections: [
    {
      heading: "Choose for the next upgrade",
      paragraphs: [
        "Single mode supports long distances and future speed changes without replacing the buried cable. Current optics have narrowed the old price gap.",
      ],
      points: [
        "Use OS2 single mode between buildings",
        "Match connector polish at both ends",
        "Document fibre count and spare cores",
        "Protect outdoor joints in the correct closure",
      ],
    },
    {
      heading: "When multimode still fits",
      paragraphs: [
        "Multimode remains practical inside one building when distances are short and the installed switches already use matching transceivers.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can single mode and multimode be mixed on one backbone?",
      a: "Not on the same fibre run. Different buildings can use different types, but a single mode transceiver cannot talk to a multimode one across the same strand.",
    },
    {
      q: "Is single mode always more expensive?",
      a: "The cable itself is close in price now. The bigger cost difference is on the optics, and even that gap has narrowed as single mode SFPs have become commodity items.",
    },
  ],
} satisfies GuideBody;

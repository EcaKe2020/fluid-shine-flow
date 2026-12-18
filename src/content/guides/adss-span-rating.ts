import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "adss-span-rating",
  category: "fibre",
  title: "Choosing an ADSS span rating without guessing",
  answer:
    "Measure the longest pole to pole distance on the route, then specify the next rating above it. A 100 metre span cable on a 120 metre gap is the wrong cable for that section.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "adss",
  related: [
    "fiber-optic-cable-buying-guide",
    "how-ftth-works-kenya",
    "fibre-installation-consumables",
  ],
  redirectFrom: ["/guides/choosing-adss-span-rating", "/insights/choosing-adss-span-rating"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Span rating is a mechanical limit, not a rough description. One long gap can decide the cable and fittings for an entire route.",
  sections: [
    {
      heading: "Walk the route first",
      paragraphs: [
        "Record every pole position and measure the longest gap. Do not calculate from an average. Corners, road crossings and missing poles are usually where the route changes.",
      ],
      points: [
        "Measure the longest clear span",
        "Note road and river crossings",
        "Record sharp direction changes",
        "Allow for vegetation and future growth",
      ],
    },
    {
      heading: "Match the hardware",
      paragraphs: [
        "The clamp, preform and bracket must suit the cable diameter and load. Mixing a higher rated cable with light fittings only moves the weak point to the pole hardware.",
        "For uncertain routes, send the pole schedule or clear photographs to the technical desk before ordering.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is ADSS or duct cable cheaper to install?",
      a: "ADSS is usually cheaper for aerial routes since it avoids trenching, but duct cable protects the fibre from weather and vandalism where a route can be buried affordably.",
    },
    {
      q: "Does span rating change with cable diameter?",
      a: "Yes. A thicker or heavier cable needs a higher span rating to carry its own weight over the same gap, so span rating and diameter are chosen together, not separately.",
    },
  ],
} satisfies GuideBody;

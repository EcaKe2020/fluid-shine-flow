import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "90-metre-cabinet-rule",
  category: "cabling",
  title: "Why the 90 metre rule decides your cabinet positions",
  answer:
    "Horizontal copper runs stop at 90 metres of permanent link, with 10 metres left for patch cords. Cabinet placement follows that limit.",
  read: "2 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "structuredCabling",
  related: ["cat6-vs-cat6a-kenya", "poe-power-budget", "single-mode-vs-multimode"],
  redirectFrom: ["/guides/90-metre-cabinet-rule", "/insights/90-metre-cabinet-rule"],
} satisfies GuideMeta;

export const body = {
  intro:
    "A convenient cupboard is not always a valid network location. Measure the cable path, including vertical rises and bends, before fixing the cabinet.",
  sections: [
    {
      heading: "Measure the real route",
      paragraphs: [
        "Floor plan distance is shorter than the installed route. Add risers, tray diversions, service loops and the path into the cabinet.",
      ],
      points: [
        "Keep the permanent link at or below 90 metres",
        "Reserve 10 metres for patch cords",
        "Place intermediate cabinets where coverage fails",
        "Link cabinets with fibre",
      ],
    },
    {
      heading: "Record each outlet",
      paragraphs: [
        "Label and certify every run. When a port fails later, the result sheet turns a site investigation into a direct lookup.",
      ],
    },
  ],
  faqs: [
    {
      q: "What happens if a run measures just over 90 metres?",
      a: "It fails certification even if the link still works on the day. Either move the cabinet, add an intermediate distribution point, or convert that run to fibre.",
    },
    {
      q: "Does the 90 metre rule apply to CAT6A as well as CAT6?",
      a: "Yes, the 90 metre permanent link limit is a copper Ethernet standard, not specific to one cable grade. CAT6A changes performance at that distance, not the distance limit itself.",
    },
  ],
} satisfies GuideBody;

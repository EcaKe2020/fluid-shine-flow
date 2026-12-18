import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "fusion-vs-mechanical-splicing",
  category: "fibre",
  title: "Fusion Splicing vs Mechanical Splicing vs Fast Connectors for FTTH",
  seoTitle: "Fusion vs Mechanical Splicing vs Fast Connectors",
  answer:
    "Use fusion splicing for anything permanent in the feeder and distribution network: a good fusion splice loses under 0.1 dB and lasts the life of the cable. Mechanical splices and fast connectors need no fiber splicing machine and suit drops, repairs and small jobs, but each one typically costs a few tenths of a dB of the PON power budget, and those tenths add up.",
  read: "4 min read",
  published: "12 November 2026",
  updated: "12 November 2026",
  buyCategory: "fibreOptics",
  related: ["how-to-use-fusion-splicer", "fusion-splicer-price-kenya", "how-ftth-works-kenya"],
  redirectFrom: ["/guides/fusion-splicing-vs-mechanical-splicing"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Every FTTH crew in Kenya ends up choosing between a fusion splicer, mechanical splices and fast connectors. The right answer depends on where in the network the joint sits, how many joints there are, and how much power budget the link can spare.",
  sections: [
    {
      heading: "How the three methods compare",
      paragraphs: [],
      table: {
        headers: ["Method", "Typical loss", "Tools needed", "Best for"],
        rows: [
          [
            "Fusion splice",
            "Under 0.1 dB, often a few hundredths",
            "Fiber fusion splicer, cleaver, strippers",
            "Feeder and distribution cables, closures, ODF pigtails",
          ],
          [
            "Mechanical splice",
            "About 0.1 to 0.5 dB",
            "Cleaver and strippers",
            "Emergency repairs and temporary joints",
          ],
          [
            "Fast (field-installable) connector",
            "About 0.3 to 0.5 dB",
            "Cleaver and strippers",
            "Terminating FTTH drops at the ATB or ONU",
          ],
          [
            "Splice-on connector",
            "Close to a factory patch cord",
            "Fusion splicer with a connector holder",
            "Drop termination where loss and reliability matter",
          ],
        ],
      },
    },
    {
      heading: "What is fusion splicing?",
      paragraphs: [
        "A fusion splicer aligns two fibre ends and melts them together with an electric arc, so the joint becomes one continuous piece of glass. It gives the lowest loss and reflection of any field method and does not degrade over time. The trade-off is the upfront cost of the fiber splicing machine and the training to use it well.",
      ],
    },
    {
      heading: "What is mechanical splicing?",
      paragraphs: [
        "A mechanical splice holds two cleaved fibre ends against each other inside a small housing filled with index-matching gel. No arc and no splicing machine are needed, so it is quick and cheap to make. Loss is higher than a fusion splice, and the gel can change over years in hot enclosures, so mechanical splices are best treated as temporary or low-count fixes.",
      ],
    },
    {
      heading: "Fast connectors in FTTH drops",
      paragraphs: [
        "A fast connector is a mechanical splice built into an SC connector. It lets a crew terminate a drop cable at the customer's ATB or ONU in minutes with only a cleaver and strippers, which is why it is so common in Kenyan FTTH installs. Quality varies between brands, so buy from a consistent source.",
        "Match the end face to the port: green SC/APC connectors mate only with APC, and blue SC/UPC only with UPC. Mixing them causes high loss and can damage the end faces. ECA Networks stocks both SC/UPC and SC/APC fast connectors.",
      ],
    },
    {
      heading: "Why the power budget decides",
      paragraphs: [
        "A GPON Class B+ link has a 28 dB optical budget between the OLT and the ONU. A 1:32 splitter alone uses about 17 dB, and single-mode fibre loses roughly 0.35 dB per kilometre at 1310 nm. What is left has to cover every connector and splice, plus a margin for ageing and repairs.",
        "Six joints made with mechanical splices at 0.3 dB each use about 1.8 dB. The same six as fusion splices at 0.05 dB use about 0.3 dB. That 1.5 dB difference is often what keeps the farthest subscribers online after the cable is cut and repaired a few times.",
      ],
    },
    {
      heading: "Which method should you use?",
      paragraphs: [],
      points: [
        "Feeder and distribution fibre, closures and ODFs: always fusion splicing",
        "Drop termination by crews without a splicer: fast connectors, matched APC or UPC",
        "Drop termination where loss matters: splice-on connectors with a fusion splicer",
        "Emergency restoration: a mechanical splice to restore service, replaced with a fusion splice later",
        "Any crew splicing every week: a fiber fusion splicer pays for itself in lower loss and fewer callbacks",
      ],
    },
  ],
  faqs: [
    {
      q: "Is fusion splicing better than mechanical splicing?",
      a: "For permanent joints, yes. A fusion splice has lower loss and reflection and does not degrade. Mechanical splicing is quicker and needs no splicer, which suits repairs and small jobs.",
    },
    {
      q: "Are fast connectors good enough for FTTH?",
      a: "Yes for drop termination, provided they are good quality and matched to the port (APC with APC, UPC with UPC). Avoid using them inside the distribution network, where their loss adds up.",
    },
    {
      q: "How much loss does a mechanical splice add?",
      a: "Typically about 0.1 to 0.5 dB, compared with under 0.1 dB for a good fusion splice.",
    },
    {
      q: "Do I need a fusion splicer to start an FTTH business?",
      a: "To build feeder and distribution networks, yes, or a contractor who has one. Drops can be terminated with fast connectors until splice volume justifies a machine.",
    },
  ],
} satisfies GuideBody;

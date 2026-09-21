export type Pillar =
  | "FTTH & Fibre Optics"
  | "Networking Gear & MikroTik"
  | "ISP & WISP Business"
  | "Security, Power & Structured Cabling"
  | "Starlink & Satellite Connectivity";

export const PILLARS: { name: Pillar; body: string }[] = [
  {
    name: "FTTH & Fibre Optics",
    body: "Cable pricing, splicing, span ratings and how fibre actually reaches a building.",
  },
  {
    name: "Networking Gear & MikroTik",
    body: "Router sizing, RouterOS setup, structured cabling and switch power budgets.",
  },
  {
    name: "ISP & WISP Business",
    body: "CAK licensing, equipment lists and realistic budgets for starting an ISP.",
  },
  {
    name: "Security, Power & Structured Cabling",
    body: "CCTV costs, backup power and the cabling that carries both.",
  },
  {
    name: "Starlink & Satellite Connectivity",
    body: "Pricing, setup and how Starlink compares to fibre and terrestrial wireless.",
  },
];

export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
  ordered?: boolean;
  table?: { headers: string[]; rows: string[][] };
};

export type Article = {
  slug: string;
  pillar: Pillar;
  title: string;
  read: string;
  updated: string;
  answer: string;
  intro: string;
  sections: ArticleSection[];
  faqs: { q: string; a: string }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "how-to-start-an-isp-in-kenya",
    pillar: "ISP & WISP Business",
    title: "How to Start an ISP in Kenya: CAK Licence Types, Costs and Requirements (2026)",
    read: "9 min read",
    updated: "21 September 2026",
    answer:
      "To start an ISP in Kenya you need a Communications Authority of Kenya (CAK) licence, either an ASP licence to sell internet access or an NFP licence if you are also building your own infrastructure, plus core network equipment and enough working capital to run for three to six months before you break even.",
    intro:
      "Most first-time founders get the equipment budget roughly right and then get caught out by licensing timelines and working capital. Here is the full path, in order, from paperwork to your first paying customer.",
    sections: [
      {
        heading: "What licence do you actually need?",
        paragraphs: [
          "Kenya splits telecom licensing by what you do, not just that you sell internet.",
        ],
        points: [
          "ASP (Application Service Provider) licence covers the service of providing internet access to customers. This is the one almost every ISP or WISP needs, whether you own infrastructure or ride on someone else's.",
          "NFP (Network Facilities Provider) licence covers building and operating network infrastructure such as towers, fibre and backhaul links. You need this if you are laying your own fibre or running your own wireless network, not just reselling capacity.",
        ],
      },
      {
        heading: "Most small ISPs end up holding both",
        paragraphs: [
          "An ASP licence to serve customers, and an NFP licence, usually Tier 3 and county level, to legally operate the physical network. If you only plan to resell a larger provider's capacity with no infrastructure of your own, the ASP licence alone may be enough to start. Confirm your specific case directly with CAK, since requirements are updated periodically.",
        ],
      },
      {
        heading: "NFP licence tiers: what coverage costs you",
        paragraphs: [
          "The NFP licence is tiered by geographic reach, and the tier you apply for should match where you actually plan to operate. Applying for national coverage before a single site is live is a common and costly first-year mistake.",
          "Fees and specific documentation requirements change from year to year, so treat any figure you see quoted, including here, as a starting estimate. Always confirm current fees directly on the Communications Authority of Kenya's licensing page before budgeting.",
        ],
        table: {
          headers: ["Tier", "Coverage", "Typical fit"],
          rows: [
            ["Tier 3", "Single county", "Most first-time WISPs, start here"],
            ["Tier 2", "Regional, multiple counties", "Once you have proven demand beyond one county"],
            ["Tier 1", "National", "Established operators scaling infrastructure nationally"],
          ],
        },
      },
      {
        heading: "What CAK will ask for",
        paragraphs: ["Across ASP and NFP applications, expect to prepare:"],
        points: [
          "Certificate of incorporation and company KRA PIN",
          "A technical and business plan describing your intended service area, technology and rollout timeline",
          "Proof of technical capacity, such as staff qualifications or a technical partner",
          "Application and licence fees for your chosen tier",
          "Compliance undertakings covering data protection, consumer protection and numbering where applicable",
        ],
      },
      {
        heading: "Equipment you need before your first customer",
        paragraphs: [
          "Licensing runs in parallel with equipment planning. Do not wait for the licence to land before speccing your network, or you will lose months.",
        ],
        points: [
          "Backhaul: fibre, a microwave or wireless link, or Starlink to reach your upstream provider",
          "Core network gear: an OLT if you are building FTTH, or a MikroTik-class router and distribution switch if you are wireless-first",
          "Client-side CPEs: ONTs for fibre customers or CPE radios for wireless customers, stocked for your first 20 to 50 signups rather than your five-year target",
          "Backup power: grid power in Kenya is not guaranteed uptime, so budget for UPS or solar backup at every active site from day one",
        ],
      },
      {
        heading: "Budgeting realistically",
        paragraphs: [
          "Most new ISPs underestimate one line item specifically: working capital. Licensing and equipment are costs you can plan for precisely. What catches founders out is the three to six months between the network going live and revenue covering costs, during which staff, site rent, bandwidth commitments and support all run regardless of whether you have hit your customer target. Budget for this explicitly, separate from equipment spend.",
        ],
      },
      {
        heading: "A realistic launch timeline",
        paragraphs: [],
        ordered: true,
        points: [
          "Weeks 1 to 4: file ASP or NFP applications, finalise the technical plan, start equipment sourcing in parallel",
          "Weeks 4 to 10: site preparation, backhaul agreement, core equipment installed and tested",
          "Weeks 8 to 12: licence approval (timelines vary, confirm current CAK processing times), first pilot customers connected",
          "Month 3 onward: scale customer acquisition against the equipment and capacity you have already proven works",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need an NFP licence if I'm just reselling another provider's internet?",
        a: "Not necessarily. If you have no infrastructure of your own and are purely reselling capacity, an ASP licence may cover you. Confirm your specific model with CAK, since the line between reselling and operating facilities depends on exactly what equipment you own and control.",
      },
      {
        q: "How much does it cost to start an ISP in Kenya?",
        a: "It depends heavily on scale and whether you are wireless-first or fibre-first, with licensing, equipment and three to six months of working capital as the three main buckets.",
      },
      {
        q: "Can I start with a wireless network and add fibre later?",
        a: "Yes. Many Kenyan WISPs start wireless because it is faster and cheaper to deploy, then extend fibre to high-density areas once the customer base justifies the investment.",
      },
      {
        q: "How long does CAK take to approve a licence application?",
        a: "Processing times vary by licence type and are set by CAK, not fixed industry wide. Check current timelines on the Communications Authority's licensing page before building a launch date around an assumption.",
      },
    ],
  },
  {
    slug: "choosing-adss-span-rating",
    pillar: "FTTH & Fibre Optics",
    title: "Choosing an ADSS span rating without guessing",
    read: "4 min read",
    updated: "21 September 2026",
    answer:
      "Measure the longest pole to pole distance on the route, then specify the next rating above it. A 100 metre span cable on a 120 metre gap is the wrong cable for that section.",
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
  },
  {
    slug: "single-mode-or-multimode",
    pillar: "FTTH & Fibre Optics",
    title: "Single mode or multimode for a campus backbone",
    read: "3 min read",
    updated: "21 September 2026",
    answer:
      "Use single mode for links leaving a building or likely to be upgraded. Keep multimode for short, fixed internal links where compatible optics already exist.",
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
  },
  {
    slug: "consumables-that-stall-installations",
    pillar: "FTTH & Fibre Optics",
    title: "Consumables that stall installations",
    read: "2 min read",
    updated: "21 September 2026",
    answer:
      "Order sleeves, cleaning materials, labels, ties, patch cords and spare connectors with the main hardware. Each item is cheap, and each can stop a crew.",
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
  },
  {
    slug: "sizing-poe-budget",
    pillar: "Security, Power & Structured Cabling",
    title: "Sizing a PoE budget so cameras do not brown out",
    read: "3 min read",
    updated: "21 September 2026",
    answer:
      "Add the maximum wattage of every powered device, add twenty percent headroom, then choose a switch whose total PoE budget exceeds that figure.",
    intro:
      "Port count tells you how many devices connect. The PoE budget tells you whether they stay powered when every camera draws at once.",
    sections: [
      {
        heading: "Use maximum draw",
        paragraphs: [
          "Read the maximum power figure for each camera or access point. Night illuminators, heaters and motor movement can increase consumption above the daytime figure.",
        ],
        points: [
          "Total every device at maximum draw",
          "Add at least twenty percent headroom",
          "Check the per port wattage limit",
          "Confirm whether devices use 802.3af, 802.3at or 802.3bt",
        ],
      },
      {
        heading: "Plan for the cable run",
        paragraphs: [
          "Long copper runs and poor terminations add loss. Keep permanent links within 90 metres and use solid copper cable where power delivery matters.",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the difference between 802.3af, at and bt?",
        a: "802.3af delivers about 15W per port, 802.3at about 30W and 802.3bt up to 90W. The camera or radio's datasheet tells you which class it needs, and the switch must support that class on every port you use it on.",
      },
      {
        q: "Can one switch's total PoE budget be lower than its per-port maximum times port count?",
        a: "Yes, and it usually is. Most switches cannot power every port at maximum simultaneously, which is exactly why the total budget figure matters more than the per-port number.",
      },
    ],
  },
  {
    slug: "90-metre-cabinet-rule",
    pillar: "Security, Power & Structured Cabling",
    title: "Why the 90 metre rule decides your cabinet positions",
    read: "3 min read",
    updated: "21 September 2026",
    answer:
      "Horizontal copper runs stop at 90 metres of permanent link, with 10 metres left for patch cords. Cabinet placement follows that limit.",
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
  },
  {
    slug: "calculate-recorder-storage",
    pillar: "Security, Power & Structured Cabling",
    title: "Calculating recorder storage before buying disks",
    read: "4 min read",
    updated: "21 September 2026",
    answer:
      "Multiply stream bitrate by camera count, recording hours and retention days. Convert the result to terabytes and add margin for motion and system overhead.",
    intro:
      "Camera count alone cannot size storage. Resolution, frame rate, codec and retention policy all change the answer.",
    sections: [
      {
        heading: "Set the recording policy",
        paragraphs: [
          "Decide whether cameras record continuously or on motion, and how many days footage must remain available. Use the main stream bitrate, not the low resolution mobile stream.",
        ],
        points: [
          "Confirm resolution and frame rate",
          "Choose H.265 or H.264 assumptions",
          "Set recording hours per day",
          "Add capacity for overhead and drive replacement",
        ],
      },
      {
        heading: "Leave operating room",
        paragraphs: [
          "Do not size the array to exactly the calculated number. Motion-heavy scenes and firmware reserves consume space, while usable disk capacity is lower than the label suggests.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does H.265 actually save over H.264?",
        a: "Roughly forty to fifty percent less storage for comparable image quality, which is why most new NVR deployments default to H.265 where the cameras and recorder both support it.",
      },
      {
        q: "How many days of retention is normal for a business premises?",
        a: "Thirty days is a common baseline, though the right figure depends on local guidance and how quickly an incident is typically reported and reviewed.",
      },
    ],
  },
];

export function getArticle(slug: string) {
  return ARTICLES.find((article) => article.slug === slug);
}

export function articlesByPillar(pillar: Pillar) {
  return ARTICLES.filter((article) => article.pillar === pillar);
}

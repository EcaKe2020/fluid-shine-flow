import type { ShopCategoryKey } from "./shop";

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
  /** Third-party sources (government fee, manufacturer price, market report) cited
   * for figures that aren't Eca's own pricing. Rendered with rel="nofollow". */
  citations?: { label: string; href: string }[];
  /** Shop category this guide's hardware is stocked under on ecanetworks.com, if there is a clean match. */
  buyCategory?: ShopCategoryKey;
  /** An outside company this guide is about, linked from a clearly labelled box with the
   * relationship stated, so the mention reads as disclosure rather than an anonymous review. */
  partner?: { name: string; url: string; relationship: string };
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
    slug: "nfp-license-kenya-tiers-explained",
    pillar: "ISP & WISP Business",
    title: "Network Facilities Provider (NFP) Licence in Kenya: Tier 1, 2 and 3 Fees Explained (2026)",
    read: "6 min read",
    updated: "21 September 2026",
    answer:
      "Kenya's Network Facilities Provider (NFP) licence is split into three tiers by geographic coverage, and the fees rise sharply at each level. A Tier 3 (single-county) licence costs a fraction of Tier 1 (national), which is exactly why most new WISPs should not apply for national coverage on day one.",
    intro:
      "Coverage tier decides both what you are allowed to build and what CAK charges you for the privilege. Here is the fee structure by tier and what should actually drive the decision.",
    sections: [
      {
        heading: "Fee structure by tier",
        paragraphs: [
          "Fees are reviewed periodically by CAK. Confirm current figures on the Communications Authority of Kenya's licensing page or application form TL-3.7 before budgeting.",
        ],
        table: {
          headers: ["Tier", "Coverage", "Application fee", "Initial licence fee", "Annual operating fee"],
          rows: [
            ["Tier 3", "Single county", "KES 5,000", "KES 200,000", "0.4% of turnover or KES 160,000, whichever is higher"],
            ["Tier 2", "Regional, multi-county", "KES 5,000", "KES 15,000,000", "0.4% of turnover or KES 800,000, whichever is higher"],
            ["Tier 1", "National", "KES 5,000", "KES 15,000,000", "0.4% of turnover or KES 4,000,000, whichever is higher"],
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
    citations: [{ label: "Communications Authority of Kenya", href: "https://www.ca.go.ke" }],
  },
  {
    slug: "wisp-equipment-list-kenya",
    pillar: "ISP & WISP Business",
    buyCategory: "routers",
    title: "WISP Equipment List: What You Need to Launch a Wireless ISP in Kenya",
    read: "6 min read",
    updated: "21 September 2026",
    answer:
      "A minimum WISP setup in Kenya needs a tower or elevated mounting point, a backhaul link to your upstream provider, a sector antenna for client distribution, a core router, and backup power. Everything else is scale, not a starting requirement.",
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
            ["Microwave / wireless link", "Fast to deploy, good for line-of-sight sites fibre hasn't reached"],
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
            ["Pilot (first site, under 50 customers)", "Mounting/rooftop lease, one backhaul link, one sector antenna, CPEs for early signups, one backup power unit"],
            ["Growth (50 to 200 customers)", "Additional CPEs, a second sector or site, possible tower upgrade, redundant backhaul"],
            ["Scale (200+ customers)", "Core network hardware upgrades (OLT if moving to fibre), NOC tooling, dedicated backup power per site"],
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
  },
  {
    slug: "cost-to-start-internet-business-kenya",
    pillar: "ISP & WISP Business",
    title: "How Much Does It Cost to Start an Internet Business in Kenya? (2026 Budget Framework)",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "Starting a small ISP or WISP in Kenya needs budget across four categories: CAK licensing, core network equipment, backhaul and bandwidth commitments, and three to six months of working capital. Founders consistently underestimate the last one, not the first three.",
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
            ["Working capital", "Ongoing, easy to underestimate", "Your own six-month cash flow plan"],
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
    citations: [{ label: "Communications Authority of Kenya", href: "https://www.ca.go.ke" }],
  },
  {
    slug: "choosing-adss-span-rating",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "adss",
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
    buyCategory: "fibreOptics",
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
    buyCategory: "fibreOptics",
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
    slug: "fiber-optic-cable-buying-guide",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "Fiber Optic Cable Buying Guide: ADSS vs Duct, Single-Mode vs Multimode",
    read: "6 min read",
    updated: "21 September 2026",
    answer:
      "The right fibre cable for a Kenyan install comes down to two decisions made before you order anything: ADSS or duct construction, and single-mode or multimode core. Get either wrong and you'll be re-pulling cable, not just re-terminating it.",
    intro:
      "Both decisions are made at the ordering stage, not the installation stage. Here is how to get them right the first time.",
    sections: [
      {
        heading: "ADSS vs duct cable: what actually differs",
        paragraphs: [
          "ADSS (All-Dielectric Self-Supporting) cable is built to span between poles without a separate messenger wire, which makes it the standard choice for aerial runs along existing pole infrastructure. Duct cable is designed to be pulled or blown through underground conduit and is not built to bear its own weight across a span. Using it aerially strains and eventually damages the cable.",
        ],
        points: [
          "Use ADSS when running fibre pole-to-pole or building-to-building above ground",
          "Use duct cable when the route runs through existing or new underground ducting",
        ],
      },
      {
        heading: "Single-mode vs multimode: which do Kenyan ISPs actually use?",
        paragraphs: [
          "Single-mode fibre is what almost every Kenyan ISP and FTTH deployment uses. It supports the long distances, kilometres, not metres, that access networks need. Multimode is a short-haul, high-bandwidth technology built for data centre and campus runs under a few hundred metres; it is rarely the right choice for last-mile fibre to homes or businesses.",
        ],
      },
      {
        heading: "Core count: matching cable to the job",
        paragraphs: [
          "Over-speccing core count on a drop run wastes money on unused fibre; under-speccing on a trunk route means a costly re-pull later. Size for your network plan's actual splitter and customer count, not a round number.",
        ],
        points: [
          "2 to 4 core: drop cable, single customer or small building connections",
          "12 to 24 core: distribution runs feeding a cluster of splitters",
          "48+ core: backbone and trunk routes between exchange points",
        ],
      },
      {
        heading: "Buying by the drum vs buying cut lengths",
        paragraphs: [
          "Full drums bring a meaningfully lower cost per metre than cut lengths for any run of real distance, but only make sense if you have the storage and handling capacity, and a near-term use for the remainder. For a single small job, a cut length remains the more practical choice even at a higher per-metre rate.",
        ],
      },
      {
        heading: "Questions to ask before you order",
        paragraphs: [],
        points: [
          "Is this route aerial or underground, do I need ADSS or duct?",
          "What is my actual core count requirement based on today's splitter plan, not a guess?",
          "Am I buying enough at once to justify a full drum, or should this be a cut length?",
        ],
      },
      {
        heading: "Getting current pricing",
        paragraphs: [
          "For current stock, core counts and drum sizes, request a quote or WhatsApp the technical desk. Pricing is matched to core count, construction and order volume rather than published as a flat rate.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is ADSS or duct cable better for a rooftop-to-rooftop run?",
        a: "ADSS. It is built to self-support across a span without a separate support wire, which duct cable is not designed for.",
      },
      {
        q: "Can I use multimode fibre for a home FTTH connection?",
        a: "No. Multimode is a short-haul technology; virtually all Kenyan FTTH and access-network deployments use single-mode fibre for its long-distance reach.",
      },
      {
        q: "How many metres come on a standard drum?",
        a: "Drum lengths vary by cable type and core count. Confirm exact lengths when you request a quote for your specific order.",
      },
      {
        q: "Can I buy fibre cable in small quantities for a single install?",
        a: "Yes. Cut lengths are available for smaller jobs; full drums become cost-effective at higher volumes.",
      },
    ],
  },
  {
    slug: "how-ftth-works-kenya",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "How FTTH Works in Kenya: A Plain-English Guide to Fibre-to-the-Home",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "FTTH (Fibre-to-the-Home) in Kenya works by running fibre cable from an ISP's OLT (Optical Line Terminal) through a splitter network to an ONT box installed at the customer's premises, which converts light signals into a usable internet connection.",
    intro:
      "Most of what feels like magic in an FTTH connection is five plain steps between the exchange and the wall of the building being served.",
    sections: [
      {
        heading: "The journey of your internet: OLT to ONT",
        paragraphs: [],
        ordered: true,
        points: [
          "OLT (Optical Line Terminal): sits at the ISP's exchange or point of presence, the origin of the fibre signal",
          "Distribution fibre: runs from the OLT toward the neighbourhood or building being served",
          "Splitter: divides one fibre strand's signal to serve multiple customers",
          "Drop cable: the final short run from the splitter to the customer's premises, typically ADSS for aerial delivery",
          "ONT (Optical Network Terminal): the box on the customer's wall that converts the optical signal into a usable Ethernet or Wi-Fi connection",
        ],
      },
      {
        heading: "GPON: the technology behind most FTTH networks",
        paragraphs: [
          "GPON (Gigabit Passive Optical Network) is the technology most Kenyan FTTH deployments use to share one fibre strand across many customers efficiently through passive, unpowered, splitters, rather than running dedicated fibre to every single home.",
        ],
      },
      {
        heading: "Why FTTH is more reliable than wireless in Nairobi",
        paragraphs: [
          "Fibre is not affected by the interference, line-of-sight requirements or weather sensitivity that wireless links contend with. Once installed correctly, its main vulnerabilities are physical, cable cuts from construction work, rather than environmental.",
        ],
      },
      {
        heading: "What installation day actually looks like",
        paragraphs: [
          "An installer runs or confirms the drop cable to your premises, terminates it, mounts and powers the ONT, and tests the light signal before handing over a working connection. Most straightforward residential installs are completed within a single visit, though building access and internal cable routing can extend more complex jobs.",
        ],
      },
      {
        heading: "Common FTTH installation problems in Kenyan buildings",
        paragraphs: [],
        points: [
          "No existing conduit to upper floors: often needs a new cable route planned with the installer, not just the ISP",
          "Weak or fluctuating signal: usually a bend-radius violation or a dirty or damaged connector, not a fibre going bad",
          "Rain-related outages: almost always a compromised aerial splice enclosure or connector, not the fibre itself failing in wet weather",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does an FTTH installation take?",
        a: "Most straightforward residential installs are completed in a single visit; multi-floor buildings or complex internal routing can take longer.",
      },
      {
        q: "Why does my fibre sometimes go down during rain?",
        a: "This is typically a compromised splice enclosure or connector letting in moisture, not the fibre cable itself failing, a sign the original installation needs re-sealing, not replacement.",
      },
      {
        q: "Can FTTH reach upper floors of an apartment block?",
        a: "Yes, but it depends on whether usable internal cable routing (conduit or riser space) already exists. This should be checked before signup, not discovered on install day.",
      },
      {
        q: "What is the difference between FTTH and FTTB?",
        a: "FTTH runs fibre to an individual unit; FTTB (Fibre-to-the-Building) terminates fibre at the building and distributes the final stretch over existing copper or internal cabling.",
      },
    ],
  },
  {
    slug: "fusion-splicer-buying-guide",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "Fusion Splicer Buying Guide: Core Alignment vs Fixed V-Groove",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "The choice between a core-alignment and a fixed V-groove fusion splicer comes down to splice volume and precision requirements, not just upfront cost. A machine that is false economy for a daily-use ISP technician can be exactly right for an installer who splices occasionally.",
    intro:
      "Both machine types do the same basic job. What separates them is how much precision you need across how many splices.",
    sections: [
      {
        heading: "What a fusion splicer actually does",
        paragraphs: [
          "It aligns two fibre ends precisely and fuses them with a controlled electric arc, creating a joint with minimal signal loss. The alternative, mechanical connectors, is faster but introduces more loss and is generally reserved for temporary or low-count jobs.",
        ],
      },
      {
        heading: "Core alignment vs fixed V-groove: the real difference",
        paragraphs: [],
        points: [
          "Fixed V-groove splicers hold both fibre ends in a fixed channel and fuse them without actively aligning the cores: faster and cheaper, with slightly higher typical splice loss",
          "Core-alignment splicers actively image and align the fibre cores themselves before fusing: slower per splice but consistently lower loss, which matters more as splice count and network reach grow",
        ],
      },
      {
        heading: "When a cheap machine becomes false economy",
        paragraphs: [
          "An installer splicing occasionally, for small jobs, gets acceptable results and full value from a fixed V-groove machine. A technician doing daily production splicing for a growing ISP network accumulates enough small loss penalties across hundreds of splices that a core-alignment machine's precision pays for itself in fewer callbacks and better long-run network performance.",
        ],
      },
      {
        heading: "Maintenance costs nobody mentions upfront",
        paragraphs: [
          "Every fusion splicer needs periodic electrode replacement, and heavy daily use wears electrodes faster than occasional jobs. Factor this into total cost of ownership, not just the machine's sticker price, when comparing options.",
        ],
      },
      {
        heading: "What Eca Networks recommends for first-time installers",
        paragraphs: [
          "For someone doing their first handful of splices, a reliable fixed V-groove machine is the sensible starting point. Once splice volume and network reach grow to where consistent low loss matters for customer-facing performance, stepping up to core alignment becomes the better investment.",
        ],
      },
      {
        heading: "Getting current pricing",
        paragraphs: [
          "For current model options and stock, request a quote or WhatsApp the technical desk.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a fusion splicer or can I use mechanical connectors?",
        a: "Mechanical connectors work for small or temporary jobs; fusion splicing gives lower, more consistent loss and is the standard for permanent ISP network builds.",
      },
      {
        q: "How long do splicer electrodes last?",
        a: "Electrode life depends on usage frequency and splice count. Heavy daily use wears them faster than occasional jobs; check your specific machine's maintenance guidance.",
      },
      {
        q: "Can I rent a fusion splicer instead of buying one?",
        a: "Ask your supplier. Rental or short-term access can make sense for a one-off job that does not justify ownership.",
      },
      {
        q: "What training do I need to splice fibre safely?",
        a: "Basic fusion splicing training covers cable prep, cleaving, splicer operation and loss testing. Most reputable suppliers can point you to available local training options.",
      },
    ],
  },
  {
    slug: "gpon-vs-gepon-kenya",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "hsgq",
    title: "GPON vs GEPON: Which Fibre Network Technology Should Kenyan ISPs Choose in 2026?",
    read: "4 min read",
    updated: "21 September 2026",
    answer:
      "GPON generally suits Kenyan ISPs planning to scale, thanks to a wider vendor ecosystem and better bandwidth management, while GEPON can be a lower-cost entry point for a small, tightly-controlled network.",
    intro:
      "Both are passive optical network standards built to do the same job. The difference shows up in ecosystem, bandwidth management and how easily you can expand later.",
    sections: [
      {
        heading: "What GPON and GEPON actually stand for",
        paragraphs: [
          "Both are passive optical network standards that split one fibre strand across many customers through unpowered splitters. GPON (Gigabit PON) is the ITU-standardised technology most large-scale FTTH deployments worldwide use; GEPON (Gigabit Ethernet PON) is an Ethernet-based alternative with a smaller but often lower-cost vendor ecosystem.",
        ],
      },
      {
        heading: "Bandwidth and oversubscription: what changes?",
        paragraphs: [
          "GPON's standard includes more granular bandwidth allocation tools, which matter more as subscriber count per OLT port grows and you need to manage congestion fairly across customers. GEPON's simpler Ethernet-based approach can be perfectly adequate for a smaller, more predictable subscriber base.",
        ],
      },
      {
        heading: "Which is easier to manage for a small WISP team?",
        paragraphs: [
          "GEPON's simpler architecture can mean a gentler learning curve for a small technical team just starting out. GPON's broader documentation and larger installed base, though, often means more available expertise and troubleshooting resources to draw on as questions come up.",
        ],
      },
      {
        heading: "Vendor lock-in: what happens if you need to expand later?",
        paragraphs: [
          "This is where the two diverge most for a growing operator. GPON's wider multi-vendor ecosystem makes it easier to shop across suppliers as you expand. GEPON deployments can face a narrower field of compatible vendors, which matters more the larger your network grows.",
        ],
      },
      {
        heading: "What Eca Networks sees ISPs actually buying",
        paragraphs: [
          "Newer WISPs planning meaningful growth increasingly default to GPON specifically for the vendor flexibility it preserves down the line. GEPON still has a place for smaller, cost-constrained deployments where that flexibility matters less.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can GPON and GEPON equipment be mixed on one network?",
        a: "No. They are distinct standards; a network is generally built on one or the other, not mixed at the OLT/ONU level.",
      },
      {
        q: "Which is easier to start with, GPON or GEPON?",
        a: "GEPON's simpler Ethernet-based approach can be easier to learn initially; GPON offers more room to grow without hitting vendor or bandwidth-management limits.",
      },
      {
        q: "Do both support the same splitter ratios (1:8, 1:16, 1:32)?",
        a: "Both technologies support similar splitter ratio ranges. The choice between them is driven more by ecosystem and bandwidth management than splitter compatibility.",
      },
      {
        q: "Which is more common among Kenyan WISPs today?",
        a: "GPON has the larger installed base globally and is increasingly the default choice for ISPs planning to scale.",
      },
    ],
  },
  {
    slug: "mikrotik-router-setup-guide",
    pillar: "Networking Gear & MikroTik",
    buyCategory: "routers",
    title: "MikroTik Router Configuration for Small Business: Step-by-Step Setup Guide (2026)",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "Setting up a MikroTik router for a small office takes five core steps: connect and reset to defaults, configure the WAN connection, set up LAN and Wi-Fi, secure the admin login, then apply basic firewall rules.",
    intro:
      "Most of the risk in a first MikroTik setup isn't complexity, it's skipping the security step because the network already seems to work.",
    sections: [
      {
        heading: "What you need before you start",
        paragraphs: [
          "A MikroTik router, a laptop for initial configuration (via Winbox or the web interface), your ISP connection details (PPPoE credentials, static IP, or DHCP), and an ethernet cable for the first connection.",
        ],
      },
      {
        heading: "Step 1: Factory reset and first connection",
        paragraphs: [
          "New units usually ship at defaults, but if you are reconfiguring a used router, hold the reset button during power-up to clear old settings first. Connect via Winbox (MikroTik's configuration tool) or the router's default IP in a browser.",
        ],
      },
      {
        heading: "Step 2: WAN setup",
        paragraphs: [
          "Configure the internet-facing interface based on what your ISP provides:",
        ],
        points: [
          "PPPoE: enter the username and password your ISP issued",
          "Static IP: enter the IP, gateway and DNS your ISP assigned",
          "DHCP Client: the router pulls an IP automatically, the simplest option if your ISP supports it",
        ],
      },
      {
        heading: "Step 3: LAN, DHCP server and Wi-Fi",
        paragraphs: [
          "Set up the internal network: enable the DHCP server so devices get IP addresses automatically, and configure your Wi-Fi SSID and password if the model has wireless built in.",
        ],
      },
      {
        heading: "Step 4: Securing the router",
        paragraphs: [
          "Change the default admin username and password immediately. This is the single most skipped step and the most common reason small-office routers get compromised. Disable any remote-management services you do not actually need.",
        ],
      },
      {
        heading: "Step 5: Basic firewall and bandwidth rules",
        paragraphs: [
          "Apply MikroTik's default firewall rule set as a baseline, then add simple bandwidth limits per device or department if congestion is a concern. Full traffic-shaping setup is a deeper topic; the defaults are a safe starting point.",
        ],
      },
      {
        heading: "Common first-setup mistakes",
        paragraphs: [],
        points: [
          "Leaving the default admin password unchanged",
          "Skipping the firewall entirely, assuming it's just a small office",
          "Not documenting the configuration, making the next person's job, including future-you, harder",
        ],
      },
    ],
    faqs: [
      {
        q: "What's the default MikroTik admin password?",
        a: "Defaults vary by model and firmware version. Check the label on your specific unit or MikroTik's documentation, and change it immediately regardless.",
      },
      {
        q: "Can I configure MikroTik from my phone?",
        a: "Basic configuration is possible via a mobile browser to the router's IP, but Winbox on a laptop gives a much more complete view for anything beyond the basics.",
      },
      {
        q: "Do I need Winbox or can I use the web interface?",
        a: "Either works. Winbox offers a fuller feature set and is the more common choice for anyone doing regular MikroTik configuration.",
      },
      {
        q: "How do I reset a MikroTik router to factory settings?",
        a: "Hold the reset button during power-up, per your specific model's instructions. Check the model's documentation, as hold-time varies.",
      },
    ],
  },
  {
    slug: "best-router-for-50-users-kenya",
    pillar: "Networking Gear & MikroTik",
    buyCategory: "routers",
    title: "Best Router for 50+ Users in a Kenyan Office: MikroTik hAP vs CCR Compared",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "For 50+ concurrent users, a home-grade router will bottleneck. Kenyan offices at this size typically need a MikroTik CCR-series router or an hAP paired with a managed switch, sized by concurrent connections rather than headline speed.",
    intro:
      "Headcount is the wrong number to size a router for. Concurrent load is the right one, and it changes the answer more than most people expect.",
    sections: [
      {
        heading: "Why \"users\" isn't the right number to size for",
        paragraphs: [
          "Two people on video calls generate more load than twenty people checking email occasionally. Size hardware for concurrent connections and realistic peak usage, not just a headcount.",
        ],
      },
      {
        heading: "hAP series: where it still works",
        paragraphs: [
          "MikroTik's hAP series handles smaller offices well and remains capable at the lower end of the 50-user range if usage is light, mostly browsing and email rather than heavy concurrent video or large file transfers.",
        ],
      },
      {
        heading: "When you actually need a CCR",
        paragraphs: [
          "Once an office runs consistent heavy concurrent load, video conferencing across many desks, VPN traffic, internal file servers, a CCR-series router's higher processing headroom becomes the safer choice over an hAP pushed past comfortable capacity.",
        ],
      },
      {
        heading: "Pairing a router with a PoE switch for growing offices",
        paragraphs: [
          "The router handles routing and firewall duties; a managed PoE switch handles device distribution and can power access points directly. Splitting these roles cleanly scales better than asking one box to do everything.",
        ],
      },
      {
        heading: "What Eca Networks sees fail at 50+ users",
        paragraphs: [
          "The most common failure pattern is not router capacity, it is under-specced cabling or a single unmanaged switch trying to serve an entire floor. Router sizing matters, but it is one part of a chain that includes cabling and switching.",
        ],
      },
      {
        heading: "Sizing guide by use pattern",
        paragraphs: [],
        table: {
          headers: ["Office profile", "Typical fit"],
          rows: [
            ["Light use, under 50 users, mostly browsing/email", "hAP series may be sufficient"],
            ["Mixed use, 50+ users, regular video calls", "CCR series recommended"],
            ["Heavy use, VPN + internal servers + video", "CCR series + managed switching"],
          ],
        },
      },
      {
        heading: "Getting current pricing",
        paragraphs: [
          "For current model options sized to your specific office, request a quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a single hAP router handle a 50-person office?",
        a: "It depends on usage intensity, not just headcount. Light, mostly-browsing usage may be fine; heavy concurrent video or VPN load usually calls for a CCR.",
      },
      {
        q: "What's the difference between a router and a switch here?",
        a: "The router manages internet access, firewall and routing; the switch distributes wired connections across the office. Both need to be sized correctly, not just the router.",
      },
      {
        q: "Do I need a separate access point for Wi-Fi at this scale?",
        a: "Usually yes. A dedicated access point, or several, generally outperforms a router's built-in Wi-Fi radio once you are covering an office rather than a small home.",
      },
      {
        q: "How much bandwidth per user should I budget?",
        a: "This depends heavily on use case, video calls vs browsing vs file transfer. There is no single number; talk through your office's actual usage pattern when sizing.",
      },
    ],
  },
  {
    slug: "gpon-olt-buying-guide",
    pillar: "Networking Gear & MikroTik",
    buyCategory: "hsgq",
    title: "GPON OLT Buying Guide: Sizing Ports to Subscriber Capacity",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "An 8-port GPON OLT can typically serve several hundred to over a thousand subscribers depending on your splitter ratio, making it the standard entry point for a WISP scaling past a handful of pilot customers.",
    intro:
      "Port count alone does not tell you how many customers an OLT can serve. The splitter ratio you choose is what actually sets that number.",
    sections: [
      {
        heading: "What \"port count\" actually means for subscriber capacity",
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
            ["1:64", "64", "Maximum density, most bandwidth sharing, needs careful capacity planning"],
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
  },
  {
    slug: "cat6-vs-cat6a-kenya",
    pillar: "Networking Gear & MikroTik",
    buyCategory: "structuredCabling",
    title: "CAT6 vs CAT6A: Which Structured Cabling Standard Fits Your Office?",
    read: "4 min read",
    updated: "21 September 2026",
    answer:
      "CAT6 is enough for most Kenyan offices running gigabit networks today, while CAT6A costs more but future-proofs cabling for 10-gigabit runs and longer cable distances. The choice comes down to run length and how long you plan to keep the cabling in the wall.",
    intro:
      "Cabling is expensive to redo once it's in the wall, which makes this one of the few equipment choices worth thinking a few years ahead on.",
    sections: [
      {
        heading: "CAT6 vs CAT6A: the actual technical difference",
        paragraphs: [
          "Both support gigabit speeds over standard run lengths. CAT6A adds improved shielding and construction that supports 10-gigabit speeds over the full standard run length, where CAT6 only supports 10-gigabit over a shorter distance before speed drops.",
        ],
      },
      {
        heading: "When CAT6 is genuinely enough",
        paragraphs: [
          "Most small-to-mid office networks running standard gigabit switches and typical run lengths are well served by CAT6. It is the more cost-effective choice when 10-gigabit is not a near-term requirement.",
        ],
      },
      {
        heading: "When CAT6A earns its higher cost",
        paragraphs: [
          "An office planning 10-gigabit backbone links, longer cable runs between floors, or cabling meant to last well beyond the current network refresh cycle is where CAT6A's extra cost pays off. Cabling is expensive to redo once it is in the wall, so future-proofing has real value there.",
        ],
      },
      {
        heading: "Structured cabling standards worth following",
        paragraphs: [
          "Consistent labelling at both ends of every run, a proper patch panel rather than direct wall-to-device runs, and respecting minimum bend radius during installation all matter more to long-term reliability than the CAT6-vs-CAT6A choice itself.",
        ],
      },
      {
        heading: "Common cabling mistakes that cost more to fix later",
        paragraphs: [],
        points: [
          "Running cable past its rated bend radius, degrading performance invisibly until it's diagnosed",
          "Skipping a patch panel to save a small amount upfront, making later changes far more disruptive",
          "Not labelling runs, turning simple troubleshooting into a much longer job",
        ],
      },
    ],
    faqs: [
      {
        q: "Can CAT6 and CAT6A be mixed on the same network?",
        a: "Yes. A network's maximum speed is set by its slowest segment, so mixing works, but the CAT6A investment only pays off on the specific runs where it is used.",
      },
      {
        q: "How far can CAT6 cable run before signal drops?",
        a: "CAT6 supports gigabit over the standard maximum run length; 10-gigabit speeds drop off over a shorter distance than that. Check current specifications for exact figures at the speed you need.",
      },
      {
        q: "Is CAT6A worth it for a home office?",
        a: "Usually not necessary unless you specifically need 10-gigabit speeds or unusually long runs. CAT6 covers most home office needs.",
      },
      {
        q: "What tools do I need to terminate structured cabling?",
        a: "A cable stripper, crimping or punch-down tool depending on termination type, and a cable tester to verify each run. Proper tools make a meaningful difference in reliability versus improvised alternatives.",
      },
    ],
  },
  {
    slug: "sizing-poe-budget",
    pillar: "Security, Power & Structured Cabling",
    buyCategory: "routers",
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
    buyCategory: "structuredCabling",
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
    buyCategory: "security",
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
  {
    slug: "cctv-buying-guide-kenya",
    pillar: "Security, Power & Structured Cabling",
    buyCategory: "security",
    title: "CCTV System Buying Guide: Analogue vs IP, DVR vs NVR",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "The core CCTV decision is analogue vs IP cameras paired with a DVR or NVR recorder. IP/NVR systems cost more upfront but deliver sharper footage and easier remote viewing, while analogue/DVR systems remain a solid, simpler choice for straightforward coverage needs.",
    intro:
      "Camera and recorder type is the decision that shapes everything else about a CCTV system, so it is worth getting right before quoting cameras.",
    sections: [
      {
        heading: "Analogue vs IP cameras: what actually differs",
        paragraphs: [
          "Analogue cameras send video over coaxial cable to a DVR, which handles the digital conversion centrally. IP cameras digitise the video themselves and send it over standard network cabling to an NVR. This generally means sharper resolution options and more flexible placement, using existing network infrastructure, at a higher per-camera cost.",
        ],
      },
      {
        heading: "DVR vs NVR: what you're actually paying for",
        paragraphs: [],
        table: {
          headers: ["", "DVR (with analogue cameras)", "NVR (with IP cameras)"],
          rows: [
            ["Cabling", "Coaxial", "Standard network cable"],
            ["Typical resolution ceiling", "Lower", "Higher"],
            ["Remote viewing", "Usually supported, simpler", "Usually more capable"],
            ["Best for", "Straightforward coverage, tighter budgets", "Higher-resolution needs, network-integrated setups"],
          ],
        },
      },
      {
        heading: "Cabling and labour: the part most quotes underplay",
        paragraphs: [
          "Camera and recorder cost is only part of the job. Cable runs, mounting, and configuration labour make up a meaningful share of any real installation, and this varies enormously by property layout. Get this scoped specifically for your site rather than assuming it from a per-camera number.",
        ],
      },
      {
        heading: "Sizing a system to your property",
        paragraphs: [],
        points: [
          "4 cameras: typical for a small home covering key entry points",
          "8 cameras: common for a small business or larger home covering perimeter and interior",
          "16+ cameras: larger commercial properties needing comprehensive coverage",
        ],
      },
      {
        heading: "Questions to ask before you book an installer",
        paragraphs: [],
        points: [
          "Is this an analogue or IP system, and does that match what I actually need?",
          "What's included in the quote: cameras and recorder only, or cabling and labour too?",
          "What's the storage capacity and how many days of footage does that give me?",
          "Does the system support remote viewing on my phone?",
        ],
      },
      {
        heading: "Getting current pricing",
        paragraphs: [
          "For current camera and system options matched to your property, request a quote or WhatsApp the technical desk.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is IP CCTV worth the extra cost over analogue?",
        a: "It depends on your resolution and flexibility needs. IP systems generally offer sharper footage and easier network integration; analogue remains a solid, simpler choice for straightforward coverage.",
      },
      {
        q: "Does CCTV installation labour cost separately from the equipment?",
        a: "Yes, typically. Cabling and mounting labour is usually quoted separately from camera/recorder hardware, and varies by property layout.",
      },
      {
        q: "Do I need internet for my CCTV system to work?",
        a: "Local recording works without internet; remote viewing on your phone requires an internet connection at the property.",
      },
      {
        q: "How long do CCTV cameras typically last in Kenya's climate?",
        a: "This varies by camera build quality and whether it is rated for outdoor exposure. Check the IP rating, weatherproofing, on any camera intended for outdoor placement.",
      },
    ],
  },
  {
    slug: "power-backup-for-routers-kenya",
    pillar: "Security, Power & Structured Cabling",
    buyCategory: "power",
    title: "Best Power Backup Solutions for Routers and Networking Gear During Load Shedding",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "A small UPS can keep a router, ONT and switch running for 8 to 15 minutes on a basic entry-level unit, or considerably longer on a higher-capacity model. Sizing it correctly means matching backup runtime to your actual load, not just buying the biggest box available.",
    intro:
      "Networking gear is usually the first thing to drop during a power cut, even when the rest of the building stays lit. Here is how to size backup power for it specifically.",
    sections: [
      {
        heading: "Why networking gear needs backup power, not just lights",
        paragraphs: [
          "A router, ONT or switch that loses power drops your internet connection instantly, even if everything else in the house or office stays lit by an inverter meant for lighting circuits. Networking gear needs its own dedicated backup path.",
        ],
      },
      {
        heading: "Typical UPS pricing in the Kenyan market (2026)",
        paragraphs: [
          "Bands sourced from current Kenyan retail listings (Afrigadget Labs). Confirm current pricing directly with your chosen supplier, as retail prices shift.",
        ],
        table: {
          headers: ["Capacity", "Typical price range", "Best for"],
          rows: [
            ["650VA–1000VA (entry, offline)", "KES 12,500–18,500", "A single router/ONT setup"],
            ["1100VA–1500VA (small office)", "KES 16,500–65,000", "Router + switch + a few devices"],
            ["2000VA+ (online double-conversion)", "KES 145,000+", "Demanding, continuous-protection environments"],
          ],
        },
      },
      {
        heading: "How to calculate runtime for your setup",
        paragraphs: [
          "Add up the wattage of everything you need to keep running, router, ONT, switch, checking each device's rated power draw, then check the UPS's runtime rating at that load. Entry-level units are commonly rated for roughly 8 to 15 minutes at typical small-network loads: enough to ride out a brief outage, not an extended one.",
        ],
      },
      {
        heading: "Home router vs small office rack",
        paragraphs: [
          "A single home router and ONT can run comfortably off an entry-level UPS. A small office rack with a router, switch and possibly a PoE-powered access point draws more continuously and needs a higher-capacity unit sized to that combined load.",
        ],
      },
      {
        heading: "Maintenance: why backup batteries fail silently",
        paragraphs: [
          "UPS batteries degrade with age and heat exposure, and a failing battery often shows no symptoms until the exact moment you need it during an outage. Test your UPS periodically, most units have a self-test function, rather than assuming it is ready.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long will a small UPS keep my router running?",
        a: "Entry-level units are commonly rated for roughly 8 to 15 minutes at typical small-network loads: enough for brief outages, not extended ones.",
      },
      {
        q: "Can one UPS run my router, ONT and Wi-Fi mesh together?",
        a: "Yes, as long as its rated capacity covers the combined wattage of everything connected. Check each device's power draw against the UPS rating.",
      },
      {
        q: "How often should backup batteries be replaced?",
        a: "This varies by usage and heat exposure. Many units last two to three or more years before needing replacement; check your specific unit's documentation and test periodically.",
      },
      {
        q: "Is solar backup better than a standard UPS for networking gear?",
        a: "For a single router, a UPS is simpler and cheaper; solar backup makes more sense at scale or for off-grid sites. See our solar vs UPS comparison for the full breakdown.",
      },
    ],
  },
  {
    slug: "solar-vs-ups-networking-kenya",
    pillar: "Security, Power & Structured Cabling",
    buyCategory: "power",
    title: "Solar Power Backup vs UPS for Networking Equipment: Which Is Better in Kenya?",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "A standard UPS is cheaper upfront and simpler for a home or office router, while solar backup pays off at remote or off-grid sites, like WISP towers, where grid power is unreliable or absent.",
    intro:
      "The right answer depends less on which technology is better and more on how unreliable your site's grid power actually is.",
    sections: [
      {
        heading: "Cost comparison: UPS vs solar backup",
        paragraphs: [
          "UPS bands from Afrigadget Labs; solar bands from Solar Company Kenya, both third-party market sources. Confirm current pricing with your chosen supplier.",
        ],
        table: {
          headers: ["System", "Typical starting cost (Kenya, 2026)", "Best for"],
          rows: [
            ["Entry UPS (650–1000VA)", "KES 12,500–18,500", "Single router/ONT, brief outages"],
            ["Small office UPS (1100–1500VA)", "KES 16,500–65,000", "Router + switch, office setups"],
            ["Small solar backup (1kW)", "From approximately KES 120,000", "Lights, router, a few sockets, grid-connected sites with frequent outages"],
            ["Larger solar backup (3kW+)", "From approximately KES 350,000", "Off-grid or remote sites needing sustained power"],
          ],
        },
      },
      {
        heading: "Where solar actually pays off",
        paragraphs: [
          "At a grid-connected home or office with brief, occasional outages, a UPS covers the need at a fraction of solar's upfront cost. At a remote WISP tower site with no reliable grid connection, or frequent extended outages, solar's ongoing running cost, essentially free once installed aside from maintenance, starts to outweigh its higher upfront price over a couple of years.",
        ],
      },
      {
        heading: "When a simple UPS is still the right call",
        paragraphs: [
          "If your outages are short and infrequent, and your site has reliable grid power most of the time, a UPS remains the simpler, cheaper, lower-maintenance choice. Solar is solving a problem you may not have.",
        ],
      },
      {
        heading: "Sizing solar for a remote tower site",
        paragraphs: [
          "A remote site's solar backup needs to be sized to the tower's actual continuous load, router, backhaul radio, any switches, plus enough battery capacity to bridge overnight or extended cloudy-day gaps. This is a site-specific calculation, not a one-size answer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is solar backup overkill for a single home router?",
        a: "Generally yes. A UPS covers that need at a much lower upfront cost; solar makes more sense at larger scale or off-grid.",
      },
      {
        q: "How many hours of backup does a small solar setup provide?",
        a: "This depends on battery capacity and your actual load. A 1kW system is typically sized for lights, a router and a few sockets, not extended heavy use.",
      },
      {
        q: "Do WISPs typically use solar at tower sites in Kenya?",
        a: "Solar is a common choice for remote or off-grid tower sites specifically because grid reliability cannot be assumed there.",
      },
      {
        q: "What's the payback period for solar vs UPS at a remote site?",
        a: "This depends on how frequent and how long your outages are. The more unreliable the grid at your site, the faster solar's running-cost advantage offsets its higher upfront price.",
      },
    ],
  },
  {
    slug: "pabx-buying-guide-kenya",
    pillar: "Security, Power & Structured Cabling",
    buyCategory: "pabx",
    title: "PABX System Buying Guide: Choosing the Right Setup for Your Office",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "Choosing a PABX system for a Kenyan office comes down to two decisions: analogue or IP, and how many extensions you actually need. Most small offices are well served by a modest IP setup that scales more easily than legacy analogue systems as the team grows.",
    intro:
      "The extension count you plan for today rarely stays the number you need in two years, which is why the scaling question matters as much as the analogue-vs-IP one.",
    sections: [
      {
        heading: "What is a PABX system and does your business need one?",
        paragraphs: [
          "A PABX (Private Automatic Branch Exchange) manages internal call routing, extensions and shared lines for an office. Worth considering once you have enough staff that separate mobile lines per person become unwieldy or costly to manage.",
        ],
      },
      {
        heading: "Analogue vs IP PABX",
        paragraphs: [
          "Analogue PABX systems use traditional phone lines and are simpler but less flexible. IP PABX systems run over the office network, see our CAT6 vs CAT6A cabling guide and MikroTik router setup guide for the network foundation this depends on, and generally offer easier scaling, remote extensions, and more modern features.",
        ],
      },
      {
        heading: "Sizing by extension count",
        paragraphs: [],
        points: [
          "4 to 8 extensions: typical for a small office or branch",
          "10 to 20 extensions: growing team, often the point where IP's easier scaling starts to matter more",
          "20+ extensions: larger offices, where IP PABX's flexibility becomes the clearer choice",
        ],
      },
      {
        heading: "What installation actually involves",
        paragraphs: [
          "Beyond the PABX unit itself, installation involves handset setup per extension, network configuration for IP systems, and testing call routing and shared lines. This is more involved than plugging in a single device, and worth scoping properly rather than assuming a quick job.",
        ],
      },
      {
        heading: "Why Kenyan SMEs switch from mobile-only to PABX",
        paragraphs: [
          "The common trigger is cost and coordination. Managing calls across many separate mobile lines gets expensive and hard to route professionally, no shared reception line, no internal transfers, once a team passes a certain size.",
        ],
      },
      {
        heading: "Getting current pricing",
        paragraphs: [
          "For current PABX and IP phone options sized to your extension count, request a quote or WhatsApp the technical desk.",
        ],
      },
    ],
    faqs: [
      {
        q: "How many extensions does a small business typically need?",
        a: "Most small offices start around 4 to 8 extensions; this scales with headcount and how many staff need a direct line.",
      },
      {
        q: "Can a PABX system work over existing office internet?",
        a: "IP PABX systems run over your network connection, yes, provided the network is properly configured to handle voice traffic reliably.",
      },
      {
        q: "What's the difference between PABX and a regular office phone line?",
        a: "A PABX manages multiple extensions and internal routing behind shared lines; a regular phone line is a single, unmanaged connection with no internal call handling.",
      },
      {
        q: "Do IP phones need special cabling?",
        a: "They run over standard network cabling, the same CAT6 infrastructure as your data network, rather than traditional phone wiring.",
      },
    ],
  },
  {
    slug: "starlink-kenya-price-2026",
    pillar: "Starlink & Satellite Connectivity",
    title: "Starlink Kenya Price 2026: Kit Cost, Monthly Plans and Is It Worth It for Businesses?",
    read: "6 min read",
    updated: "21 September 2026",
    answer:
      "Starlink in Kenya requires an upfront hardware kit plus a monthly subscription, with pricing tiers by use case. Residential, Roam and Business plans differ mainly in priority bandwidth, data allowances and permitted commercial use, not just price.",
    intro:
      "The plan you pick matters more than the headline speed number. Here is what actually changes between tiers, plus a 2026 regulatory shift worth knowing about before committing long-term.",
    sections: [
      {
        heading: "Plan tiers: what actually changes between them",
        paragraphs: [
          "For current kit and plan pricing, check Starlink's official Kenya pricing directly. Pricing and availability shift, and Starlink sets these numbers, not us.",
        ],
        points: [
          "Residential: the standard home/office plan, priced for individual premises use, generally not intended for commercial resale or network-sharing",
          "Roam: built for mobility (vehicles, temporary sites), typically at a data or priority cost trade-off versus a fixed Residential connection",
          "Business/Priority: higher cost, but designed for the commercial, higher-uptime use case that a WISP or business genuinely needs",
        ],
      },
      {
        heading: "2026's regulatory shift: why this matters for \"is it worth it\"",
        paragraphs: [
          "Kenya restructured its satellite licensing in 2026. Operators transmitting telecommunications signals into Kenya via satellite infrastructure now need an International Gateway Systems and Services (IGSS) licence, costing KES 15 million for a 15-year term or KES 45 million for a 25-year term, plus an annual fee of 0.4% of turnover with a KES 4 million minimum. A separate Landing Rights Authorisation (LRA) covers any company transmitting signals into Kenya via satellite or submarine cable, at $25,000 for a 15-year licence plus a $500 application fee, and depending on the services offered, an operator may need both.",
          "This applies at the operator level, SpaceX and other satellite providers, not directly to individual subscribers. But it replaces a flat licensing regime that cost roughly KES 1.6 million, a sharp increase that is a real cost pressure worth watching if you are weighing Starlink for a long-term business commitment in Kenya.",
        ],
      },
      {
        heading: "Realistic speeds in Kenya: Nairobi vs rural sites",
        paragraphs: [
          "Speed and latency depend on satellite coverage density and local network congestion, both of which vary by area and time of day. Check current published performance figures for your specific location rather than assuming a single national number.",
        ],
      },
      {
        heading: "Is it worth it compared to fibre or wireless?",
        paragraphs: [
          "Starlink's advantage is reach, it works where fibre and terrestrial wireless cannot. Where fibre is already available, it typically wins on cost-per-month and consistency.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Starlink work reliably during Kenya's rainy season?",
        a: "Heavy rain can cause brief signal degradation (rain fade) on any satellite connection. Check current published reliability data for realistic expectations in your area.",
      },
      {
        q: "Can Starlink replace fibre for a small office?",
        a: "It can, particularly where fibre is not available, but confirm current Business plan terms and pricing directly with Starlink for a commercial use case.",
      },
      {
        q: "Is there a contract, or can I cancel anytime?",
        a: "Terms vary by plan. Check Starlink's current official terms before committing.",
      },
      {
        q: "Does Starlink need a clear view of the sky to work?",
        a: "Yes. Obstructions such as trees and buildings directly affect performance, a genuine installation consideration, not a minor detail.",
      },
    ],
    citations: [
      { label: "Tech-ish Kenya: satellite licensing fees explained", href: "https://tech-ish.com/2026/04/13/kenya-satellite-licensing-fees-igss-2026/" },
      { label: "Communications Authority of Kenya", href: "https://www.ca.go.ke" },
    ],
  },
  {
    slug: "starlink-vs-fiber-kenya",
    pillar: "Starlink & Satellite Connectivity",
    title: "Starlink vs Fiber Internet in Kenya: Which Is Better for Your Business in 2026?",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "Fibre generally beats Starlink on cost-per-month and consistency once it's available at your location, while Starlink wins where fibre can't reach yet. The real decision usually comes down to location, not which technology is \"better.\"",
    intro:
      "Both technologies do the job well. The honest comparison is about what reaches your address, not a universal winner.",
    sections: [
      {
        heading: "Speed and latency: what the numbers mean day to day",
        paragraphs: [
          "Fibre offers consistently low latency, well suited to video calls and real-time applications. Satellite connections, including Starlink, carry inherently higher latency than fibre due to the physics of the signal path, noticeable on latency-sensitive tasks even when raw download speed looks comparable.",
        ],
      },
      {
        heading: "Reliability in Kenyan weather and conditions",
        paragraphs: [
          "Fibre's main vulnerability is physical, cable cuts from construction or road work. Starlink's main vulnerability is environmental, signal obstruction and rain fade. Neither is immune to disruption; they fail differently.",
        ],
      },
      {
        heading: "Installation time: days vs weeks",
        paragraphs: [
          "Starlink's self-install kit can typically be up and running within a day of arrival, once you have line of sight. Fibre installation depends on whether infrastructure already reaches your building, if it does, it can be quick; if new fibre has to be run, it takes considerably longer.",
        ],
      },
      {
        heading: "When Starlink is clearly the right call",
        paragraphs: [],
        points: [
          "Your location has no fibre and no reliable terrestrial wireless option",
          "You need connectivity fast, before fibre infrastructure could realistically reach you",
          "You are covering a remote or temporary site",
        ],
      },
      {
        heading: "When fibre still wins, even if it takes longer to install",
        paragraphs: [],
        points: [
          "Fibre is already reachable at your address",
          "You need the lowest possible latency for real-time applications",
          "You are planning for a fixed, long-term site where the upfront installation wait is a one-time cost against years of lower running cost",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I use Starlink as a backup if my fibre goes down?",
        a: "Yes, this is a common failover setup. Confirm your specific Starlink plan supports this use case.",
      },
      {
        q: "Is Starlink faster than fibre in rural Kenya?",
        a: "Where no fibre exists, Starlink is simply the available option, the comparison only matters where both exist.",
      },
      {
        q: "Does weather affect Starlink more than fibre?",
        a: "Differently, not necessarily more. Starlink faces rain fade and obstruction issues; fibre faces physical cable damage from construction and road work.",
      },
      {
        q: "Which is cheaper long-term for a business?",
        a: "Where fibre is available, it is typically the lower ongoing cost. Check current pricing for both directly since this shifts over time.",
      },
    ],
  },
  {
    slug: "starlink-for-isp-business-kenya",
    pillar: "Starlink & Satellite Connectivity",
    title: "How to Set Up Starlink for Your ISP or Resale Business in Kenya",
    read: "6 min read",
    updated: "21 September 2026",
    answer:
      "Whether you can commercially resell a Starlink connection comes down to which plan tier you are on, not a general \"is it legal\" question. Starlink's Residential plan is generally not intended for commercial resale or network-sharing, while its Business-tier plans are built specifically for that use case.",
    intro:
      "Confirm current terms directly with Starlink before building a business around either use case. What follows is the framework, not a substitute for that check.",
    sections: [
      {
        heading: "The plan-tier distinction, not a legal grey area",
        paragraphs: [
          "This is the actual framework to work from: Starlink sets permitted-use terms per plan tier globally, and Kenya is no exception. Running a commercial WISP operation on a Residential-tier connection risks violating Starlink's own terms of service, separate from any Kenyan telecoms licensing question. A Business-tier plan is the correct starting point for anyone building a service around a Starlink connection.",
        ],
      },
      {
        heading: "Starlink as backhaul vs Starlink as a resale product",
        paragraphs: [],
        points: [
          "As backhaul: you use a Starlink connection to reach your own network's upstream, then distribute your own service over your own equipment to your own customers, a common pattern for reaching sites your existing infrastructure can't",
          "As a resale product: you are effectively selling Starlink's connectivity itself, this is the scenario where Starlink's own reseller/retailer terms matter most, and where an official channel, Kenya has had an authorised reseller since at least 2023, may be the correct route rather than an informal resale arrangement",
        ],
      },
      {
        heading: "2026's regulatory backdrop",
        paragraphs: [
          "Kenya's 2026 telecoms restructuring introduced steep new licensing fees for satellite operators: an International Gateway Systems and Services (IGSS) licence at KES 15 million to KES 45 million depending on term length, plus a Landing Rights Authorisation (LRA) at $25,000 for companies transmitting into Kenya via satellite or submarine cable. This applies at the operator level, but it signals a tightening regulatory environment around satellite connectivity generally, a reasonable prompt to double-check your compliance position directly with CAK and Starlink rather than assume last year's arrangement still holds.",
        ],
      },
      {
        heading: "What to check before you commit",
        paragraphs: [],
        points: [
          "Which Starlink plan tier you are actually on, and whether it permits your intended use",
          "Current CAK licensing requirements for your specific setup, this may differ from standard ASP/NFP requirements given the 2026 changes to satellite regulation",
          "Whether Starlink's current authorised reseller/retailer arrangement in Kenya is the correct channel for your plan",
        ],
      },
      {
        heading: "Equipment you'll still need alongside Starlink",
        paragraphs: [
          "A Starlink connection replaces your backhaul link, not your entire network. You still need a core router, client distribution equipment and backup power, exactly as covered in our WISP equipment list.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I legally resell Starlink internet in Kenya?",
        a: "This depends on your Starlink plan tier and current authorised reseller arrangements. Residential plans generally are not intended for commercial resale; confirm current terms directly with Starlink before building a business on it.",
      },
      {
        q: "Is Starlink reliable enough as primary WISP backhaul?",
        a: "It can be, particularly on a Business-tier plan. Weigh this against fibre or microwave backhaul options where those are available.",
      },
      {
        q: "Do I need a business account to use Starlink commercially?",
        a: "Generally yes. Confirm current plan requirements directly with Starlink, as terms and tiers are set by them, not by resellers.",
      },
      {
        q: "Can Starlink work as an automatic failover for fibre?",
        a: "Yes, this is a common and generally well-supported use case. Confirm your specific plan supports it.",
      },
    ],
    citations: [
      { label: "Tech-ish Kenya: satellite licensing fees explained", href: "https://tech-ish.com/2026/04/13/kenya-satellite-licensing-fees-igss-2026/" },
      { label: "Communications Authority of Kenya", href: "https://www.ca.go.ke" },
    ],
  },
  {
    slug: "fiber-vs-wireless-internet-kenya",
    pillar: "Starlink & Satellite Connectivity",
    title: "Fiber vs Wireless Internet in Kenya: Choosing the Right Connection for Your Business",
    read: "5 min read",
    updated: "21 September 2026",
    answer:
      "The right internet connection in Kenya depends less on which technology is fastest on paper and more on what is actually available at your address: fibre where it reaches, terrestrial wireless as a fast-to-install middle ground, and satellite where nothing else reaches yet.",
    intro:
      "Three technologies, three different failure modes, and one decision that mostly comes down to what actually serves your address today.",
    sections: [
      {
        heading: "The three real options",
        paragraphs: [],
        points: [
          "Fibre: highest consistency and lowest latency, where infrastructure already exists",
          "Terrestrial wireless: faster to deploy than new fibre, dependent on line of sight to a tower or access point",
          "Satellite (Starlink): works almost anywhere with sky visibility, at the cost of higher latency than fibre",
        ],
      },
      {
        heading: "Installation speed compared",
        paragraphs: [
          "Satellite is typically fastest to get running, self-install, no infrastructure dependency. Terrestrial wireless comes next, depending on line-of-sight availability to an existing tower. New fibre construction takes the longest where it does not already reach.",
        ],
      },
      {
        heading: "Reliability factors specific to Kenya",
        paragraphs: [
          "Power reliability affects all three equally, regardless of which connection type you choose backup power for your networking gear matters just as much.",
        ],
        points: [
          "Fibre: vulnerable to construction and road-work cable cuts",
          "Terrestrial wireless: vulnerable to line-of-sight obstruction and severe weather",
          "Satellite: vulnerable to rain fade and sky obstruction",
        ],
      },
      {
        heading: "A simple decision checklist by location type",
        paragraphs: [],
        table: {
          headers: ["Your situation", "Best starting point"],
          rows: [
            ["Fibre already reaches your building", "Fibre, almost always"],
            ["No fibre, but line of sight to a wireless tower", "Terrestrial wireless"],
            ["No fibre, no line-of-sight option, or a remote/temporary site", "Satellite"],
            ["Mission-critical uptime needs", "Consider two connection types as primary plus failover"],
          ],
        },
      },
      {
        heading: "How Eca Networks helps you match equipment to the right connection",
        paragraphs: [
          "Whichever connection type fits your location, the equipment behind it, routers, cabling, backup power, needs to be sized correctly to work reliably together. Request a quote scoped to your specific connection type and site.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is wireless internet as reliable as fibre in Kenya?",
        a: "It depends on line-of-sight stability and weather exposure at your specific site. Fibre is generally more consistent where it is available.",
      },
      {
        q: "What's the fastest connection type to get installed?",
        a: "Satellite, typically, since it does not depend on existing infrastructure reaching your site.",
      },
      {
        q: "Can I combine two connection types for redundancy?",
        a: "Yes. A primary connection with a second type as automatic failover is a common and sensible setup for mission-critical needs.",
      },
      {
        q: "How do I know if fibre is available at my location?",
        a: "Check directly with fibre ISPs serving your area. Availability varies block by block, especially in developing parts of Nairobi and other towns.",
      },
    ],
  },
  {
    slug: "website-built-for-search-and-ai-answers",
    pillar: "ISP & WISP Business",
    title: "How We Rebuilt Our Website for Google and AI Answers, and What ISPs Can Copy",
    read: "6 min read",
    updated: "24 October 2026",
    answer:
      "We rebuilt ecanetworks.co.ke as prerendered HTML so search engines and AI assistants can read every page without running scripts, added structured data and answer-first guides, and published machine-readable files such as a sitemap and llms.txt. We did the work alongside our SEO partners, including Ela Digitals, a Nairobi digital agency.",
    intro:
      "Buyers no longer only search for a supplier. They ask an AI assistant which one to call. This is what we changed so our answers get found and quoted, written up so ISPs and installers can apply the same steps to their own sites.",
    partner: {
      name: "Ela Digitals",
      url: "https://elatech.co.ke",
      relationship:
        "Ela Digitals is one of the SEO partners ECA Networks works with. This guide describes our own project; it is not an independent review.",
    },
    sections: [
      {
        heading: "Why we rebuilt the site",
        paragraphs: [
          "The previous version of this website was assembled in the browser by JavaScript. A person on a modern phone saw a finished page, but a crawler that does not run scripts saw very little, and many of the bots that feed AI answers do not run scripts.",
          "Our customers ask specific questions: which ADSS span rating a route needs, how big a PoE budget should be, what an ISP licence costs. If the answer sits in plain HTML on our site, it can be found, indexed and quoted. If it only appears after a script runs, it often never gets read at all.",
        ],
      },
      {
        heading: "What changed on every page",
        paragraphs: [
          "Every route is now generated as a finished HTML file when the site is built, so the heading, the answer and the links are in the first response from the server.",
        ],
        points: [
          "Prerendered HTML for every page, with no content that depends on JavaScript to appear",
          "Structured data describing the company, both counters, every guide, its questions and its breadcrumbs",
          "A short answer at the top of each guide, followed by the reasoning",
          "One canonical address per page, enforced by the web server as well as the page",
          "Real photographs of our own cable drums and counters, not only stock imagery",
          "Direct links from each guide to the matching category on the online store",
        ],
      },
      {
        heading: "Files written for search engines and AI assistants",
        paragraphs: [
          "Alongside the pages, the build writes a set of plain files that crawlers read directly. They are generated from the same data the pages use, so they cannot fall out of step with what visitors see.",
        ],
        points: [
          "sitemap.xml, with the real date each guide was last updated",
          "robots.txt, open to search engines and AI crawlers alike",
          "llms.txt and llms-full.txt, a plain-text summary and full text of the guides for AI assistants",
          "An RSS feed of the guides",
          "An IndexNow key, so Bing can be told about changes the day they go live",
        ],
      },
      {
        heading: "Checks that run on every build",
        paragraphs: [
          "Small mistakes are what usually break a site in Search Console: a link to a page that no longer exists, a missing canonical tag, structured data with a typo in it. Every build of this site now runs an automatic check over every page and refuses to finish if it finds one of those problems, so they are caught before they are published.",
        ],
      },
      {
        heading: "Who we work with: Ela Digitals",
        paragraphs: [
          "The site was rebuilt by a small team of web designers and SEO specialists rather than a single vendor. One of our SEO partners is Ela Digitals, a Nairobi digital agency online at elatech.co.ke, and we name it here because a write-up of this project would be incomplete without crediting who we worked with.",
          "Its published services cover web and app development, branding and photography, business email, SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO), Google Ads, social media, AI integration and analytics. It also commits to handing clients every account, credential and file, with no lock-in, which is what we would ask of any supplier.",
        ],
      },
      {
        heading: "What ISPs and installers can copy",
        paragraphs: [
          "None of this needs a large budget. These are the steps that mattered most, roughly in order.",
        ],
        points: [
          "Own your domain, hosting and every account in your company's name, not your developer's",
          "Make sure each page's text is in the HTML itself, not drawn in by scripts after loading",
          "Answer the questions customers actually ask, with the answer in the first two sentences",
          "Keep your business name, address and phone number identical everywhere they appear",
          "Link products to the page where they can actually be bought",
          "Verify the site in Google Search Console and Bing Webmaster Tools and submit the sitemap",
        ],
        ordered: true,
      },
    ],
    faqs: [
      {
        q: "Who does ECA Networks work with on SEO?",
        a: "A small team of web designers and SEO specialists, including Ela Digitals, a Nairobi digital agency at elatech.co.ke.",
      },
      {
        q: "Can AI assistants like ChatGPT read this website?",
        a: "Yes. Every page is served as complete HTML, the robots.txt file allows AI crawlers, and an llms.txt file summarises the site for AI assistants.",
      },
      {
        q: "Does ECA Networks build websites for ISPs?",
        a: "No. We supply network equipment. For a website or SEO work, we can point you to Ela Digitals, one of the partners we work with.",
      },
      {
        q: "What is the cheapest step that makes the biggest difference?",
        a: "Verifying the site in Google Search Console and Bing Webmaster Tools and submitting a sitemap. It is free and shows you exactly which pages are being indexed.",
      },
    ],
  },
  {
    slug: "fiber-fusion-splicer-price-kenya",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "Fiber Fusion Splicer Price in Kenya (2026): What You Get for the Money",
    read: "6 min read",
    updated: "12 November 2026",
    answer:
      "The Signal Fire AI-9 fiber fusion splicing machine is listed on the ECA Networks store at KES 100,000 and in stock (November 2026). Whatever fusion splicer you buy, the sticker price is only part of the cost: budget for heat-shrink sleeves, cleaning alcohol, replacement electrodes and an eventual cleaver blade, and check exactly what the kit includes before you compare prices.",
    intro:
      "Two fiber fusion splicers can look alike in a photo and differ by tens of thousands of shillings. This guide explains what drives the price of a fiber splicing machine in Kenya, what should come in the box, and how to match the machine to the amount of FTTH splicing you actually do.",
    sections: [
      {
        heading: "What sets the price of a fiber fusion splicer?",
        paragraphs: [
          "Price follows precision, speed and how well the machine survives field work. These are the differences worth paying for, roughly in order of importance:",
        ],
        points: [
          "Alignment method: core-alignment splicers image and line up the fibre cores themselves and cost more; cladding or fixed V-groove machines align the outside of the fibre and cost less",
          "Motors: core-alignment machines typically use six motors to move each fibre in several directions; simpler machines use fewer",
          "Splice and heating time: faster cycles matter when a crew is closing a 48 or 96 core enclosure",
          "Battery: how many splice-and-heat cycles one charge gives you on a pole or in a manhole",
          "Fibre holders: support for 250 µm and 900 µm fibre, FTTH drop cable and splice-on connectors",
          "Build and support: drop and dust resistance, warranty terms and whether repairs are handled locally",
        ],
      },
      {
        heading: "What should be in the box",
        paragraphs: [
          "A low price sometimes means a thin kit. Before you compare two quotes for a fusion splicing machine, confirm each one lists the same contents. A complete field kit usually includes:",
        ],
        points: [
          "The fusion splicer with its built-in sleeve heater",
          "A precision fibre cleaver",
          "Fibre strippers for the coating and buffer",
          "Battery and charger",
          "A spare pair of electrodes",
          "Fibre holders or clamps for the cable types you splice",
          "Cooling tray, alcohol dispenser and a hard carry case",
        ],
      },
      {
        heading: "Running costs nobody quotes",
        paragraphs: [
          "Every splice uses one heat-shrink protection sleeve, plus alcohol and lint-free wipes for cleaning. Electrodes wear with every arc and need replacing after a number of arcs set by the manufacturer, sooner on a machine that splices all day. The cleaver blade is rotated through its positions and eventually replaced. None of these is expensive on its own, but across hundreds of FTTH splices a month they add up, so ask for consumable prices alongside the machine price.",
          "ECA Networks stocks the consumables that go with a fiber fusion splicer, including 60 mm splice sleeves, pigtails and fast connectors, so a crew can reorder them with the next cable delivery.",
        ],
      },
      {
        heading: "Match the machine to your splice volume",
        paragraphs: [
          "The right fusion splicer depends less on budget than on how many splices you make and how far your FTTH network reaches.",
        ],
        table: {
          headers: ["Who you are", "Typical splicing", "What to prioritise"],
          rows: [
            ["Installer doing occasional jobs", "A few closures a month", "A reliable machine and a good cleaver; local warranty"],
            ["Small ISP or WISP moving to fibre", "Weekly FTTH drops and distribution closures", "Core alignment, drop cable holders, battery life"],
            ["Contractor or growing ISP", "Daily production splicing in enclosures and ODFs", "Fast splice and heat cycles, durability, spare electrodes on hand"],
          ],
        },
      },
      {
        heading: "Buying a fiber splicing machine in Kenya",
        paragraphs: [
          "Buy from a supplier who can assess a fault locally rather than ship the machine abroad, and keep the warranty paperwork with the invoice. Altitude also matters here: Nairobi sits around 1,700 metres and Eldoret above 2,000, and thinner air changes how the arc behaves, so run the splicer's arc calibration when you start work or move between sites. A machine that splices well in Mombasa can give higher loss in Eldoret until it is recalibrated.",
          "For the current price, stock and the full kit list of the Signal Fire AI-9 or other models, use the store link above or ask the technical desk for a quotation.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much is a fiber fusion splicer in Kenya?",
        a: "On the ECA Networks store, the Signal Fire AI-9 fiber fusion splicing machine is listed at KES 100,000 (November 2026). Prices change with exchange rates and stock, so confirm on the store or ask for a quote.",
      },
      {
        q: "Is a cheaper fusion splicer good enough for FTTH?",
        a: "For occasional work, often yes. For daily FTTH production splicing, lower and more consistent splice loss, faster cycles and better durability usually repay the higher price.",
      },
      {
        q: "Does a fusion splicer come with a cleaver?",
        a: "Most complete kits include one, but not all. Check the kit contents on the quotation, because a good cleaver matters as much as the splicer itself.",
      },
      {
        q: "What else do I need to buy with a fusion splicer?",
        a: "Heat-shrink splice sleeves, isopropyl alcohol and lint-free wipes, spare electrodes, and ideally an OTDR or power meter to verify splices.",
      },
    ],
  },
  {
    slug: "how-to-use-fiber-fusion-splicer",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "How to Use a Fiber Fusion Splicer: Step-by-Step Fusion Splicing for FTTH",
    read: "7 min read",
    updated: "12 November 2026",
    answer:
      "Fusion splicing is four jobs done in order: strip and clean the fibre, cleave it flat, let the fiber fusion splicer align and arc the two ends together, then protect the joint with a heat-shrink sleeve. On good single-mode fibre a clean, calibrated splicing machine should estimate well under 0.1 dB of loss. Confirm the result with an OTDR before you close the enclosure.",
    intro:
      "Most bad splices are made before the arc ever fires: a dirty fibre, a poor cleave or a forgotten sleeve. This is the routine our technical desk walks FTTH crews through, from opening the cable to coiling the finished splice in the tray.",
    sections: [
      {
        heading: "What you need before you start",
        paragraphs: [],
        points: [
          "Fiber fusion splicer, charged, with clean V-grooves and electrodes",
          "Precision cleaver",
          "Jacket and coating strippers",
          "Isopropyl alcohol (99% or better) and lint-free wipes",
          "Heat-shrink splice protection sleeves",
          "Splice tray or enclosure, and a container for fibre offcuts",
          "OTDR or light source and power meter to test the finished splice",
        ],
      },
      {
        heading: "Step-by-step fusion splicing",
        paragraphs: [],
        points: [
          "Run the splicer's arc calibration when you start the day or arrive at a new site, especially after moving between altitudes.",
          "Slide a heat-shrink sleeve onto one of the two fibres now. Forgetting it means breaking the finished splice and starting again.",
          "Strip the cable jacket and buffer to expose the 250 µm coated fibre, then strip the coating to bare glass over the length your cleaver and holder need.",
          "Clean the bare fibre with alcohol on a lint-free wipe, pulling in one direction. From here, do not let the clean glass touch anything.",
          "Cleave the fibre at the length marked for your splicer's holder. A precision cleaver gives a flat, square end face.",
          "Place the fibre in the splicer's holder or V-groove without touching the cleaved tip. Repeat steps 3 to 6 for the second fibre.",
          "Close the wind cover and start the splice. The machine images both ends, checks the cleave angle, aligns the fibres and fuses them with an electric arc.",
          "Read the estimated loss on the screen. If it is high, or the machine reports a cleave or alignment error, redo the splice rather than accept it.",
          "Open the cover gently, slide the sleeve over the joint so it sits centred, and place it in the heater.",
          "When the heat cycle ends, let the sleeve cool, then lay it in the splice tray and coil the spare fibre in generous loops.",
        ],
        ordered: true,
      },
      {
        heading: "Reading the fusion splicer's screen",
        paragraphs: [
          "The estimated loss is a calculation from the image, not a measurement, but it is a reliable early warning. These are the problems a splicer most often reports and what usually causes them:",
        ],
        table: {
          headers: ["What you see", "Usual cause", "Fix"],
          rows: [
            ["Cleave angle error", "Worn or dirty cleaver blade, or fibre not seated flat", "Clean the cleaver, rotate the blade position, recleave"],
            ["Bubble or dark spot in the joint", "Dust or alcohol residue on the fibre end", "Clean again, let alcohol evaporate, recleave"],
            ["Splice looks thin or thick", "Arc power wrong for the conditions", "Run arc calibration and repeat"],
            ["High estimated loss", "Dirty V-grooves, poor cleave or mismatched fibre types", "Clean V-grooves, recleave, check both fibres are the same type"],
            ["Fibre breaks when the cover opens", "Glass touched something after cleaning", "Restrip, clean and recleave"],
          ],
        },
      },
      {
        heading: "FTTH splicing: drops, pigtails and splitters",
        paragraphs: [
          "In an FTTH build, most fusion splicing happens in three places: feeder and distribution cables joined in closures, pigtails spliced onto cable fibres in ODFs and fibre access terminals, and drop cables joined at the customer end. Flat FTTH drop cable needs the right holder or careful preparation before it will sit in the splicer. Splice-on SC/APC connectors let you terminate a drop with a fusion splice and a factory-polished end face, which gives lower loss than a fast connector.",
          "Keep a record of each splice by closure and tray. When a subscriber goes offline months later, that record is what lets a crew find the right fibre quickly.",
        ],
      },
      {
        heading: "Test every splice with an OTDR",
        paragraphs: [
          "The splicer's estimate is not proof. An OTDR shows the real loss at each splice and its distance along the cable. Test from both ends and average the two readings, because a single-direction OTDR reading can show a splice as a small gain or an exaggerated loss when two fibres differ slightly.",
        ],
      },
      {
        heading: "Safety and good habits",
        paragraphs: [],
        points: [
          "Put every glass offcut in a sealed container; fibre shards are hard to see and easy to push into skin",
          "Wear eye protection and do not eat or drink at the splicing table",
          "Clean the V-grooves and fibre clamps at the start of each day",
          "Replace electrodes when the manufacturer's arc count is reached or splice quality drops",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a good splice loss for a fusion splice?",
        a: "On single-mode fibre a good fusion splice is typically well under 0.1 dB, and a well-maintained core-alignment splicer often estimates a few hundredths of a dB. Confirm the real value with an OTDR.",
      },
      {
        q: "Why do I have to slide the sleeve on first?",
        a: "The heat-shrink sleeve has to go over the joint after splicing, and once the two fibres are joined there is no free end to slide it onto. Fit it before you cleave.",
      },
      {
        q: "How often should I calibrate a fusion splicer?",
        a: "Run the arc calibration at the start of each working day, whenever you move to a site at a different altitude or temperature, and whenever splice quality drops.",
      },
      {
        q: "Can I splice single-mode to multimode fibre?",
        a: "The splicer may join them, but the loss will be high in one direction and the link will not perform. Splice like with like.",
      },
    ],
  },
  {
    slug: "fusion-splicing-vs-mechanical-splicing",
    pillar: "FTTH & Fibre Optics",
    buyCategory: "fibreOptics",
    title: "Fusion Splicing vs Mechanical Splicing vs Fast Connectors for FTTH",
    read: "6 min read",
    updated: "12 November 2026",
    answer:
      "Use fusion splicing for anything permanent in the feeder and distribution network: a good fusion splice loses under 0.1 dB and lasts the life of the cable. Mechanical splices and fast connectors need no fiber splicing machine and suit drops, repairs and small jobs, but each one typically costs a few tenths of a dB of the PON power budget, and those tenths add up.",
    intro:
      "Every FTTH crew in Kenya ends up choosing between a fusion splicer, mechanical splices and fast connectors. The right answer depends on where in the network the joint sits, how many joints there are, and how much power budget the link can spare.",
    sections: [
      {
        heading: "How the three methods compare",
        paragraphs: [],
        table: {
          headers: ["Method", "Typical loss", "Tools needed", "Best for"],
          rows: [
            ["Fusion splice", "Under 0.1 dB, often a few hundredths", "Fiber fusion splicer, cleaver, strippers", "Feeder and distribution cables, closures, ODF pigtails"],
            ["Mechanical splice", "About 0.1 to 0.5 dB", "Cleaver and strippers", "Emergency repairs and temporary joints"],
            ["Fast (field-installable) connector", "About 0.3 to 0.5 dB", "Cleaver and strippers", "Terminating FTTH drops at the ATB or ONU"],
            ["Splice-on connector", "Close to a factory patch cord", "Fusion splicer with a connector holder", "Drop termination where loss and reliability matter"],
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
  },
  {
    slug: "gpon-olt-stick-guide",
    pillar: "Networking Gear & MikroTik",
    title: "GPON OLT Stick: When a Plug-In SFP+ OLT Beats a Full OLT",
    read: "6 min read",
    updated: "12 November 2026",
    answer:
      "An OLT stick is a one-port GPON OLT built into an SFP+ module that plugs into a switch or router, so a small ISP can light one building without a full OLT. HSGQ's version serves up to 32 ONUs over as far as 8 km. Past 32 subscribers or 8 km, a chassis OLT such as the 4-port HSGQ G04R is the better buy.",
    intro:
      "Small ISPs often need fibre to one building long before they can justify a rack-mounted OLT. The OLT stick fills that gap. Here is what HSGQ's version does, what it does not do, and when to step up to a full OLT.",
    sections: [
      {
        heading: "What an OLT stick is",
        paragraphs: [
          "A normal OLT is a rack-mounted box with several PON ports. An OLT stick shrinks one PON port into a module the size of an SFP transceiver. Plug it into a compatible SFP+ slot, connect a splitter, and it serves ONUs exactly like a port on a full OLT.",
        ],
      },
      {
        heading: "HSGQ GPON OLT stick: published specifications",
        paragraphs: [
          "These figures are from HSGQ's own product page for its GPON Stick OLT. Confirm the exact model and firmware with the technical desk before ordering.",
        ],
        table: {
          headers: ["Specification", "HSGQ GPON OLT stick"],
          rows: [
            ["PON type", "GPON only (not EPON or XGS-PON)"],
            ["PON ports", "1"],
            ["Optical class", "Class B+"],
            ["Split ratio and ONUs", "Up to 1:32; 16 or 32 ONUs depending on configuration"],
            ["Bandwidth", "2.488 Gbps down, 1.244 Gbps up"],
            ["Reach", "Up to 8 km on single-mode fibre"],
            ["Connector and form factor", "SC, in an SFP+ module; hot-swappable"],
            ["Management", "Web interface; ONU auto-registration; batch ONU upgrade of up to 5 devices"],
            ["Power", "Under 3 W"],
            ["Operating temperature", "-10 to 40 °C"],
          ],
        },
      },
      {
        heading: "What you need around it",
        paragraphs: [],
        points: [
          "A switch, router or firewall with an SFP+ slot that supports the stick. HSGQ describes it as working with compatible third-party devices, so test it in your host before a rollout.",
          "A router handling subscriber login and bandwidth plans, such as a MikroTik running PPPoE",
          "Splitters, fibre and closures to reach the homes",
          "GPON or XPON ONUs for each subscriber, such as the HSGQ X100 (KES 1,100) or the X100W3 with Wi-Fi (KES 1,800) on the ECA Networks store",
        ],
      },
      {
        heading: "Check the power budget first",
        paragraphs: [
          "Class B+ gives 28 dB between the stick and each ONU. A worked example for a single block on a 1:32 split:",
        ],
        table: {
          headers: ["Item", "Loss"],
          rows: [
            ["1:32 splitter", "About 17 dB"],
            ["3 km of fibre at about 0.35 dB/km", "About 1.1 dB"],
            ["4 connectors at about 0.3 dB", "About 1.2 dB"],
            ["6 fusion splices at about 0.05 dB", "About 0.3 dB"],
            ["Total, leaving about 8 dB of margin", "About 19.6 dB"],
          ],
        },
      },
      {
        heading: "OLT stick vs chassis OLT",
        paragraphs: [],
        table: {
          headers: ["", "HSGQ GPON OLT stick", "HSGQ G04R (4 ports)", "HSGQ G08R (8 ports)"],
          rows: [
            ["PON ports", "1", "4", "8"],
            ["Splitter networks (PON trees)", "1, up to 32 ONUs", "4", "8"],
            ["Price on the ECA store (Nov 2026)", "Ask the technical desk", "KES 75,000", "KES 120,000"],
            ["Best for", "One building, estate or pilot", "Small ISP growing past one area", "ISP serving several areas"],
          ],
        },
      },
      {
        heading: "Mind the heat",
        paragraphs: [
          "The stick is rated to 40 °C, and an SFP+ cage inside a closed cabinet can run hotter than the room. Install the host switch in a ventilated cabinet, leave the neighbouring slot empty if you can, and avoid sealed boxes in direct sun.",
        ],
      },
      {
        heading: "When to choose the stick, and when to grow out of it",
        paragraphs: [
          "Choose the stick to light a single apartment block, a gated estate, a campus building or a pilot area, or to add one PON tree to a site that already has a suitable switch. Move to a chassis OLT when you pass 32 subscribers on one tree, need more than one PON tree, need reach beyond 8 km, or want the fuller management of a dedicated OLT. For help sizing either, see our GPON OLT buying guide or ask the technical desk.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is an OLT stick?",
        a: "A one-port GPON OLT built into an SFP+ module. It plugs into a compatible switch or router and serves ONUs through a splitter, like one port of a full OLT.",
      },
      {
        q: "How many users can an OLT stick support?",
        a: "HSGQ's GPON OLT stick supports up to a 1:32 split, which is up to 32 ONUs, or 16 depending on configuration.",
      },
      {
        q: "Does the HSGQ OLT stick work with EPON ONUs?",
        a: "HSGQ describes it as GPON only. Use GPON or XPON ONUs that support GPON mode.",
      },
      {
        q: "Will it work in a MikroTik switch?",
        a: "HSGQ lists compatibility with suitable third-party switches and routers but does not name models. Ask the technical desk, and test in your exact switch before deploying.",
      },
    ],
  },
  {
    slug: "hsgq-access-point-fttr-wifi-6",
    pillar: "Networking Gear & MikroTik",
    title: "HSGQ Access Points: The F881 Wi-Fi 6 Ceiling AP and Fibre-to-the-Room (FTTR)",
    read: "6 min read",
    updated: "12 November 2026",
    answer:
      "HSGQ's access point, the HSGQ-F881, is an AX3000 Wi-Fi 6 ceiling AP that receives both data and power over fibre instead of Ethernet. It is built for fibre-to-the-room (FTTR) networks, fed from an HSGQ Power-over-Fibre router through hybrid optical-electric cable up to 300 m away, so it does not plug into an ordinary PoE switch. For a standard Ethernet network, a conventional PoE access point is the right choice.",
    intro:
      "Searching for an HSGQ access point usually means one of two things: Wi-Fi in a multi-room building that already runs on HSGQ fibre, or a cheap ceiling AP for a normal LAN. The F881 is excellent for the first and the wrong tool for the second.",
    sections: [
      {
        heading: "HSGQ-F881 at a glance",
        paragraphs: ["Figures from HSGQ's product page for the F881."],
        table: {
          headers: ["Specification", "HSGQ-F881"],
          rows: [
            ["Wi-Fi", "Wi-Fi 6, AX3000 dual band"],
            ["Wireless rates", "574 Mbps at 2.4 GHz, 2,402 Mbps at 5 GHz (160 MHz channels)"],
            ["Ethernet ports", "1 × gigabit, 1 × 2.5 gigabit"],
            ["Fibre side", "GPON and EPON, selected automatically"],
            ["Power", "Power over Fibre at 48 to 57 V, or a 12 V / 1.5 A DC adapter; under 12 W"],
            ["PoF distance", "Up to 300 m from the PoF router"],
            ["Management", "Through the OLT (OMCI), TR-069, local console or cloud; smart roaming"],
            ["Mounting", "Ceiling; 188 × 180 × 43 mm"],
            ["Operating temperature", "-10 to 50 °C"],
          ],
        },
      },
      {
        heading: "What fibre-to-the-room (FTTR) means",
        paragraphs: [
          "In a normal FTTH install, fibre stops at one ONU and Wi-Fi spreads from there, struggling through walls. FTTR carries fibre on to each room, where an AP like the F881 turns it into Wi-Fi and Ethernet. HSGQ's chain is OLT, then a central PoF router (such as the HSGQ-F32R), then optical-electric hybrid cable, then an F881 in each room.",
          "The hybrid cable carries both the fibre and the power, so each ceiling AP needs no socket of its own. Because every room gets its own fibre-fed AP, coverage and speed stay even across the building, and devices roam between rooms.",
        ],
      },
      {
        heading: "Where an HSGQ ceiling access point fits",
        paragraphs: [],
        points: [
          "Hotels, serviced apartments and hostels with one AP per room or corridor",
          "Apartment blocks where an ISP already runs HSGQ GPON",
          "Offices, clinics and schools where running Cat6 to every ceiling is hard",
          "New buildings designed with fibre to each floor from the start",
        ],
      },
      {
        heading: "What it is not: a standard PoE access point",
        paragraphs: [
          "HSGQ warns against assuming the F881 works with a standard PoE switch. It expects Power over Fibre from an HSGQ PoF router, or a local 12 V adapter. If your building is wired with Ethernet and a PoE switch, a conventional PoE access point will be simpler and cheaper.",
          "For Ethernet networks, the ECA Networks store stocks PoE access points including the TP-Link EAP225, Ubiquiti UniFi AP AC Lite and AC Pro, Ruijie RG-AP820-L and MikroTik wAP, plus Comfast outdoor Wi-Fi 7 APs.",
        ],
      },
      {
        heading: "HSGQ Wi-Fi without FTTR",
        paragraphs: [
          "For a single home on an HSGQ GPON network, the usual answer is an ONU with built-in Wi-Fi rather than a separate access point. The HSGQ X100W3 XPON ONU, with one gigabit port and 2.4 GHz Wi-Fi 4, is listed on the ECA Networks store at KES 1,800 (November 2026).",
        ],
      },
      {
        heading: "Planning an FTTR install",
        paragraphs: [
          "Count the rooms and corridors that need coverage, keep each AP within 300 m of the PoF router, and check that the optical power at each AP sits inside its receive range (-7 to -28 dBm on GPON). Plan the 2.5 gigabit port for a wired device such as a smart TV or a desk in each room. The technical desk can check a floor plan and size the PoF router, hybrid cable and APs together.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does HSGQ make Wi-Fi access points?",
        a: "Yes. HSGQ's ceiling access point is the HSGQ-F881, an AX3000 Wi-Fi 6 AP designed for fibre-to-the-room networks powered over fibre.",
      },
      {
        q: "Can I power the HSGQ F881 with a PoE switch?",
        a: "No. HSGQ advises against assuming standard PoE compatibility. Power it from an HSGQ PoF router over hybrid cable, or from a 12 V / 1.5 A DC adapter.",
      },
      {
        q: "What is FTTR?",
        a: "Fibre to the room: fibre runs past the main ONU to each room, where a fibre-fed access point provides Wi-Fi and Ethernet, giving even coverage across a building.",
      },
      {
        q: "Where can I buy HSGQ access points in Kenya?",
        a: "Ask the ECA Networks technical desk for current availability and pricing on HSGQ FTTR equipment, or a full quote for the PoF router, cable and access points together.",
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

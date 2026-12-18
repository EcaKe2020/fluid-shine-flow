import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "starlink-isp-backhaul",
  category: "starlink",
  title: "How to Set Up Starlink for Your ISP or Resale Business in Kenya",
  seoTitle: "Starlink for ISPs and Resellers in Kenya",
  answer:
    'Whether you can commercially resell a Starlink connection comes down to which plan tier you are on, not a general "is it legal" question. Starlink\'s Residential plan is generally not intended for commercial resale or network-sharing, while its Business-tier plans are built specifically for that use case.',
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "wireless",
  related: ["starlink-kenya-price", "how-to-start-isp-kenya", "router-power-backup-kenya"],
  redirectFrom: ["/guides/starlink-for-isp-business-kenya"],
} satisfies GuideMeta;

export const body = {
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
    {
      label: "Tech-ish Kenya: satellite licensing fees explained",
      href: "https://tech-ish.com/2026/04/13/kenya-satellite-licensing-fees-igss-2026/",
    },
    {
      label: "Communications Authority of Kenya",
      href: "https://www.ca.go.ke",
    },
  ],
} satisfies GuideBody;

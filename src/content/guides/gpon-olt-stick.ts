import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "gpon-olt-stick",
  category: "fibre",
  title: "GPON OLT Stick: When a Plug-In SFP+ OLT Beats a Full OLT",
  seoTitle: "GPON OLT Stick: HSGQ SFP+ OLT for Small ISPs",
  answer:
    "An OLT stick is a one-port GPON OLT built into an SFP+ module that plugs into a switch or router, so a small ISP can light one building without a full OLT. HSGQ's version serves up to 32 ONUs over as far as 8 km. Past 32 subscribers or 8 km, a chassis OLT such as the 4-port HSGQ G04R is the better buy.",
  read: "4 min read",
  published: "12 November 2026",
  updated: "12 November 2026",
  buyCategory: "hsgq",
  related: ["gpon-olt-sizing", "gpon-vs-gepon-kenya", "hsgq-wifi-6-access-point"],
  redirectFrom: ["/guides/gpon-olt-stick-guide"],
} satisfies GuideMeta;

export const body = {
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
          [
            "Management",
            "Web interface; ONU auto-registration; batch ONU upgrade of up to 5 devices",
          ],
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
          [
            "Price on the ECA store (Nov 2026)",
            "Ask the technical desk",
            "KES 75,000",
            "KES 120,000",
          ],
          [
            "Best for",
            "One building, estate or pilot",
            "Small ISP growing past one area",
            "ISP serving several areas",
          ],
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
} satisfies GuideBody;

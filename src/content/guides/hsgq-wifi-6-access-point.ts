import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "hsgq-wifi-6-access-point",
  category: "networking",
  title: "HSGQ Access Points: The F881 Wi-Fi 6 Ceiling AP and Fibre-to-the-Room (FTTR)",
  seoTitle: "HSGQ Access Point: F881 Wi-Fi 6 Ceiling AP (FTTR)",
  answer:
    "HSGQ's access point, the HSGQ-F881, is an AX3000 Wi-Fi 6 ceiling AP that receives both data and power over fibre instead of Ethernet. It is built for fibre-to-the-room (FTTR) networks, fed from an HSGQ Power-over-Fibre router through hybrid optical-electric cable up to 300 m away, so it does not plug into an ordinary PoE switch. For a standard Ethernet network, a conventional PoE access point is the right choice.",
  read: "4 min read",
  published: "12 November 2026",
  updated: "12 November 2026",
  buyCategory: "hsgq",
  related: ["gpon-olt-stick", "how-ftth-works-kenya", "best-router-50-users-kenya"],
  redirectFrom: ["/guides/hsgq-access-point-fttr-wifi-6"],
} satisfies GuideMeta;

export const body = {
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
} satisfies GuideBody;

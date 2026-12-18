import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "cctv-buying-guide-kenya",
  category: "security",
  title: "CCTV System Buying Guide: Analogue vs IP, DVR vs NVR",
  seoTitle: "CCTV Buying Guide: Analogue vs IP, DVR vs NVR",
  answer:
    "The core CCTV decision is analogue vs IP cameras paired with a DVR or NVR recorder. IP/NVR systems cost more upfront but deliver sharper footage and easier remote viewing, while analogue/DVR systems remain a solid, simpler choice for straightforward coverage needs.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "security",
  related: ["nvr-storage-sizing", "poe-power-budget", "router-power-backup-kenya"],
  redirectFrom: ["/guides/cctv-buying-guide-kenya"],
} satisfies GuideMeta;

export const body = {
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
          [
            "Best for",
            "Straightforward coverage, tighter budgets",
            "Higher-resolution needs, network-integrated setups",
          ],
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
} satisfies GuideBody;

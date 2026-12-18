import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "poe-power-budget",
  category: "cabling",
  title: "PoE power budget: sizing a switch so every camera stays powered",
  seoTitle: "PoE Power Budget: How to Size a PoE Switch in Kenya",
  keyword: "PoE power budget",
  description:
    "PoE power budget for Kenyan sites: total each camera and access point's maximum watts, add 20% headroom, then check port class. Worked example with 20 devices.",
  answer:
    "Add up the maximum wattage of every camera, access point and phone the switch will power, add at least 20 percent headroom, and choose a switch whose total PoE budget is above that figure. Then check each port supports the device's class: 802.3af supplies 15.4 W, 802.3at 30 W and 802.3bt up to 90 W.",
  read: "6 min read",
  published: "21 September 2026",
  updated: "18 December 2026",
  buyCategory: "structuredCabling",
  related: [
    "cat6-vs-cat6a-kenya",
    "90-metre-cabinet-rule",
    "nvr-storage-sizing",
    "router-power-backup-kenya",
  ],
  redirectFrom: ["/guides/sizing-poe-budget", "/insights/sizing-poe-budget"],
  qa: "strict",
} satisfies GuideMeta;

export const body = {
  intro:
    "Port count tells you how many devices a switch can connect. The PoE budget tells you whether they all stay powered when every camera switches on its infrared at night and every access point is busy. Undersize it and cameras drop out or reboot under load.",
  sections: [
    {
      heading: "PoE standards compared",
      paragraphs: [
        "Every PoE device declares a type and a power class. The switch port must support that type, and the switch's total budget must cover every device at once. The figures below are set by the IEEE 802.3 standards.",
        "Datasheets quote what the device draws. The switch also supplies what the cable loses, up to the gap between the two power columns on a full 100 metre run. The 20 percent headroom in this guide covers that loss.",
      ],
      table: {
        caption: "IEEE PoE types: power per switch port and the minimum guaranteed at the device",
        headers: [
          "Standard",
          "Common name",
          "Per switch port",
          "Guaranteed at the device",
          "Typical loads",
        ],
        rows: [
          ["IEEE 802.3af (Type 1)", "PoE", "15.4 W", "12.95 W", "Fixed cameras, IP phones"],
          ["IEEE 802.3at (Type 2)", "PoE+", "30 W", "25.5 W", "PTZ cameras, Wi-Fi 6 access points"],
          [
            "IEEE 802.3bt (Type 3)",
            "PoE++",
            "60 W",
            "51 W",
            "Multi-radio access points, larger PTZ cameras",
          ],
          ["IEEE 802.3bt (Type 4)", "PoE++", "90 W", "71.3 W", "Digital signage, PoE lighting"],
        ],
      },
    },
    {
      heading: "Use maximum draw, not typical draw",
      paragraphs: [
        "Read the maximum power figure on each camera or access point datasheet, not the typical one. Infrared illuminators switch on at night, PTZ motors draw extra while moving, and access points draw most when every radio is busy. A budget built on typical figures fails after dark.",
      ],
      points: [
        "Total every device at its datasheet maximum",
        "Add at least 20 percent headroom for cable loss and growth",
        "Check the per-port limit as well as the total budget",
        "Confirm whether each device needs 802.3af, 802.3at or 802.3bt",
      ],
    },
    {
      heading: "Check per-port limits and how the switch allocates power",
      paragraphs: [
        "A switch's total budget is rarely enough to give every port its maximum. Supplying 30 W on all 24 ports of a 24-port switch would take 720 W, so read the total budget and the per-port limit separately.",
        "Ports can differ on the same switch. D-Link lists the DGS-1210-28P with a 193 W budget, but in its PoE switch catalogue only ports 1 to 4 supply up to 30 W; ports 5 to 24 stop at 15.4 W. The DGS-1210-28MP has a 370 W budget, with all 24 copper ports listed as 802.3af/at.",
        "Some switches reserve each device's full class power instead of measuring what it draws, so a Class 4 device ties up 30 W of budget even when it uses 12 W. Check the switch's allocation setting, or budget at the class figure.",
      ],
    },
    {
      heading: "Worked example: an Eldoret school with 16 cameras and 4 access points",
      kind: "worked-example",
      paragraphs: [
        "The devices and wattages below are example inputs, not a real site or specific models. Replace them with the maximum draw on your own datasheets; the method stays the same.",
      ],
      table: {
        caption: "Example inputs: maximum draw from each device's datasheet",
        headers: ["Device", "Quantity", "Maximum draw each", "Subtotal"],
        rows: [
          ["Fixed IR camera, 802.3af", "14", "7 W", "98 W"],
          ["PTZ camera, 802.3at", "2", "25.5 W", "51 W"],
          ["Wi-Fi 6 access point, 802.3at", "4", "18 W", "72 W"],
          ["Total", "20", "—", "221 W"],
        ],
      },
      ordered: true,
      points: [
        "Total the maximum draw: 98 + 51 + 72 = 221 W.",
        "Add 20 percent headroom: 221 × 1.2 = 265 W. The switch's total PoE budget must be above this.",
        "Check the budget: a 193 W switch such as the DGS-1210-28P falls short. The DGS-1210-28MP's 370 W clears the 265 W target with about 105 W to spare.",
        "Check the ports: six devices need 802.3at. The DGS-1210-28P has only four 30 W ports, so it fails twice. On the DGS-1210-28MP, confirm each port you use supplies 30 W.",
        "Check the cable: keep every permanent link within 90 metres of the cabinet, as the [90 metre rule](/guides/cabling/90-metre-cabinet-rule/) explains, on solid copper Cat6.",
        "Check backup power: suppose the switch draws 260 W from the wall at this load (take the real figure from its datasheet). A 1 kWh power station with a 500 W output covers it for roughly three hours: 1,000 Wh × 0.85 for inverter losses ÷ 260 W ≈ 3.3 hours.",
        "Price it: the DGS-1210-28MP is {{POE_SWITCH_DLINK_28P}} and a 1 kWh, 500 W power station is {{POWER_STATION_1KWH}} on the ECA Networks store. For the full device list, send it to the technical desk for a quotation.",
      ],
    },
    {
      heading: "Plan for the cable run",
      paragraphs: [
        "PoE power travels over the same copper pairs as data, and some of it is lost as heat on the way. Long runs, poor terminations and thin conductors all lower the voltage that reaches the camera. Keep permanent links within 90 metres and use solid copper cable where power delivery matters.",
        "Avoid copper-clad aluminium (CCA) cable for PoE. Its conductors have higher resistance than solid copper, so more power turns into heat, and it does not meet the TIA-568 category cable standard. In large bundles carrying 802.3bt power the cables warm up further, and heavier-gauge cable, often Cat6A, runs cooler. The [Cat6 vs Cat6A guide](/guides/cabling/cat6-vs-cat6a-kenya/) covers when that upgrade pays.",
      ],
    },
    {
      heading: "Keep cameras recording through power cuts",
      paragraphs: [
        "A PoE switch powers every camera and access point from one plug, so it is the one place where backup power protects the whole system. Size the backup from the switch's maximum power consumption on its datasheet, not its PoE budget: the switch also powers itself and loses some energy in its power supply.",
        "The recorder needs backup too, or the cameras stay up with nothing recording. The [backup power guide](/guides/networking/router-power-backup-kenya/) covers UPS runtime, and [NVR storage sizing](/guides/security/nvr-storage-sizing/) covers the recorder.",
      ],
    },
    {
      heading: "PoE switch checklist before you order",
      kind: "checklist",
      paragraphs: ["Tick every line before you send the order or the BOM."],
      points: [
        "Every device's maximum draw comes from its datasheet",
        "Total plus at least 20 percent headroom is below the switch's PoE budget",
        "Every port in use supports the device's type: 802.3af, 802.3at or 802.3bt",
        "You know whether the switch reserves power by class or measures actual draw",
        "Every permanent link is 90 metres or less, on solid copper cable, not CCA",
        "Spare ports and spare budget are left for cameras added later",
        "Backup power covers the switch's wall draw and the recorder",
      ],
    },
  ],
  faqs: [
    {
      q: "What's the difference between 802.3af, 802.3at and 802.3bt?",
      a: "802.3af supplies 15.4 W per switch port, 802.3at (PoE+) 30 W, and 802.3bt 60 W (Type 3) or 90 W (Type 4). The device receives a little less because the cable loses some: 12.95 W, 25.5 W, 51 W and 71.3 W. The device's datasheet says which type it needs.",
    },
    {
      q: "Can a switch's total PoE budget be lower than its per-port maximum times port count?",
      a: "Yes, and it usually is. Supplying 30 W on all 24 ports of a 24-port switch would take 720 W; the D-Link DGS-1210-28MP has 370 W. That is why the total budget matters as much as the per-port figure.",
    },
    {
      q: "How much headroom should a PoE budget have?",
      a: "At least 20 percent above the total maximum draw. It covers power lost in the cable, cameras added later, and switches that reserve a device's full class power instead of what it actually draws.",
    },
    {
      q: "Does cable length affect PoE?",
      a: "Yes. Power is lost as heat in the copper, so longer runs deliver less to the device. The PoE standards allow for a 100 metre channel of compliant copper cable. Keep permanent links within 90 metres and avoid copper-clad aluminium (CCA) cable.",
    },
    {
      q: "Can a PoE switch run from a power station or UPS during load shedding?",
      a: "Yes, if the backup's output rating is above the switch's maximum wall draw and its battery holds enough energy for the hours you need. Size it from the maximum power consumption on the switch datasheet, which is higher than the PoE budget.",
    },
  ],
  citations: [
    {
      label: "D-Link: DGS-1210-28MP product page (370 W PoE budget)",
      href: "https://www.dlink.com/en/products/dgs-1210-28mp-28-port-gigabit-smart-managed-poe-switch",
    },
    {
      label: "D-Link: DGS-1210-28P product page (193 W PoE budget)",
      href: "https://www.dlink.com/en/products/dgs-1210-28p-28-port-gigabit-smart-managed-poe-switch",
    },
    {
      label: "D-Link: PoE switch catalogue, 2023 (per-port limits)",
      href: "https://eu.dlink.com/es/es/-/media/files/es/catalogos/dlinkpoeswitches2023.pdf",
    },
    {
      label: "Ethernet Alliance: overview of IEEE 802.3bt",
      href: "https://ethernetalliance.org/wp-content/uploads/2019/12/WP_EA_Overview8023bt_V2p1_FINAL.pdf",
    },
    {
      label: "Microchip: PoE standards, Type 1 to Type 4",
      href: "https://developerhelp.microchip.com/xwiki/bin/view/applications/ethernet/poe/standards/",
    },
  ],
} satisfies GuideBody;

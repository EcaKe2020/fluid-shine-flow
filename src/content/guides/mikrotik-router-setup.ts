import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "mikrotik-router-setup",
  category: "networking",
  title: "MikroTik Router Configuration for Small Business: Step-by-Step Setup Guide (2026)",
  seoTitle: "MikroTik Router Setup for Small Business (2026)",
  answer:
    "Setting up a MikroTik router for a small office takes five core steps: connect and reset to defaults, configure the WAN connection, set up LAN and Wi-Fi, secure the admin login, then apply basic firewall rules.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "wireless",
  related: ["best-router-50-users-kenya", "router-power-backup-kenya", "wisp-equipment-list-kenya"],
  redirectFrom: ["/guides/mikrotik-router-setup-guide"],
} satisfies GuideMeta;

export const body = {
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
      paragraphs: ["Configure the internet-facing interface based on what your ISP provides:"],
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
} satisfies GuideBody;

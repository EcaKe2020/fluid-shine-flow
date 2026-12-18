import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "how-ftth-works-kenya",
  category: "fibre",
  title: "How FTTH Works in Kenya: A Plain-English Guide to Fibre-to-the-Home",
  seoTitle: "How FTTH Works in Kenya: Fibre-to-the-Home Guide",
  answer:
    "FTTH (Fibre-to-the-Home) in Kenya works by running fibre cable from an ISP's OLT (Optical Line Terminal) through a splitter network to an ONT box installed at the customer's premises, which converts light signals into a usable internet connection.",
  read: "3 min read",
  published: "21 September 2026",
  updated: "21 September 2026",
  buyCategory: "fibreOptics",
  related: ["gpon-vs-gepon-kenya", "gpon-olt-sizing", "fiber-optic-cable-buying-guide"],
  redirectFrom: ["/guides/how-ftth-works-kenya"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Most of what feels like magic in an FTTH connection is five plain steps between the exchange and the wall of the building being served.",
  sections: [
    {
      heading: "The journey of your internet: OLT to ONT",
      paragraphs: [],
      points: [
        "OLT (Optical Line Terminal): sits at the ISP's exchange or point of presence, the origin of the fibre signal",
        "Distribution fibre: runs from the OLT toward the neighbourhood or building being served",
        "Splitter: divides one fibre strand's signal to serve multiple customers",
        "Drop cable: the final short run from the splitter to the customer's premises, typically ADSS for aerial delivery",
        "ONT (Optical Network Terminal): the box on the customer's wall that converts the optical signal into a usable Ethernet or Wi-Fi connection",
      ],
      ordered: true,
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
} satisfies GuideBody;

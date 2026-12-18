import { createFileRoute, Link } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle, Phone, Truck } from "lucide-react";
import mombasaShop from "@/assets/mombasa-shop.webp";
import { COMPANY, LOCATIONS } from "@/lib/eca";
import { FaqList } from "@/components/site/Faq";
import {
  CtaBand,
  Eyebrow,
  Heading,
  Lead,
  Panel,
  Reveal,
  Section,
  Content,
} from "@/components/site/primitives";
import { PageSchema } from "@/components/site/PageSchema";
import { pageUrl } from "@/lib/seo";

const MOMBASA = LOCATIONS.find((l) => l.city === "Mombasa")!;

export const Route = createFileRoute("/locations/mombasa")({
  head: () => ({
    meta: [
      { title: "Fibre & Networking Supplier in Mombasa | ECA Networks" },
      {
        name: "description",
        content:
          "ECA Networks' Mombasa counter on Meru Road, near Fantasy Restaurant, holds fibre, networking and CCTV stock for installers, ISPs and businesses at the coast.",
      },
      { property: "og:title", content: "Fibre & Networking Supplier in Mombasa | ECA Networks" },
      {
        property: "og:description",
        content:
          "A coast counter for installers, ISPs and businesses in Mombasa and the coast counties.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl(`/locations/mombasa`) }],
  }),
  component: MombasaLocation,
});

const FAQS = [
  {
    q: "Does the Mombasa branch hold stock?",
    a: `Yes. The Meru Road counter holds stock for walk-in sales and collection. To be sure a particular part is on the Mombasa shelf before you travel, call or WhatsApp ${MOMBASA.phone}; anything that isn't can be sent from Nairobi.`,
  },
  {
    q: "Where exactly is the Mombasa counter?",
    a: `On Meru Road in Mombasa, close to Fantasy Restaurant, under a large ECA sign. The directions link opens Meru Road in Google Maps, and ${MOMBASA.phone} can guide you in.`,
  },
  {
    q: "When is the Mombasa counter open?",
    a: `${MOMBASA.hours}.`,
  },
  {
    q: "Do you deliver to Kilifi, Kwale, Lamu and the rest of the coast?",
    a: "Yes. Orders go by courier to every county in Kenya, including Kilifi, Kwale, Lamu, Taita-Taveta and Tana River, or you can collect from the Meru Road counter.",
  },
  {
    q: "Can Mombasa customers get bulk or trade pricing?",
    a: "Yes. Bulk and trade pricing work the same way whichever branch fulfils the order.",
  },
];

/** What changes when a network is built near the sea, each with the guide that goes deeper. */
const COAST_POINTS = [
  {
    title: "Salt air corrodes steel",
    body: "Close to the sea, salt in the air corrodes plain and zinc-plated steel. Use stainless steel brackets, clamps and fasteners on outdoor runs, and check outdoor hardware for rust at every service visit.",
    guide: { category: "fibre", slug: "adss-span-rating", label: "Choosing an ADSS span rating" },
  },
  {
    title: "Outdoor cable for outdoor runs",
    body: "Aerial and duct runs need outdoor cable with a UV-stable jacket and water blocking. Indoor cable strung outside breaks down in sun and damp.",
    guide: {
      category: "fibre",
      slug: "fiber-optic-cable-buying-guide",
      label: "Fibre optic cable buying guide",
    },
  },
  {
    title: "Seal every outdoor joint",
    body: "Put outdoor switches, splices and power supplies in sealed, IP-rated enclosures, leave a drip loop on every cable, and fit surge protection where outdoor Ethernet or radio cables enter a building.",
    guide: {
      category: "fibre",
      slug: "fibre-installation-consumables",
      label: "Consumables that stall installations",
    },
  },
  {
    title: "Heat shortens battery life",
    body: "Coastal heat and humidity push equipment towards its temperature limits and wear batteries out sooner. Ventilate cabinets, keep batteries out of direct sun, and size backup for the real load.",
    guide: {
      category: "networking",
      slug: "router-power-backup-kenya",
      label: "Power backup for networking gear",
    },
  },
] as const;

function MombasaLocation() {
  return (
    <>
      <PageSchema
        name="Mombasa counter"
        path="/locations/mombasa"
        aboutId={`${pageUrl(`/`)}#mombasa`}
        description="Mombasa counter of ECA Networks: address, opening hours, phone and stock for fibre, networking and CCTV equipment."
      />

      <Section className="pt-20 sm:pt-32">
        <Content>
          <Reveal>
            <Eyebrow>Mombasa</Eyebrow>
            <Heading as="h1">Networking equipment supplier in Mombasa</Heading>
            <Lead className="mt-5 max-w-2xl">
              {COMPANY.short}' coast branch on {MOMBASA.address}, holds stock for installers, ISPs
              and businesses in Mombasa and the coast counties, with the same technical desk behind
              every order.
            </Lead>
          </Reveal>

          <Reveal>
            {/* Cropped to the sign from a street photo, leaving out passers-by and parked cars */}
            <img
              src={mombasaShop}
              alt="ECA sign above the Mombasa branch on Meru Road, reading ICT, CCTV, IoT, Electricals"
              className="mt-10 w-full max-w-xl rounded bg-muted object-cover"
              width={960}
              height={456}
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <Panel className="p-6">
              <MapPin className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Address</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {MOMBASA.address}, Mombasa.{" "}
                <a
                  href={MOMBASA.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-primary hover:underline"
                >
                  Directions ↗
                </a>
              </p>
            </Panel>
            <Panel className="p-6">
              <Clock className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Hours</p>
              <p className="mt-1 text-sm text-muted-foreground">{MOMBASA.hours}</p>
            </Panel>
            <Panel className="p-6">
              <Truck className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Delivery</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Collection at the counter, and courier delivery to all six coast counties and the
                rest of Kenya.
              </p>
            </Panel>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <Phone className="size-4 text-primary" />
              <a href={MOMBASA.phoneHref} className="hover:text-primary">
                {MOMBASA.phone}
              </a>
            </span>
            <span className="flex items-center gap-2">
              <MessageCircle className="size-4 text-primary" />
              <a
                href={MOMBASA.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary"
              >
                WhatsApp the Mombasa counter
              </a>
            </span>
          </div>
        </Content>
      </Section>

      <Section className="py-16">
        <Content>
          <Reveal>
            <Eyebrow>Building at the coast</Eyebrow>
            <Heading className="mt-2 max-w-2xl">
              What changes when the network is near the sea
            </Heading>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {COAST_POINTS.map((point) => (
              <Panel key={point.title} className="p-6">
                <h3 className="text-base font-bold text-foreground">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.body}</p>
                <Link
                  to="/guides/$category/$slug/"
                  params={{ category: point.guide.category, slug: point.guide.slug }}
                  className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
                >
                  {point.guide.label} →
                </Link>
              </Panel>
            ))}
          </div>
        </Content>
      </Section>

      <Section className="py-16 bg-muted/20">
        <Content>
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              FAQ
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground">Mombasa, answered</p>
          </div>
          <div className="max-w-3xl">
            <FaqList items={FAQS} />
          </div>
        </Content>
      </Section>

      <CtaBand
        title="Building or maintaining a network at the coast?"
        body="Send the part list or site notes. The technical desk checks the specification, confirms what is on the Mombasa shelf and returns a quotation procurement can file."
      />
    </>
  );
}

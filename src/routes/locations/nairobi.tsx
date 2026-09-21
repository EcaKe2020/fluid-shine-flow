import { createFileRoute } from "@tanstack/react-router";
import { Clock, MapPin, Phone, Truck } from "lucide-react";
import { COMPANY, LOCATIONS, SITE_URL } from "@/lib/eca";
import { FaqList } from "@/components/site/Faq";
import {
  CtaBand,
  Eyebrow,
  Heading,
  Jsonld,
  Lead,
  Panel,
  Reveal,
  Section,
  Content,
} from "@/components/site/primitives";

const NAIROBI = LOCATIONS.find((l) => l.city === "Nairobi")!;

export const Route = createFileRoute("/locations/nairobi")({
  head: () => ({
    meta: [
      { title: "Networking & Fibre Equipment Supplier in Nairobi | ECA Networks" },
      {
        name: "description",
        content:
          "ECA Networks' Nairobi counter at Gaberone Plaza, Moi Avenue supplies fibre, networking, CCTV and power backup equipment with same-day dispatch across the city.",
      },
      { property: "og:title", content: "Networking & Fibre Equipment Supplier in Nairobi | ECA Networks" },
      {
        property: "og:description",
        content: "Walk-in counter, technical desk and same-day dispatch in Nairobi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/locations/nairobi` }],
  }),
  component: NairobiLocation,
});

const FAQS = [
  {
    q: "Can I walk in and buy without ordering online first?",
    a: "Yes. The Gaberone Plaza counter serves walk-in customers during business hours, with stock on the shelf for common fibre, networking and cabling items.",
  },
  {
    q: "How fast can I get equipment delivered within Nairobi?",
    a: "Orders confirmed before 2:00 PM typically leave the same working day for Nairobi addresses, depending on stock and delivery route.",
  },
  {
    q: "Do you stock enough for bulk ISP or contractor orders in Nairobi?",
    a: "Yes. With 5,000+ products held across Nairobi and Eldoret, most bulk and recurring orders are fulfilled directly from Nairobi stock, with freight quoted for reel and cabinet sized consignments.",
  },
  {
    q: "Is the Nairobi counter the head office?",
    a: `Yes. ${COMPANY.name}'s head office and main counter is at ${NAIROBI.address}, Moi Avenue, Nairobi.`,
  },
];

function NairobiLocation() {
  return (
    <>
      <Jsonld
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: `${COMPANY.short} Nairobi`,
          url: `${SITE_URL}/locations/nairobi`,
          telephone: NAIROBI.phone,
          email: COMPANY.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: NAIROBI.address,
            addressLocality: "Nairobi",
            addressCountry: "KE",
          },
          openingHours: "Mo-Fr 08:00-17:00, Sa 09:00-13:00",
          hasMap: NAIROBI.maps,
        }}
      />

      <Section className="pt-20 sm:pt-32">
        <Content>
          <Reveal>
            <Eyebrow>Nairobi</Eyebrow>
            <Heading as="h1">Networking equipment supplier in Nairobi</Heading>
            <Lead className="mt-5 max-w-2xl">
              {COMPANY.short} is headquartered at {NAIROBI.address} on Moi Avenue, offering
              walk-in counter access, same-area dispatch and the full showroom stock of fibre,
              networking, security and power equipment.
            </Lead>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <Panel className="p-6">
              <MapPin className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Address</p>
              <p className="mt-1 text-sm text-muted-foreground">{NAIROBI.address}, Moi Avenue</p>
            </Panel>
            <Panel className="p-6">
              <Clock className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Hours</p>
              <p className="mt-1 text-sm text-muted-foreground">{NAIROBI.hours}</p>
            </Panel>
            <Panel className="p-6">
              <Truck className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Delivery</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Same-day dispatch for most Nairobi addresses on orders confirmed before 2:00 PM.
              </p>
            </Panel>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="size-4 text-primary" />
            <a href={NAIROBI.phoneHref} className="hover:text-primary">{NAIROBI.phone}</a>
          </div>
        </Content>
      </Section>

      <Section className="py-16 bg-muted/20">
        <Content>
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">FAQ</h2>
            <p className="mt-4 text-3xl font-bold text-foreground">Nairobi, answered</p>
          </div>
          <div className="max-w-3xl">
            <FaqList items={FAQS} />
          </div>
        </Content>
      </Section>

      <CtaBand
        title="Need something picked up from Nairobi today?"
        body="Send the part list or quantities and the technical desk confirms stock before you make the trip to Gaberone Plaza."
      />
    </>
  );
}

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

const ELDORET = LOCATIONS.find((l) => l.city === "Eldoret")!;

export const Route = createFileRoute("/locations/eldoret")({
  head: () => ({
    meta: [
      { title: "Networking & Fibre Equipment Supplier in Eldoret | ECA Networks" },
      {
        name: "description",
        content:
          "ECA Networks' Eldoret branch at Veecam House supplies fibre, networking, CCTV and power backup equipment to the Rift Valley region.",
      },
      { property: "og:title", content: "Networking & Fibre Equipment Supplier in Eldoret | ECA Networks" },
      {
        property: "og:description",
        content: "A Rift Valley counter and technical desk, stocked for ISPs and installers working the western corridor.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/locations/eldoret` }],
  }),
  component: EldoretLocation,
});

const FAQS = [
  {
    q: "Does the Eldoret branch stock the same range as Nairobi?",
    a: "Core fast-moving categories such as fibre cable, MikroTik hardware and PoE switching are stocked locally in Eldoret; larger or specialised orders can be transferred from Nairobi with minimal delay.",
  },
  {
    q: "Do you deliver to towns near Eldoret?",
    a: "Yes. The Eldoret branch serves the wider Rift Valley corridor directly, without waiting on shipments from Nairobi.",
  },
  {
    q: "Can Eldoret customers request a bulk quote?",
    a: "Yes. Bulk and trade pricing work the same way regardless of which branch fulfils the order.",
  },
  {
    q: "Is there a showroom I can visit in Eldoret?",
    a: `Yes. The ${ELDORET.address} branch is open to walk-in customers during business hours.`,
  },
];

function EldoretLocation() {
  return (
    <>
      <Jsonld
        data={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: `${COMPANY.short} Eldoret`,
          url: `${SITE_URL}/locations/eldoret`,
          telephone: ELDORET.phone,
          email: COMPANY.email,
          address: {
            "@type": "PostalAddress",
            streetAddress: ELDORET.address,
            addressLocality: "Eldoret",
            addressCountry: "KE",
          },
          openingHours: "Mo-Fr 08:00-17:00",
          hasMap: ELDORET.maps,
        }}
      />

      <Section className="pt-20 sm:pt-32">
        <Content>
          <Reveal>
            <Eyebrow>Eldoret</Eyebrow>
            <Heading as="h1">Networking equipment supplier in Eldoret</Heading>
            <Lead className="mt-5 max-w-2xl">
              {COMPANY.short}'s Rift Valley branch at {ELDORET.address} cuts delivery time for
              customers who would otherwise wait on shipments from Nairobi, with the same
              technical desk backing every order.
            </Lead>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            <Panel className="p-6">
              <MapPin className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Address</p>
              <p className="mt-1 text-sm text-muted-foreground">{ELDORET.address}</p>
            </Panel>
            <Panel className="p-6">
              <Clock className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Hours</p>
              <p className="mt-1 text-sm text-muted-foreground">{ELDORET.hours}</p>
            </Panel>
            <Panel className="p-6">
              <Truck className="size-5 text-primary" />
              <p className="mt-4 text-sm font-bold text-foreground">Delivery</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Direct dispatch to Uasin Gishu, Nandi, Trans Nzoia and the wider Rift Valley.
              </p>
            </Panel>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="size-4 text-primary" />
            <a href={ELDORET.phoneHref} className="hover:text-primary">{ELDORET.phone}</a>
          </div>
        </Content>
      </Section>

      <Section className="py-16 bg-muted/20">
        <Content>
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">FAQ</h2>
            <p className="mt-4 text-3xl font-bold text-foreground">Eldoret, answered</p>
          </div>
          <div className="max-w-3xl">
            <FaqList items={FAQS} />
          </div>
        </Content>
      </Section>

      <CtaBand
        title="Building or maintaining a network in the Rift Valley?"
        body="Send the part list or site notes to the Eldoret desk and get a quotation without waiting on a Nairobi shipment."
      />
    </>
  );
}

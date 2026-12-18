import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, FileCheck2, ShieldCheck, Mail, Globe2, UserRound } from "lucide-react";

import padlock from "@/assets/about2.webp";
import deskRouter from "@/assets/about3.webp";
import handRouter from "@/assets/about6.webp";
import aerial from "@/assets/aerial.jpg";
import logistics from "@/assets/logistics.jpg";
import tanzaniaShop from "@/assets/tanzania-shop.jpg";

import { BRANDS, CAREERS, CERTIFICATIONS, COMPANY, STATS, TZ_URL } from "@/lib/eca";
import { CtaBand, Section, Content } from "@/components/site/primitives";
import { FaqList } from "@/components/site/Faq";
import { PageSchema } from "@/components/site/PageSchema";
import { pageUrl } from "@/lib/seo";

const ABOUT_FAQS = [
  {
    q: "Where is ECA Networks located?",
    a: "The head office and main counter is at Gaberone Plaza, 1st Floor, Shop F14 in Nairobi. Branches at Veecam House, Ground Floor, Shop 5 in Eldoret and on Meru Road, near Fantasy Restaurant, in Mombasa serve the Rift Valley and the coast. Nairobi and Mombasa open Monday to Friday, 8:00 AM to 5:00 PM, and Saturday, 9:00 AM to 1:00 PM; Eldoret opens Monday to Friday, 8:00 AM to 5:00 PM (East Africa Time).",
  },
  {
    q: "Is the equipment genuine and does it carry a warranty in Kenya?",
    a: "Yes. Stock comes through the brand supply chain and warranty claims are assessed in Nairobi under the manufacturer terms, so a faulty unit is checked here instead of being freighted abroad by the buyer.",
  },
  {
    q: "Which brands does ECA Networks stock?",
    a: "MikroTik, Ubiquiti, TP-Link, Hikvision, Dahua, HSGQ, Yealink and Starlink hardware, plus fibre cable, closures, patch panels and splicing consumables held in quantity.",
  },
  {
    q: "How fast do you deliver in Nairobi and upcountry?",
    a: "Orders confirmed before 2:00 PM leave the same working day in Nairobi. Upcountry consignments ship by courier to all 47 counties, usually landing the next working day on main routes.",
  },
  {
    q: "Do you supply documentation for tenders?",
    a: "Yes. Quotations, delivery notes and invoices carry the company registration and KRA PIN, and the desk assembles datasheets and warranty statements in the format county and institutional tenders ask for.",
  },
] as const;

const SALES_TEAM = [
  { name: "Sarafina", title: "Sales Executive" },
  { name: "Kevin Maingi", title: "Sales Executive" },
  { name: "Stella", title: "Sales Executive" },
  { name: "Ann Murage", title: "Sales Executive" },
  { name: "Tanzania", title: "Sales Executive" },
] as const;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About ECA Networks | Networking Supplier in Nairobi, Kenya" },
      {
        name: "description",
        content:
          "Nairobi supplier of genuine networking equipment for ISPs, contractors, SMEs and county projects across Kenya since 2020: brands we stock, warranty and team.",
      },
      {
        property: "og:title",
        content: "About ECA Networks | Networking Supplier in Nairobi, Kenya",
      },
      {
        property: "og:description",
        content:
          "A Nairobi counter run by engineers. Genuine stock, local warranty and quotations procurement can file, serving Kenya since 2020.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl(`/about`) },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl(`/about`) }],
  }),
  component: About,
});

const PRINCIPLES = [
  {
    num: "01",
    title: "Specify it right the first time",
    body: "A quotation is a technical document. If the cable grade, span rating or power budget does not add up, we say so before it ships rather than after it fails on site.",
    bullets: [
      "DB loss budget & span rating verification",
      "Single-mode (OS2) & Multimode (OM3/OM4) specification checks",
      "Power budget calculation support before billing",
    ],
  },
  {
    num: "02",
    title: "Hold depth, not just breadth",
    body: "A catalogue is easy. Keeping reels, connectors and consumables in quantity so a rollout can continue on a Friday afternoon is the harder and more useful thing.",
    bullets: [
      "Bulk ADSS, GYTA & FTTH drop cable reels ready in Embakasi",
      "High-density patch panels, ODFs & splice closures on floor",
      "Same-day dispatch for Nairobi and regional transit points",
    ],
  },
  {
    num: "03",
    title: "Publish what we can verify",
    body: "Figures, brand support and delivery promises stated here are the ones the team can stand behind on a call. Anything still being confirmed is left out.",
    bullets: [
      "Genuine stock sourced through the brand supply chain",
      "Transparent batch numbers and KRA / import documentation",
      "Guaranteed local warranty and replacement support",
    ],
  },
  {
    num: "04",
    title: "Keep two doors open",
    body: "Straightforward orders belong on the online store where pricing is published. Project work belongs with a human who reads the drawing.",
    bullets: [
      "Instant online pricing for off-the-shelf consumables",
      "Dedicated technical desk for complex tender BOM reviews",
      "Direct WhatsApp and phone counter support in Nairobi, Eldoret & Mombasa",
    ],
  },
];

function About() {
  return (
    <>
      <PageSchema name="About ECA Networks" path="/about" type="AboutPage" description="Nairobi supplier of genuine networking equipment for ISPs, contractors, SMEs and county projects across Kenya since 2020: brands we stock, warranty and team." />
      <Section className="pt-20 sm:pt-32 pb-12">
        <Content>
          {/* High-End Editorial Hero Layout */}
          <div className="mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">
              Nairobi Central Supply Operation
            </p>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
              <div className="lg:col-span-7">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                  A supply desk built for people who install networks for a living.
                </h1>
              </div>
              <div className="lg:col-span-5 lg:pt-4">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {COMPANY.name} is a Nairobi based supplier of genuine networking equipment,
                  serving ISPs, contractors, SMEs, schools and county projects across Kenya since{" "}
                  {COMPANY.founded}. The counter at Gaberone Plaza, the store and the technical desk
                  sit together, so a corrected bill of materials turns into a packed consignment the
                  same day. Counters in Eldoret and Mombasa cover the Rift Valley corridor and the coast. Across the
                  border, our sister company{" "}
                  <a
                    href={TZ_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-foreground underline decoration-primary/40 underline-offset-2 hover:text-primary"
                  >
                    E.A. Networks Ltd
                  </a>{" "}
                  runs a dedicated store for Dar es Salaam and the rest of Tanzania.
                </p>
              </div>
            </div>
          </div>

          {/* Photo grid: real fieldwork and counter photography, no stock filler */}
          <div className="mt-16 columns-2 md:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
            <img src={aerial} alt="ECA Networks technicians installing an aerial fibre route on a pole in Kenya" className="w-full rounded bg-muted object-cover aspect-[3/4]" loading="lazy" width={912} height={1216} />
            <img src={logistics} alt="ECA Networks staff loading fibre cable drums for dispatch" className="w-full rounded bg-muted object-cover aspect-[4/3]" loading="lazy" width={1200} height={900} />
            <img src={deskRouter} alt="Technical desk reviewing a router configuration in the Nairobi office" className="w-full rounded bg-muted object-cover aspect-square" loading="lazy" width={900} height={900} />
            <img src={padlock} alt="Router hardware with a padlock, representing secured network configuration" className="w-full rounded bg-muted object-cover aspect-[4/5]" loading="lazy" width={900} height={1125} />
            <img src={handRouter} alt="Technician connecting a cable to a router at the counter" className="w-full rounded bg-muted object-cover aspect-[2/3]" loading="lazy" width={900} height={1350} />
            <img src={tanzaniaShop} alt="E.A. Networks Ltd signage at the ECA Networks sister store in Tanzania" className="w-full rounded bg-muted object-cover aspect-[3/4]" loading="lazy" width={1200} height={1600} />
          </div>

          {/* Stat row, ruled rather than boxed */}
          <dl className="mt-20 grid grid-cols-2 gap-x-10 gap-y-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="border-t-2 border-primary pt-5">
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <p className="font-display text-4xl font-bold tabular-nums tracking-tight text-foreground sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Content>
      </Section>

      <Section className="py-16 bg-muted/20">
        <Content>
          <div className="mb-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Operating Standards
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground max-w-2xl">
              Four habits that shape every order
            </p>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
              None of this is unusual in engineering. It is unusual in distribution, which is
              exactly the gap the business exists to close.
            </p>
          </div>

          {/* Grid-line separation instead of boxes */}
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {PRINCIPLES.map((p) => (
              <div key={p.num} className="border-t border-border/80 pt-6">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-lg font-semibold text-muted-foreground">{p.num}</span>
                  <h3 className="text-xl font-bold text-foreground">{p.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground mb-6">
                  {p.body}
                </p>
                <ul className="space-y-3">
                  {p.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-foreground/80">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Content>
      </Section>

      <Section className="py-20">
        <Content>
          {/* Editorial split for Mission/Vision */}
          <div className="border-y border-border/80 py-16 grid md:grid-cols-2 gap-12 md:gap-24">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
                <ShieldCheck className="size-4" /> Our Mission
              </h2>
              <p className="text-lg font-medium leading-relaxed text-foreground">
                Keep Kenyan networks supplied with equipment that is correctly specified,
                genuinely in stock and backed locally, so that installers spend their time
                building rather than chasing parts.
              </p>
            </div>
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
                <Globe2 className="size-4" /> Our Vision
              </h2>
              <p className="text-lg font-medium leading-relaxed text-foreground">
                To be the first number a Kenyan network builder dials when a project needs
                infrastructure, whether that is a single splice tray or a county-wide fibre
                rollout.
              </p>
            </div>
          </div>
        </Content>
      </Section>

      <Section className="py-10">
        <Content>
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Compliance & Verification
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground">
              The paperwork behind the counter
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="flex items-start gap-4">
                <FileCheck2 className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <h3 className="text-base font-bold text-foreground">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Clean text list for brands instead of pills */}
          <div className="mt-16 border-t border-border/80 pt-10">
            <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
              Supported Manufacturer Brands & Compatibility
            </h3>
            <p className="text-lg text-foreground leading-relaxed font-medium">
              {BRANDS.join(" \u2022 ")}
            </p>
          </div>
        </Content>
      </Section>

      <Section className="py-16">
        <Content>
          <div className="mb-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              The people
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground">
              Meet our top sales executives
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:grid-cols-5">
            {SALES_TEAM.map((person) => (
              <div key={person.name} className="flex flex-col items-center text-center">
                <div className="flex size-20 items-center justify-center rounded-full bg-muted">
                  <UserRound className="size-9 text-muted-foreground" />
                </div>
                <p className="mt-4 text-sm font-bold text-foreground">{person.name}</p>
                <p className="text-xs text-muted-foreground">{person.title}</p>
              </div>
            ))}
          </div>
        </Content>
      </Section>

      <Section className="py-20 bg-muted/20">
        <Content>
          <div className="mb-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Careers
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground">
              Room for people who like getting it right
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {CAREERS.map((role) => (
              <div key={role.role} className="border-t border-border/80 pt-6">
                <p className="text-xs font-bold text-muted-foreground mb-3 uppercase tracking-wider">
                  {role.place}
                </p>
                <h3 className="text-lg font-bold text-foreground mb-3">{role.role}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground mb-6">{role.body}</p>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Application: ${role.role} (${role.place})`)}`}
                  className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors"
                >
                  <Mail className="size-4" />
                  <span>Apply via email</span>
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            ))}
          </div>
        </Content>
      </Section>

      <Section className="py-16">
        <Content>
          <div className="mb-10">
            <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
              Common questions
            </h2>
            <p className="mt-4 text-3xl font-bold text-foreground">
              What buyers ask about ECA Networks
            </p>
          </div>
          <div className="max-w-3xl">
            <FaqList items={ABOUT_FAQS} />
          </div>
        </Content>
      </Section>

      <CtaBand
        title="Want the company profile for a tender file?"
        body="The sales desk can package company details, supported brands and delivery terms in the format your procurement pack requires."
      />
    </>
  );
}
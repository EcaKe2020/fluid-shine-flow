import { createFileRoute, Link } from "@tanstack/react-router";
import aerial from "@/assets/aerial.jpg";
import productRouter from "@/assets/product-router.jpg";
import productSpool from "@/assets/product-spool.jpg";
import productSplicer from "@/assets/product-splicer.jpg";
import productSwitch from "@/assets/product-switch.jpg";
import rack from "@/assets/rack.jpg";
import warehouse from "@/assets/warehouse.jpg";
import { getCategory } from "@/lib/guide-types";
import { getGuide } from "@/lib/guides";
import { BRANDS, CASE_STUDIES, FAQS, shopUrl, SOLUTIONS, STATS, WHATSAPP_URL } from "@/lib/eca";

import { Beams } from "@/components/site/Beams";
import { CapabilityAccordion, type Capability } from "@/components/site/CapabilityAccordion";
import { Hero } from "@/components/site/Hero";
import { OutcomeCarousel, type Outcome } from "@/components/site/OutcomeCarousel";
import { FaqList } from "@/components/site/Faq";
import { TrustBar } from "@/components/site/TrustBar";
import { CountUp, Jsonld, Reveal } from "@/components/site/primitives";
import { absUrl, graph, ORG_ID, WEBSITE_ID, pageUrl } from "@/lib/seo";
import { shopCategoryUrl, type ShopCategoryKey } from "@/lib/shop";
import { SeasonHero } from "virtual:seasonal-theme";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Networking Equipment & Fibre Optics Nairobi | ECA Networks" },
      {
        name: "description",
        content:
          "Fibre optic cable, MikroTik, Ubiquiti, TP-Link, CCTV and structured cabling in Nairobi. Genuine stock, local warranty, same-day delivery to 47 counties.",
      },
      {
        property: "og:title",
        content: "Networking Equipment & Fibre Optics Nairobi | ECA Networks",
      },
      {
        property: "og:description",
        content:
          "Genuine fibre, MikroTik, Ubiquiti, CCTV and cabling stock in Nairobi, Eldoret and Mombasa. Same day Nairobi delivery and courier to all 47 counties.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/") }],
  }),
  component: Home,
});

/** Featured hardware lines. Each links out to the online store. */
const PORTFOLIO = [
  {
    label: "MikroTik",
    name: "Routing and PoE switching",
    desc: "RouterOS routers and PoE switches for ISPs, offices and campuses.",
    image: productRouter,
    medium: "portfolio-mikrotik",
    alt: "MikroTik router and PoE switch hardware stocked by ECA Networks",
    category: "wireless",
    span: "lg:col-span-7",
  },
  {
    label: "HSGQ",
    name: "GPON and EPON OLTs",
    desc: "Multi-port OLTs and ONUs for FTTH rollouts, sized to subscriber count.",
    image: productSwitch,
    medium: "portfolio-olt",
    alt: "HSGQ GPON OLT for FTTH networks",
    category: "hsgq",
    span: "lg:col-span-5",
  },
  {
    label: "Fibre tooling",
    name: "Fusion splicers and OTDRs",
    desc: "Splicing, cleaving and test kit that proves every link before handover.",
    image: productSplicer,
    medium: "portfolio-splicers",
    alt: "Fusion splicer and fibre testing toolkit",
    category: "fibreOptics",
    span: "lg:col-span-5",
  },
  {
    label: "Fibre cable",
    name: "ADSS and drop cable",
    desc: "Aerial and drop reels rated by span and held on the shelf in Nairobi.",
    image: productSpool,
    medium: "portfolio-cable",
    alt: "Reel of ADSS aerial fibre optic cable",
    category: "adss",
    span: "lg:col-span-7",
  },
] as const satisfies readonly { category: ShopCategoryKey; [k: string]: unknown }[];

const OUTCOME_PHOTOS = [
  { image: aerial, alt: "Technicians installing an aerial fibre route" },
  { image: rack, alt: "Patched cabinet with certified structured cabling" },
  { image: warehouse, alt: "Warehouse aisles stocked with cable reels and cabinets" },
] as const;

const OUTCOMES: Outcome[] = CASE_STUDIES.map((cs, i) => ({
  statement: cs.result.charAt(0).toUpperCase() + cs.result.slice(1) + ".",
  client: cs.client,
  project: cs.title,
  image: OUTCOME_PHOTOS[i % OUTCOME_PHOTOS.length]!.image,
  alt: OUTCOME_PHOTOS[i % OUTCOME_PHOTOS.length]!.alt,
}));

const TAB_LABELS = ["Fibre", "Cabling", "Network", "Security"] as const;
const CAPABILITIES: Capability[] = SOLUTIONS.map((s, i) => ({
  slug: s.slug,
  title: s.title,
  blurb: s.blurb,
  tab: TAB_LABELS[i] ?? s.title,
}));

const METRICS = [
  { value: 10000, suffix: "+", label: "Customers served" },
  { value: 5000, suffix: "+", label: "Products stocked" },
  { value: 47, suffix: "", label: "Counties reached" },
] as const;

const FEATURED_GUIDE = getGuide("how-to-start-isp-kenya");

function Home() {
  return (
    <>
      <Jsonld
        data={graph({
          "@type": "WebPage",
          "@id": `${pageUrl(`/`)}#webpage`,
          url: pageUrl("/"),
          name: "Networking Equipment & Fibre Optics Nairobi | ECA Networks",
          description:
            "Genuine fibre optic cable, MikroTik, Ubiquiti, TP-Link, CCTV and structured cabling stocked in Nairobi, Eldoret and Mombasa with courier delivery to all 47 counties.",
          inLanguage: "en-KE",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": ORG_ID },
          primaryImageOfPage: absUrl(rack),
        })}
      />

      {/* SEASONAL GREETING: only when a theme with one is switched on (src/config/seasonal.ts) */}
      {SeasonHero ? <SeasonHero /> : null}

      {/* HERO */}
      <Hero />

      {/* POSITIONING STATEMENT */}
      <section id="intro" className="scroll-mt-32 pb-8 pt-20 md:pb-12 md:pt-28">
        <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
          <Reveal>
            <p className="statement max-w-[1100px] text-balance">
              Reliable networks depend on the parts nobody notices. So we stock them in Nairobi,
              Eldoret and Mombasa, check every bill of materials, and ship to all 47 counties.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TRUST POINTS: counters, dispatch cut-off, county reach, warranty handling */}
      <section className="px-3 pb-4 md:px-4" aria-label="Why order from ECA Networks">
        <div className="mx-auto max-w-[1280px]">
          <TrustBar />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="px-3 py-10 md:px-4 md:py-14">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <Reveal>
            <div className="flex h-full min-h-[15rem] flex-col justify-between rounded-[28px] bg-[#fafafa] p-8 md:p-10">
              <p className="mono-label">Brands we stock</p>
              <h2 className="display-md mt-8">Trusted by thousands across Kenya</h2>
            </div>
          </Reveal>
          <div className="marquee" aria-label="Brands we stock">
            <div className="marquee-track h-full">
              {[0, 1].map((group) => (
                <ul
                  key={group}
                  aria-hidden={group === 1}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {BRANDS.map((brand) => (
                    <li
                      key={brand}
                      className="flex min-h-[15rem] w-44 items-center justify-center rounded-[28px] bg-[#fafafa] px-4 text-center text-[1.35rem] font-semibold tracking-[-0.03em] text-[#0d0d0d]/60 transition-colors hover:text-[#0d0d0d] md:w-52"
                    >
                      {brand}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO SHOWCASE */}
      <section className="py-16 md:py-24">
        <div className="mx-auto mb-10 flex max-w-[1280px] flex-col gap-6 px-6 sm:px-10 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="mono-label">Featured hardware</p>
            <h2 className="display-lg mt-5 max-w-[16ch] text-balance">Brands we back, on the shelf</h2>
          </Reveal>
          <a
            href={shopUrl("portfolio-all")}
            target="_blank"
            rel="noreferrer"
            className="btn-outline self-start md:self-auto"
          >
            Visit the online store <span className="arrow">→</span>
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 px-3 md:px-4 lg:grid-cols-12">
          {PORTFOLIO.map((item, i) => (
            <Reveal key={item.name} delay={i * 80} className={`h-full ${item.span}`}>
              <article className="group relative flex h-full min-h-[26rem] flex-col justify-between overflow-hidden rounded-[28px] bg-[#172433] md:min-h-[32rem] md:rounded-[40px]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[#172433]/25" aria-hidden="true" />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b141d] via-[#0b141d]/40 to-transparent"
                  aria-hidden="true"
                />

                <p className="relative p-7 font-[family-name:var(--font-display)] text-lg font-light uppercase tracking-[0.02em] text-[#fafafa] md:p-9 md:text-xl">
                  {item.label}
                </p>

                <div className="relative p-7 pt-0 md:p-9 md:pt-0">
                  <p className="mb-6 max-w-md text-[17px] leading-snug text-[#dfe6ef]">{item.desc}</p>
                  <div className="flex items-center gap-4">
                    <span className="arrow-badge" aria-hidden="true">
                      →
                    </span>
                    <div className="text-[#fafafa]">
                      <h3 className="text-lg font-medium leading-tight md:text-xl">{item.name}</h3>
                      <a
                        href={shopCategoryUrl(item.category, item.medium)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[15px] text-[#c2ccda] after:absolute after:inset-0 hover:text-[#fafafa]"
                      >
                        Visit {item.label} →
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MISSION / MANIFESTO (off-white panel) */}
      <section className="panel-frame panel-white my-8 md:my-14">
        <div className="mx-auto grid max-w-[1280px] gap-x-12 gap-y-10 px-6 py-16 sm:px-10 md:grid-cols-12 md:py-28">
          <Reveal className="md:col-span-7">
            <p className="mono-label">Our approach</p>
            <h2 className="display-lg mt-5 text-balance">
              Genuine equipment, held locally, specified by people who read the drawing
            </h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-5 md:pt-16">
            <p className="body-lg text-[#4b5a6c]">
              ECA Networks supplies fibre optic cable, MikroTik and Ubiquiti networking, structured
              cabling, CCTV and PABX equipment from counters in Nairobi, Eldoret and Mombasa. Orders confirmed
              before 2pm leave the same working day, courier dispatch reaches all 47 counties, and
              warranty is assessed in Kenya rather than freighted abroad.
            </p>
            <Link to="/about/" className="btn-outline mt-8">
              Explore our approach <span className="arrow">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CLIENT OUTCOMES (navy panel with beams) */}
      <section className="panel-frame panel-dark my-8 md:my-14">
        <Beams />
        <div className="relative mx-auto max-w-[1280px] px-6 py-16 sm:px-10 md:py-28">
          <Reveal>
            <p className="mono-label !text-[#9db0ff]">Client outcomes</p>
            <h2 className="display-lg mt-5 max-w-[14ch] text-balance">Jobs that shipped and held</h2>
          </Reveal>
          <div className="mt-14">
            <OutcomeCarousel items={OUTCOMES} />
          </div>
        </div>
      </section>

      {/* CAPABILITY ACCORDION */}
      <section className="py-16 md:py-28">
        <div className="mx-auto mb-10 flex max-w-[1280px] flex-col gap-6 px-6 sm:px-10 md:mb-14 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="mono-label">What we supply</p>
            <h2 className="display-lg mt-5 max-w-[18ch] text-balance">
              Four supply lines, one delivery note
            </h2>
          </Reveal>
          <Link to="/solutions/" className="btn-outline self-start md:self-auto">
            All solutions <span className="arrow">→</span>
          </Link>
        </div>
        <Reveal className="px-3 md:px-4">
          <CapabilityAccordion items={CAPABILITIES} />
        </Reveal>
      </section>

      {/* METRICS */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 sm:px-10 md:py-24">
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-md max-w-[20ch] text-balance">
              Stocked for real builds. Measured in projects delivered.
            </h2>
            <Link to="/projects/" className="btn-outline mt-8">
              See the projects <span className="arrow">→</span>
            </Link>
          </Reveal>
          <dl className="space-y-14 md:space-y-16">
            {METRICS.map((m, i) => (
              <Reveal key={m.label} delay={i * 90}>
                <dd className="display-numeral">
                  <CountUp value={m.value} suffix={m.suffix} />
                </dd>
                <dt className="mono-label mt-4">{m.label}</dt>
              </Reveal>
            ))}
          </dl>
          <p className="sr-only">{STATS.map((s) => `${s.value} ${s.label}`).join(", ")}</p>
        </div>
      </section>

      {/* THESIS + RESOURCE */}
      <section className="mx-auto max-w-[1280px] px-3 py-10 sm:px-4 md:py-20">
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <Reveal className="px-3 sm:px-6">
            <h2 className="display-md text-balance">
              The problem is where the value begins: most delays come from the small parts nobody
              priced
            </h2>
            <p className="body-lg mt-8 max-w-xl text-[#4b5a6c]">
              Sleeves, span ratings, PoE budgets and part numbers decide whether a rollout finishes
              on time. So every bill of materials is read by an engineer before it is quoted, not
              after the crew is standing idle.
            </p>
            <Link to="/guides/" className="btn-navy mt-8">
              Explore our guides <span className="arrow">→</span>
            </Link>
          </Reveal>

          {FEATURED_GUIDE ? (
            <Reveal delay={120}>
              <Link
                to="/guides/$category/$slug/"
                params={{ category: FEATURED_GUIDE.category, slug: FEATURED_GUIDE.slug }}
                className="group block rounded-[28px] bg-[#fafafa] p-4 md:rounded-[44px] md:p-5"
              >
                {/* Cobalt cover graphic */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] bg-[#2244e0] md:rounded-[32px]">
                  <svg
                    viewBox="0 0 480 300"
                    className="absolute inset-0 size-full"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    preserveAspectRatio="xMidYMid slice"
                    aria-hidden="true"
                  >
                    <circle cx="360" cy="120" r="150" strokeOpacity=".22" />
                    <circle cx="360" cy="120" r="108" strokeOpacity=".4" />
                    <circle cx="360" cy="120" r="66" fill="white" stroke="none" />
                    <rect x="46" y="176" width="150" height="86" rx="16" fill="white" stroke="none" />
                    <path d="M46 176 L196 262" stroke="#2244e0" strokeWidth="2" />
                    <rect x="46" y="40" width="56" height="56" rx="10" strokeOpacity=".8" />
                    <path d="M-20 320 L520 -30" strokeOpacity=".35" />
                    <path d="M120 320 L520 60" strokeOpacity=".2" />
                  </svg>
                  <div className="halftone absolute inset-0" aria-hidden="true" />
                  <p className="mono-label absolute left-6 top-6 !text-white">2026 guide</p>
                </div>
                <div className="px-3 pb-3 pt-7 md:px-5 md:pb-4">
                  <p className="mono-label">
                    {getCategory(FEATURED_GUIDE.category)?.name} · {FEATURED_GUIDE.read}
                  </p>
                  <h3 className="mt-4 text-2xl font-medium leading-[1.15] tracking-[-0.02em] text-[#0d0d0d]">
                    {FEATURED_GUIDE.title}
                  </h3>
                  <span className="btn-navy mt-7 group-hover:bg-[#2244e0]">
                    Read the 2026 Guide <span className="arrow">→</span>
                  </span>
                </div>
              </Link>
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* STRAIGHT ANSWERS (visible Q&A, mirrored in FAQPage schema) */}
      <section className="mx-auto max-w-[1280px] px-3 py-10 sm:px-4 md:py-20">
        <div className="grid gap-x-16 gap-y-10 rounded-[28px] bg-[#fafafa] p-6 sm:p-10 md:rounded-[44px] lg:grid-cols-12 lg:p-14">
          <Reveal className="lg:col-span-4">
            <p className="mono-label">Straight answers</p>
            <h2 className="display-md mt-5 text-balance">Questions buyers ask before they order</h2>
            <p className="mt-6 max-w-sm text-[#4b5a6c]">
              Short answers first, then the detail an engineer needs.
            </p>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-8">
            <FaqList items={FAQS} />
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="panel-frame panel-dark mt-16 md:mt-24">
        <Beams />
        <div className="relative mx-auto flex max-w-[1280px] flex-col gap-10 px-6 py-20 sm:px-10 md:flex-row md:items-center md:justify-between md:py-32">
          <Reveal className="max-w-3xl">
            <p className="mono-label !text-[#9db0ff]">Start your project</p>
            <h2 className="display-lg mt-5 text-balance">
              Don't let one missing part stall the whole build
            </h2>
            <p className="body-lg mt-6 max-w-xl text-[#c2ccda]">
              Send a drawing, a part list or a site photograph. We check it, confirm stock and
              return a quotation you can hand to procurement.
            </p>
          </Reveal>
          <Reveal delay={120} className="flex shrink-0 flex-col items-start gap-5">
            <Link to="/contact/" className="btn-glass">
              Get a Quote <span className="arrow-dot">→</span>
            </Link>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="arrow-link text-[15px]">
              Chat with a technician <span className="arrow">→</span>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}

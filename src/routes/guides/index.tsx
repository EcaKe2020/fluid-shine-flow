import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cable,
  FileText,
  Router,
  Satellite,
  ShieldCheck,
  Signal,
} from "lucide-react";
import type { ComponentType } from "react";
import { FaqList } from "@/components/site/Faq";
import { ARTICLES, getArticle, PILLARS, articlesByPillar, type Pillar } from "@/lib/articles";
import { SITE_URL } from "@/lib/eca";
import { guideImage } from "@/lib/guide-images";
import { absUrl, breadcrumbLd, graph, ORG_ID, toIsoDate } from "@/lib/seo";
import { CtaBand, Jsonld, Section, Content } from "@/components/site/primitives";

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: "Fibre, Networking and ISP Guides for Kenya | ECA Networks" },
      {
        name: "description",
        content:
          "Answer-first guides on fibre pricing, MikroTik setup, starting an ISP, CCTV costs and Starlink in Kenya, written from what the ECA Networks technical desk sees in the field.",
      },
      { property: "og:title", content: "Fibre, Networking and ISP Guides for Kenya | ECA Networks" },
      {
        property: "og:description",
        content:
          "Practical guides for installers, ISPs and procurement teams working on Kenyan network infrastructure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/guides` }],
  }),
  component: Guides,
});

const FAQS = [
  {
    q: "How often is new technical content published?",
    a: "New guides are added as questions repeat at the technical desk, which works out to a steady stream across fibre, networking, ISP business, security and Starlink rather than daily filler.",
  },
  {
    q: "Can ECA Networks answer a question that is not covered here?",
    a: "Yes. Send the site details to the technical desk and the answer usually arrives the same working day, and often becomes the next guide.",
  },
];

const PILLAR_ICON: Record<Pillar, ComponentType<{ className?: string }>> = {
  "FTTH & Fibre Optics": Cable,
  "Networking Gear & MikroTik": Router,
  "ISP & WISP Business": Signal,
  "Security, Power & Structured Cabling": ShieldCheck,
  "Starlink & Satellite Connectivity": Satellite,
};

const FEATURED_SLUG = "how-to-start-an-isp-in-kenya";

function slugify(pillar: string) {
  return pillar.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function Guides() {
  const featured = getArticle(FEATURED_SLUG);

  return (
    <>
      <Jsonld
        data={graph(
          {
            "@type": "Blog",
            "@id": `${SITE_URL}/guides#blog`,
            url: `${SITE_URL}/guides`,
            name: "ECA Networks Guides",
            inLanguage: "en-KE",
            publisher: { "@id": ORG_ID },
            description:
              "Answer-first fibre, networking, ISP business, security and Starlink guidance for Kenya.",
            blogPost: ARTICLES.map((a) => ({
              "@type": "BlogPosting",
              "@id": `${SITE_URL}/guides/${a.slug}#article`,
              url: `${SITE_URL}/guides/${a.slug}`,
              headline: a.title,
              description: a.answer,
              image: absUrl(guideImage(a.slug, a.pillar).src),
              datePublished: toIsoDate(a.updated),
              dateModified: toIsoDate(a.updated),
              author: { "@id": ORG_ID },
            })),
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
          ]),
        )}
      />

      <Section className="pt-20 sm:pt-32 pb-14">
        <Content>
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-20 items-start">
            <div className="lg:col-span-7">
              <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
                <BookOpen className="size-4" /> Guides & FAQs
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                Short answers to the questions that cost site visits.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-4">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Each guide opens with the answer, then explains the reasoning. Written for people who
                are ordering material or licensing a network this week, not for a search engine.
              </p>
              <div className="mt-8 flex items-center gap-6">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-primary hover:text-primary/80 transition-colors"
                >
                  Try the calculators <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Pillar quick nav */}
          <nav aria-label="Jump to a pillar" className="mt-12 flex flex-wrap gap-2.5 border-t border-border/80 pt-8">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICON[pillar.name];
              return (
                <a
                  key={pillar.name}
                  href={`#${slugify(pillar.name)}`}
                  className="inline-flex items-center gap-2 border border-border bg-card px-4 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon className="size-3.5 text-primary" />
                  {pillar.name}
                </a>
              );
            })}
          </nav>
        </Content>
      </Section>

      {/* Featured guide */}
      {featured ? (
        <Section className="pb-20">
          <Content>
            <Link
              to="/guides/$slug"
              params={{ slug: featured.slug }}
              className="group grid overflow-hidden rounded-3xl bg-[#172433] text-[#fafafa] lg:grid-cols-12"
            >
              <div className="flex flex-col justify-center p-10 sm:p-14 lg:col-span-7">
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#9db0ff]/40 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#9db0ff]">
                  Featured &bull; {featured.pillar}
                </span>
                <h2 className="mt-5 font-[family-name:var(--font-sans)] text-2xl !font-semibold normal-case leading-tight tracking-[-0.02em] text-[#fafafa] sm:text-3xl lg:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-xl text-[#c2ccda]">{featured.answer}</p>
                <span className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#9db0ff] transition-transform group-hover:translate-x-1">
                  Read the full guide <ArrowUpRight className="size-4" />
                </span>
              </div>
              <div className="relative hidden min-h-[18rem] lg:col-span-5 lg:block">
                <img
                  src={guideImage(featured.slug, featured.pillar).src}
                  alt={guideImage(featured.slug, featured.pillar).alt}
                  width={800}
                  height={600}
                  className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </Link>
          </Content>
        </Section>
      ) : null}

      {PILLARS.map((pillar, pillarIndex) => {
        const items = articlesByPillar(pillar.name).filter((a) => a.slug !== FEATURED_SLUG);
        if (items.length === 0) return null;
        const Icon = PILLAR_ICON[pillar.name];
        return (
          <Section
            key={pillar.name}
            id={slugify(pillar.name)}
            className={`scroll-mt-24 ${pillarIndex % 2 === 0 ? "py-20" : "py-20 bg-muted/20"}`}
          >
            <Content>
              <div className="mb-12 flex items-start gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center border border-primary/30 bg-primary/10 text-primary">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h2 className="text-3xl font-bold text-foreground">{pillar.name}</h2>
                  <p className="mt-2 max-w-2xl text-muted-foreground">{pillar.body}</p>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                {items.map((a) => (
                  <Link
                    key={a.slug}
                    to="/guides/$slug"
                    params={{ slug: a.slug }}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
                  >
                    <div className="relative h-40 shrink-0 overflow-hidden bg-muted sm:h-44">
                      <img
                        src={guideImage(a.slug, a.pillar).src}
                        alt={guideImage(a.slug, a.pillar).alt}
                        width={640}
                        height={352}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary">
                        {a.pillar}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{a.read}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-foreground">{a.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {a.answer}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-transform group-hover:translate-x-1">
                      Read guide <ArrowRight className="size-4" />
                    </span>
                    </div>
                  </Link>
                ))}
              </div>
            </Content>
          </Section>
        );
      })}

      <Section className="py-20 bg-muted/20 border-t border-border/80">
        <Content>
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 border-t border-border/80 pt-6">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mb-3">
                <FileText className="size-4" /> Reference Desk
              </span>
              <h2 className="text-2xl font-bold text-foreground">About this section</h2>
            </div>
            <div className="lg:col-span-8 border-t border-border/80 pt-6">
              <FaqList items={FAQS} />
            </div>
          </div>
        </Content>
      </Section>

      <CtaBand
        title="Have a technical question not covered here?"
        body="Send your site details or specification requirements directly to our technical desk for a same-day answer."
      />
    </>
  );
}

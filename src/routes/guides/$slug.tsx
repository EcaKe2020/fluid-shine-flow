import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ARTICLES, getArticle } from "@/lib/articles";
import { SITE_URL } from "@/lib/eca";
import { guideImage } from "@/lib/guide-images";
import { absUrl, breadcrumbLd, graph, ORG_ID, seoTitle, snippet, toIsoDate, WEBSITE_ID } from "@/lib/seo";
import { SHOP_CATEGORIES, shopCategoryUrl } from "@/lib/shop";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/site/Faq";
import { CtaBand, Jsonld, Section, ShopButton } from "@/components/site/primitives";

export const Route = createFileRoute("/guides/$slug")({
  loader: ({ params }) => {
    const article = getArticle(params.slug);
    if (!article) throw notFound();
    return article;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [
      { title: `${seoTitle(loaderData.slug, loaderData.title)} | ECA Networks` },
      { name: "description", content: snippet(loaderData.answer) },
      { property: "og:title", content: seoTitle(loaderData.slug, loaderData.title) },
      { property: "og:description", content: snippet(loaderData.answer) },
      { property: "og:type", content: "article" },
      { property: "og:url", content: `${SITE_URL}/guides/${loaderData.slug}` },
      { property: "og:image", content: absUrl(guideImage(loaderData.slug, loaderData.pillar).src) },
      { property: "og:image:alt", content: guideImage(loaderData.slug, loaderData.pillar).alt },
      { property: "article:section", content: loaderData.pillar },
      { property: "article:modified_time", content: toIsoDate(loaderData.updated) },
      { property: "article:published_time", content: toIsoDate(loaderData.updated) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: absUrl(guideImage(loaderData.slug, loaderData.pillar).src) },
    ] : [],
    links: loaderData ? [{ rel: "canonical", href: `${SITE_URL}/guides/${loaderData.slug}` }] : [],
  }),
  component: ArticlePage,
});

function ArticlePage() {
  const article = Route.useLoaderData();
  const samePillar = ARTICLES.filter((item) => item.slug !== article.slug && item.pillar === article.pillar);
  const otherPillar = ARTICLES.filter((item) => item.slug !== article.slug && item.pillar !== article.pillar);
  const related = [...samePillar, ...otherPillar].slice(0, 3);

  return (
    <>
      <Jsonld
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${SITE_URL}/guides/${article.slug}#article`,
            headline: article.title,
            description: article.answer,
            abstract: article.answer,
            articleSection: article.pillar,
            inLanguage: "en-KE",
            image: absUrl(guideImage(article.slug, article.pillar).src),
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
            isPartOf: { "@id": WEBSITE_ID },
            datePublished: toIsoDate(article.updated),
            dateModified: toIsoDate(article.updated),
            wordCount: article.sections
              .flatMap((s) => s.paragraphs)
              .join(" ")
              .split(/\s+/).length,
            mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/guides/${article.slug}` },
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["[data-speakable]"],
            },
            citation: (article.citations ?? []).map((c) => ({ "@type": "CreativeWork", name: c.label, url: c.href })),
          },
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: article.title, path: `/guides/${article.slug}` },
          ]),
        )}
      />
      <Section className="page-pad pb-12 pt-28 sm:pt-36">
        <div className="mx-auto max-w-4xl">
          <Link to="/guides" className="inline-flex items-center gap-2 text-sm font-semibold text-primary"><ArrowLeft className="size-4" /> All guides</Link>
          <p className="mt-12 text-xs font-bold uppercase tracking-[0.18em] text-primary">{article.pillar} · {article.read}</p>
          <h1 data-speakable className="mt-5 text-[clamp(1.6rem,3.4vw,2.9rem)] leading-[1.1] tracking-[-0.02em] text-foreground">{article.title}</h1>
          <p className="mt-6 text-sm text-muted-foreground">By the ECA Networks technical desk · Last updated {article.updated}</p>
          <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">{article.intro}</p>
          <div className="mt-10 bg-primary p-6 text-primary-foreground sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] opacity-75">Short answer</p>
            <p data-speakable className="mt-3 text-lg font-semibold leading-relaxed sm:text-xl">{article.answer}</p>
          </div>
          {article.buyCategory ? (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border p-5 sm:p-6">
              <p className="text-sm text-muted-foreground">
                This hardware is stocked under{" "}
                <span className="font-semibold text-foreground">{SHOP_CATEGORIES[article.buyCategory].label}</span>{" "}
                on the ECA Networks online store, with live pricing and stock.
              </p>
              <ShopButton
                label={`Shop ${SHOP_CATEGORIES[article.buyCategory].label}`}
                href={shopCategoryUrl(article.buyCategory, `guide-${article.slug}`)}
                className="btn-radius inline-flex shrink-0 items-center gap-2 bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              />
            </div>
          ) : null}
          {article.partner ? (
            <aside className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border p-5 sm:p-6">
              <p className="max-w-xl text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Disclosure: </span>
                {article.partner.relationship}
              </p>
              <a
                href={article.partner.url}
                target="_blank"
                rel="noreferrer"
                className="btn-radius inline-flex shrink-0 items-center gap-2 border border-border px-5 py-3 text-sm font-semibold text-foreground hover:border-primary hover:text-primary"
              >
                Visit {article.partner.name}
                <ArrowUpRight className="size-4" />
              </a>
            </aside>
          ) : null}
        </div>
      </Section>
      <Section className="py-10 sm:py-16">
        <article className="mx-auto max-w-3xl space-y-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-[family-name:var(--font-sans)] text-2xl !font-semibold normal-case tracking-[-0.02em] text-foreground sm:text-3xl">{section.heading}</h2>
              <div className="mt-5 space-y-4 text-base leading-8 text-muted-foreground">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {section.points ? (
                section.ordered ? (
                  <ol className="mt-6 space-y-3">
                    {section.points.map((point, i) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">{i + 1}</span>
                        {point}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                )
              ) : null}
              {section.table ? (
                <div className="mt-6 overflow-x-auto rounded-lg border border-border">
                  <table className="w-full min-w-[480px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/40">
                        {section.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3 font-bold text-foreground">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.table.rows.map((row, i) => (
                        <tr key={i} className={i > 0 ? "border-t border-border/70" : ""}>
                          {row.map((cell, j) => (
                            <td key={j} className="px-4 py-3 text-muted-foreground">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </section>
          ))}
          {article.citations && article.citations.length > 0 ? (
            <p className="border-t border-border pt-6 text-sm text-muted-foreground">
              {article.citations.length > 1 ? "Sources: " : "Source: "}
              {article.citations.map((c, i) => (
                <span key={c.href}>
                  {i > 0 ? ", " : ""}
                  <a
                    href={c.href}
                    target="_blank"
                    rel="nofollow noreferrer"
                    className="font-semibold text-primary hover:underline"
                  >
                    {c.label}
                  </a>
                </span>
              ))}
              {" "}— figures are set by third parties and reviewed periodically; confirm current numbers before relying on them.
            </p>
          ) : null}
        </article>
      </Section>

      <Section className="py-10 sm:py-16 bg-muted/20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-sans)] text-2xl !font-semibold normal-case tracking-[-0.02em] text-foreground sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-6">
            <FaqList items={article.faqs} />
          </div>
        </div>
      </Section>

      <Section className="py-16">
        <div className="mx-auto max-w-3xl flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-border p-8">
          <div>
            <p className="text-lg font-bold text-foreground">Ready to spec the equipment?</p>
            <p className="mt-1 text-sm text-muted-foreground">Browse stocked hardware on the ECA Networks shop, or send us the spec for a quote.</p>
          </div>
          <ShopButton label="Browse the shop" medium={`guide-${article.slug}`} />
        </div>
      </Section>

      <Section className="py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-bold text-foreground">Related reading</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((item) => <article key={item.slug} className="sheen flex h-full flex-col p-6"><p className="text-xs font-bold uppercase text-primary">{item.pillar}</p><h3 className="mt-3 text-lg font-bold text-foreground">{item.title}</h3><Button asChild variant="link" className="mt-5 h-auto justify-start p-0"><Link to="/guides/$slug" params={{ slug: item.slug }}>Read guide <ArrowRight /></Link></Button></article>)}</div>
        </div>
      </Section>
      <CtaBand title="Need help with the specification?" body="Send the drawing, quantities or site notes. The technical desk will check the parts before you order." />
    </>
  );
}

import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowUpRight, Check, Square } from "lucide-react";
import { FaqList } from "@/components/site/Faq";
import { GuideCard } from "@/components/site/GuideCard";
import { InlineText } from "@/components/site/InlineText";
import { TrustBar } from "@/components/site/TrustBar";
import { CtaBand, Jsonld } from "@/components/site/primitives";
import {
  getCategory,
  guidePath,
  guideTitle,
  headingId,
  wordCount,
  type GuideBody,
  type GuideMeta,
  type GuideSection,
} from "@/lib/guide-types";
import { guideImage } from "@/lib/guide-images";
import { getGuide, loadGuideBody, relatedGuides } from "@/lib/guides";
import { plainText, priceTokens } from "@/lib/inline";
import { checkedLabel } from "@/lib/prices";
import {
  absUrl,
  breadcrumbLd,
  describe,
  graph,
  ORG_ID,
  pageUrl,
  toIsoDate,
  WEBSITE_ID,
} from "@/lib/seo";
import { SHOP_CATEGORIES, shopCategoryUrl } from "@/lib/shop";

export const Route = createFileRoute("/guides/$category/$slug")({
  loader: async ({ params }) => {
    const meta = getGuide(params.slug);
    if (!meta || meta.category !== params.category) throw notFound();
    const body = await loadGuideBody(meta.slug);
    return { meta, body };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { meta } = loaderData;
    const url = pageUrl(guidePath(meta));
    const image = guideImage(meta.slug, meta.category);
    const title = guideTitle(meta);
    const description = metaDescription(meta);
    return {
      meta: [
        { title: titleTag(title) },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: absUrl(image.og) },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: image.alt },
        { property: "article:section", content: getCategory(meta.category)?.name ?? "" },
        { property: "article:published_time", content: toIsoDate(meta.published) },
        { property: "article:modified_time", content: toIsoDate(meta.updated) },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: absUrl(image.og) },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: GuidePage,
});

/** The brand suffix only when the whole title still fits in 60 characters. */
function titleTag(title: string) {
  const full = `${title} | ECA Networks`;
  return full.length <= 60 ? full : title;
}

/** The written description, else the opening answer (plain text: the build checks it). */
function metaDescription(meta: GuideMeta) {
  return meta.description ?? describe(meta.answer);
}

function allText(body: GuideBody) {
  return [
    body.intro,
    ...body.sections.flatMap((s) => [
      ...s.paragraphs,
      ...(s.points ?? []),
      ...(s.table ? [...s.table.headers, ...s.table.rows.flat()] : []),
    ]),
    ...body.faqs.flatMap((f) => [f.q, f.a]),
  ];
}

function GuideSchema({ meta, body }: { meta: GuideMeta; body: GuideBody }) {
  const url = pageUrl(guidePath(meta));
  const category = getCategory(meta.category);
  const image = guideImage(meta.slug, meta.category);
  const description = metaDescription(meta);
  return (
    <Jsonld
      data={graph(
        {
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: guideTitle(meta),
          description,
          inLanguage: "en-KE",
          isPartOf: { "@id": WEBSITE_ID },
          breadcrumb: { "@id": `${url}#breadcrumb` },
          primaryImageOfPage: { "@id": `${url}#image` },
          datePublished: toIsoDate(meta.published),
          dateModified: toIsoDate(meta.updated),
        },
        {
          "@type": "ImageObject",
          "@id": `${url}#image`,
          url: absUrl(image.og),
          width: 1200,
          height: 630,
          caption: image.alt,
        },
        {
          "@type": "Article",
          "@id": `${url}#article`,
          mainEntityOfPage: { "@id": `${url}#webpage` },
          headline: meta.title,
          description: plainText(meta.answer),
          abstract: plainText(meta.answer),
          articleSection: category?.name,
          inLanguage: "en-KE",
          image: { "@id": `${url}#image` },
          author: { "@id": ORG_ID },
          publisher: { "@id": ORG_ID },
          datePublished: toIsoDate(meta.published),
          dateModified: toIsoDate(meta.updated),
          wordCount: wordCount(allText(body).map(plainText).join(" ")),
          speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
          ...(body.citations?.length
            ? {
                citation: body.citations.map((c) => ({
                  "@type": "CreativeWork",
                  name: c.label,
                  url: c.href,
                })),
              }
            : {}),
        },
        {
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          isPartOf: { "@id": `${url}#webpage` },
          mainEntity: body.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
          })),
        },
        {
          ...breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: category?.name ?? "Guides", path: `/guides/${meta.category}` },
            { name: guideTitle(meta), path: guidePath(meta) },
          ]),
          "@id": `${url}#breadcrumb`,
        },
      )}
    />
  );
}

function SectionBlock({ section }: { section: GuideSection }) {
  const id = headingId(section.heading);
  const isWorked = section.kind === "worked-example";
  const isChecklist = section.kind === "checklist";
  return (
    <section
      aria-labelledby={id}
      className={isWorked ? "guide-worked" : isChecklist ? "guide-checklist" : undefined}
    >
      {isWorked ? <p className="mono-label guide-kind">Worked example</p> : null}
      {isChecklist ? <p className="mono-label guide-kind">Checklist</p> : null}
      <h2 id={id}>{section.heading}</h2>
      {section.priceLabel ? <p className="price-label">{section.priceLabel}</p> : null}
      {section.paragraphs.map((p) => (
        <p key={p}>
          <InlineText text={p} />
        </p>
      ))}
      {section.table ? (
        <figure className="spec-table">
          {section.table.caption ? <figcaption>{section.table.caption}</figcaption> : null}
          <div
            className="spec-table-scroll"
            tabIndex={0}
            role="region"
            aria-label={section.table.caption ?? section.heading}
          >
            <table>
              <thead>
                <tr>
                  {section.table.headers.map((h) => (
                    <th key={h} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {section.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) =>
                      j === 0 ? (
                        <th key={j} scope="row">
                          <InlineText text={cell} />
                        </th>
                      ) : (
                        <td key={j}>
                          <InlineText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </figure>
      ) : null}
      {section.points ? (
        section.ordered ? (
          <ol className="guide-steps">
            {section.points.map((point) => (
              <li key={point}>
                <InlineText text={point} />
              </li>
            ))}
          </ol>
        ) : (
          <ul className={isChecklist ? "guide-checks" : "guide-points"}>
            {section.points.map((point) => (
              <li key={point}>
                {isChecklist ? (
                  <Square className="size-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Check className="size-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  <InlineText text={point} />
                </span>
              </li>
            ))}
          </ul>
        )
      ) : null}
    </section>
  );
}

function GuidePage() {
  const { meta, body } = Route.useLoaderData();
  const category = getCategory(meta.category);
  const shop = SHOP_CATEGORIES[meta.buyCategory];
  const related = relatedGuides(meta, 3);
  const toc = body.sections.map((s) => ({ id: headingId(s.heading), heading: s.heading }));
  const quotesPrices = priceTokens(allText(body)).length > 0;

  return (
    <>
      <GuideSchema meta={meta} body={body} />
      <article className="guide" data-qa={meta.qa ?? "legacy"}>
        <header className="section-pad pb-10 pt-28 sm:pt-36">
          <div className="mx-auto max-w-[72rem]">
            <nav aria-label="Breadcrumb">
              <ol className="mono-label flex flex-wrap items-center gap-x-2 gap-y-1 !text-[0.75rem]">
                <li>
                  <Link to="/guides/" className="hover:!text-[var(--link)]">
                    Guides
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    to="/guides/$category/"
                    params={{ category: meta.category }}
                    className="!text-[var(--link)] hover:underline"
                  >
                    {category?.name}
                  </Link>
                </li>
              </ol>
            </nav>
            <h1 data-speakable className="guide-title mt-6 max-w-4xl">
              {meta.title}
            </h1>
            <p className="mt-5 text-sm text-muted-foreground">
              By the ECA Networks technical desk · Updated{" "}
              <time dateTime={toIsoDate(meta.updated)}>{meta.updated}</time> · {meta.read}
            </p>

            <div className="mt-9 grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]">
              <div className="short-answer">
                <p className="mono-label !text-[#a9b4c4]">Short answer</p>
                <p
                  data-speakable
                  className="mt-3 text-lg font-medium leading-relaxed text-[#fafafa] sm:text-xl"
                >
                  {meta.answer}
                </p>
              </div>
              <aside
                className="flex flex-col justify-between gap-5 rounded-3xl border border-border bg-card p-6"
                aria-label="Where to buy"
              >
                <div>
                  <p className="mono-label !text-[0.72rem]">Stocked in Nairobi</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    The hardware in this guide is on the ECA Networks store under{" "}
                    <span className="font-semibold text-foreground">{shop.label}</span>, with live
                    price and stock.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <a
                    href={shopCategoryUrl(meta.buyCategory, `guide-${meta.slug}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-navy !py-3.5"
                    data-cta="collection"
                  >
                    Shop {shop.label}
                    <ArrowUpRight className="size-4" />
                  </a>
                  <Link to="/contact/" className="btn-outline !py-3.5" data-cta="quote">
                    Send a BOM for a quote
                  </Link>
                </div>
              </aside>
            </div>
            <p className="mt-9 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              <InlineText text={body.intro} />
            </p>
          </div>
        </header>

        <div className="section-pad pb-16">
          <div className="mx-auto grid max-w-[72rem] gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
            {toc.length >= 3 ? (
              <nav aria-label="On this page" className="guide-toc self-start lg:sticky lg:top-32">
                <p className="mono-label !text-[0.72rem]">On this page</p>
                <ol className="mt-3 space-y-2">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`}>{t.heading}</a>
                    </li>
                  ))}
                  <li>
                    <a href="#questions">Questions</a>
                  </li>
                </ol>
              </nav>
            ) : (
              <div aria-hidden="true" />
            )}

            <div className="guide-prose min-w-0 max-w-3xl">
              {body.sections.map((section) => (
                <SectionBlock key={section.heading} section={section} />
              ))}

              {quotesPrices ? (
                <p className="guide-note">
                  Linked prices are ECA Networks store prices read on {checkedLabel()}. Prices and
                  stock change: confirm on the store or with the quotation desk before ordering.
                </p>
              ) : null}

              {body.citations && body.citations.length > 0 ? (
                <p className="guide-note">
                  {body.citations.length > 1 ? "Sources: " : "Source: "}
                  {body.citations.map((c, i) => (
                    <span key={c.href}>
                      {i > 0 ? ", " : ""}
                      <a href={c.href} target="_blank" rel="nofollow noreferrer">
                        {c.label}
                      </a>
                    </span>
                  ))}
                  . Figures set by third parties change; confirm current numbers before relying on
                  them.
                </p>
              ) : null}

              {body.partner ? (
                <aside className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-border bg-card p-6">
                  <p className="m-0 max-w-xl text-sm text-muted-foreground">
                    <span className="font-semibold text-foreground">Disclosure: </span>
                    {body.partner.relationship}
                  </p>
                  <a
                    href={body.partner.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline !py-3"
                  >
                    Visit {body.partner.name}
                    <ArrowUpRight className="size-4" />
                  </a>
                </aside>
              ) : null}
            </div>
          </div>
        </div>

        <section
          id="questions"
          aria-labelledby="questions-title"
          className="section-pad scroll-mt-28 bg-muted/40 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <h2 id="questions-title" className="guide-h2">
              Frequently asked questions
            </h2>
            <div className="mt-6">
              <FaqList items={body.faqs} schema={false} />
            </div>
          </div>
        </section>
      </article>

      <section className="section-pad py-14" aria-label="Why order from ECA Networks">
        <div className="mx-auto max-w-[72rem]">
          <TrustBar />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="section-pad pb-6 pt-4" aria-labelledby="related-title">
          <div className="mx-auto max-w-[72rem]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-title" className="guide-h2">
                Related guides
              </h2>
              <Link
                to="/guides/$category/"
                params={{ category: meta.category }}
                className="arrow-link text-sm text-[var(--link)]"
              >
                All {category?.name} guides <span className="arrow">→</span>
              </Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-3" data-related>
              {related.map((g) => (
                <GuideCard key={g.slug} guide={g} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        title="Need the specification checked?"
        body="Send the drawing, quantities or site notes. The technical desk checks the parts against the guide before you order and returns a quotation procurement can file."
      />
    </>
  );
}

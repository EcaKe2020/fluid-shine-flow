import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GuideCard } from "@/components/site/GuideCard";
import { TrustBar } from "@/components/site/TrustBar";
import { CtaBand, Jsonld } from "@/components/site/primitives";
import { categoryPath, getCategory, guidePath, guideTitle } from "@/lib/guide-types";
import { categoryImage } from "@/lib/guide-images";
import { guidesIn } from "@/lib/guides";
import { SOLUTIONS } from "@/lib/eca";
import { absUrl, breadcrumbLd, graph, ORG_ID, pageUrl, WEBSITE_ID } from "@/lib/seo";
import { SHOP_CATEGORIES, shopCategoryUrl } from "@/lib/shop";

export const Route = createFileRoute("/guides/$category/")({
  loader: ({ params }) => {
    const category = getCategory(params.category);
    if (!category || guidesIn(category.id).length === 0) throw notFound();
    return { id: category.id };
  },
  head: ({ loaderData }) => {
    const category = loaderData ? getCategory(loaderData.id) : undefined;
    if (!category) return {};
    const url = pageUrl(categoryPath(category.id));
    const full = `${category.seoTitle} | ECA Networks`;
    const title = full.length <= 60 ? full : category.seoTitle;
    const image = absUrl(categoryImage(category.id).og);
    return {
      meta: [
        { title },
        { name: "description", content: category.description },
        { property: "og:title", content: category.seoTitle },
        { property: "og:description", content: category.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CategoryPage,
});

function CategoryPage() {
  const { id } = Route.useLoaderData();
  const category = getCategory(id)!;
  const guides = guidesIn(category.id);
  const solution = SOLUTIONS.find((s) => s.slug === category.solution);
  const url = pageUrl(categoryPath(category.id));

  return (
    <>
      <Jsonld
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            url,
            name: category.heading,
            description: category.description,
            inLanguage: "en-KE",
            isPartOf: { "@id": WEBSITE_ID },
            publisher: { "@id": ORG_ID },
            breadcrumb: { "@id": `${url}#breadcrumb` },
            mainEntity: { "@id": `${url}#guides` },
          },
          {
            "@type": "ItemList",
            "@id": `${url}#guides`,
            numberOfItems: guides.length,
            itemListElement: guides.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: pageUrl(guidePath(g)),
              name: guideTitle(g),
            })),
          },
          {
            ...breadcrumbLd([
              { name: "Home", path: "/" },
              { name: "Guides", path: "/guides" },
              { name: category.name, path: categoryPath(category.id) },
            ]),
            "@id": `${url}#breadcrumb`,
          },
        )}
      />

      <header className="section-pad pb-12 pt-28 sm:pt-36">
        <div className="mx-auto max-w-[72rem]">
          <nav aria-label="Breadcrumb">
            <ol className="mono-label flex flex-wrap items-center gap-x-2 !text-[0.75rem]">
              <li>
                <Link to="/guides/" className="hover:!text-[var(--link)]">
                  Guides
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="!text-[var(--link)]">
                {category.name}
              </li>
            </ol>
          </nav>
          <h1 className="guide-title mt-6 max-w-4xl">{category.heading}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {category.blurb}
          </p>
          <p className="mt-4 text-sm text-muted-foreground">
            {guides.length} {guides.length === 1 ? "guide" : "guides"}, each opening with the short
            answer and showing the working.
          </p>

          <div className="mt-9 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-border bg-card p-6">
              <p className="mono-label !text-[0.72rem]">Buy the parts</p>
              <ul className="mt-3 space-y-2">
                {category.shop.map((key) => (
                  <li key={key}>
                    <a
                      href={shopCategoryUrl(key, `guides-${category.id}`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-[var(--link)]"
                      data-cta="collection"
                    >
                      {SHOP_CATEGORIES[key].label} on the store
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6">
              <div>
                <p className="mono-label !text-[0.72rem]">Have it designed and supplied</p>
                {solution ? (
                  <Link
                    to="/solutions/$slug/"
                    params={{ slug: solution.slug }}
                    className="arrow-link mt-3 text-sm font-semibold"
                  >
                    {solution.title} <span className="arrow">→</span>
                  </Link>
                ) : null}
              </div>
              <Link to="/contact/" className="btn-cobalt w-fit !py-3" data-cta="quote">
                Send a BOM for a quote
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section className="section-pad pb-16" aria-labelledby="guides-title">
        <div className="mx-auto max-w-[72rem]">
          <h2 id="guides-title" className="sr-only">
            {category.name} guides
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => (
              <li key={g.slug}>
                <GuideCard guide={g} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad pb-6" aria-label="Why order from ECA Networks">
        <div className="mx-auto max-w-[72rem]">
          <TrustBar />
        </div>
      </section>

      <CtaBand
        title="Specifying a whole site?"
        body="Send the drawing, quantities or a rough part list. The technical desk checks it against these guides, confirms stock in Nairobi, Eldoret and Mombasa, and returns a quotation procurement can file."
      />
    </>
  );
}

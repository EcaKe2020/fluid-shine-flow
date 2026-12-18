import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { FaqList } from "@/components/site/Faq";
import { GuideCard, GuidePhoto } from "@/components/site/GuideCard";
import { TrustBar } from "@/components/site/TrustBar";
import { CtaBand, Jsonld } from "@/components/site/primitives";
import {
  categoryPath,
  getCategory,
  guidePath,
  guideTitle,
  type GuideMeta,
} from "@/lib/guide-types";
import { guideImage } from "@/lib/guide-images";
import { categoriesWithGuides, getGuide, GUIDES } from "@/lib/guides";
import { breadcrumbLd, graph, ORG_ID, pageUrl, WEBSITE_ID } from "@/lib/seo";

const TITLE = "Fibre, Cabling, CCTV & ISP Guides for Kenya";
const DESCRIPTION = `${GUIDES.length} answer-first guides for Kenyan network buyers: fibre and FTTH, structured cabling, CCTV, Starlink and ISP licensing, with comparison tables and KSh prices.`;

export const Route = createFileRoute("/guides/")({
  head: () => ({
    meta: [
      { title: `${TITLE} | ECA Networks` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: pageUrl("/guides") },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl("/guides") }],
  }),
  component: Guides,
});

const FAQS = [
  {
    q: "Who writes these guides?",
    a: "The ECA Networks technical desk, the team that checks specifications and prepares quotations. Each guide starts from a question buyers ask repeatedly, and is dated so you can see when it was last reviewed.",
  },
  {
    q: "Are the prices in the guides current?",
    a: "Prices shown as links are read from the ECA Networks store and dated. Figures labelled as an indicative market range are estimates for budgeting only. Confirm on the store or with the quotation desk before ordering.",
  },
  {
    q: "Can ECA Networks answer a question that is not covered here?",
    a: "Yes. Send the site details to the technical desk and the answer usually comes back the same working day. Questions that repeat often become the next guide.",
  },
];

const FEATURED_SLUG = "how-to-start-isp-kenya";

/** Lower-case words of a query, ignoring punctuation. */
function terms(query: string) {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1);
}

function matches(guide: GuideMeta, words: string[]) {
  const hay =
    `${guide.title} ${guide.seoTitle ?? ""} ${guide.answer} ${getCategory(guide.category)?.name ?? ""}`.toLowerCase();
  return words.every((w) => hay.includes(w));
}

function Guides() {
  const featured = getGuide(FEATURED_SLUG);
  const categories = categoriesWithGuides();
  const url = pageUrl("/guides");

  /* The page is prerendered without a query, so ?q is read after hydration: the first client
     render always matches the static HTML, then the results replace the full list. */
  const [query, setQuery] = useState("");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q);
  }, []);

  const words = useMemo(() => terms(query), [query]);
  const results = useMemo(
    () => (words.length ? GUIDES.filter((g) => matches(g, words)) : []),
    [words],
  );

  function update(value: string) {
    setQuery(value);
    const params = new URLSearchParams(window.location.search);
    if (value.trim()) params.set("q", value.trim());
    else params.delete("q");
    const search = params.toString();
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${search ? `?${search}` : ""}`,
    );
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    document.getElementById("search-results")?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <Jsonld
        data={graph(
          {
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            url,
            name: "Engineered answers for Kenya",
            description: DESCRIPTION,
            inLanguage: "en-KE",
            isPartOf: { "@id": WEBSITE_ID },
            publisher: { "@id": ORG_ID },
            breadcrumb: { "@id": `${url}#breadcrumb` },
            mainEntity: { "@id": `${url}#guides` },
            hasPart: categories.map((c) => ({
              "@type": "CollectionPage",
              "@id": `${pageUrl(categoryPath(c.id))}#webpage`,
              url: pageUrl(categoryPath(c.id)),
              name: c.heading,
            })),
          },
          {
            "@type": "ItemList",
            "@id": `${url}#guides`,
            numberOfItems: GUIDES.length,
            itemListElement: GUIDES.map((g, i) => ({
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
            ]),
            "@id": `${url}#breadcrumb`,
          },
        )}
      />

      <header className="section-pad pb-10 pt-28 sm:pt-36">
        <div className="mx-auto max-w-[72rem]">
          <p className="mono-label">Engineered answers for Kenya</p>
          <div className="mt-6 grid items-end gap-8 lg:grid-cols-12">
            <h1 className="guide-title lg:col-span-7">
              Fibre, cabling, CCTV and ISP guides for Kenyan networks
            </h1>
            <div className="lg:col-span-5">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Each guide opens with the short answer, then explains the reasoning an engineer
                would check, and ends with the questions buyers ask most.
              </p>
              <Link to="/tools/" className="arrow-link mt-5 text-sm font-semibold">
                Try the calculators <span className="arrow">→</span>
              </Link>
            </div>
          </div>

          <form
            role="search"
            action="/guides/"
            method="get"
            onSubmit={onSubmit}
            className="mt-10 flex max-w-2xl items-center gap-3 rounded-full border border-border bg-card py-1.5 pl-5 pr-1.5 focus-within:border-[var(--cobalt)]"
          >
            <label htmlFor="guide-search" className="sr-only">
              Search the guides
            </label>
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            <input
              id="guide-search"
              type="search"
              name="q"
              value={query}
              onChange={(e) => update(e.target.value)}
              placeholder="Search: ADSS span, PoE budget, NVR storage…"
              autoComplete="off"
              enterKeyHint="search"
              className="min-w-0 flex-1 bg-transparent py-2 text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button type="submit" className="btn-navy shrink-0 !px-5 !py-2.5">
              Search
            </button>
          </form>

          <nav aria-label="Guide categories" className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to="/guides/$category/"
                    params={{ category: c.id }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground hover:border-[var(--cobalt)] hover:text-[var(--link)]"
                  >
                    {c.name}
                    <span className="font-mono text-xs text-muted-foreground">
                      {c.guides.length}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div id="search-results" className="scroll-mt-28" aria-live="polite">
        {words.length > 0 ? (
          <section className="section-pad pb-16" aria-labelledby="results-title">
            <div className="mx-auto max-w-[72rem]">
              <h2 id="results-title" className="guide-h2">
                {results.length === 0
                  ? `No guide matches “${query.trim()}”`
                  : `${results.length} ${results.length === 1 ? "guide matches" : "guides match"} “${query.trim()}”`}
              </h2>
              {results.length === 0 ? (
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  Try a shorter term, browse a category above, or{" "}
                  <Link
                    to="/contact/"
                    className="font-semibold text-[var(--link)] underline"
                    data-cta="quote"
                  >
                    ask the technical desk
                  </Link>
                  .
                </p>
              ) : (
                <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((g) => (
                    <li key={g.slug}>
                      <GuideCard guide={g} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ) : null}
      </div>

      {words.length === 0 ? (
        <>
          {featured ? (
            <section className="section-pad pb-16" aria-label="Featured guide">
              <div className="mx-auto max-w-[72rem]">
                <Link
                  to="/guides/$category/$slug/"
                  params={{ category: featured.category, slug: featured.slug }}
                  className="group grid overflow-hidden rounded-3xl bg-[#172433] text-[#fafafa] lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-7">
                    <p className="mono-label !text-[#9db0ff]">
                      Featured · {getCategory(featured.category)?.name}
                    </p>
                    <h2 className="mt-4 font-[family-name:var(--font-sans)] text-2xl !font-semibold normal-case leading-tight tracking-[-0.02em] text-[#fafafa] sm:text-3xl">
                      {featured.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-[#c2ccda]">{featured.answer}</p>
                    <span className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#9db0ff]">
                      Read the full guide <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="relative hidden min-h-[18rem] lg:col-span-5 lg:block">
                    <GuidePhoto
                      image={guideImage(featured.slug, featured.category)}
                      sizes="30rem"
                      className="absolute inset-0 size-full object-cover"
                    />
                  </div>
                </Link>
              </div>
            </section>
          ) : null}

          {categories.map((c, index) => {
            const shown = c.guides.filter((g) => g.slug !== FEATURED_SLUG);
            const cards = shown.slice(0, 3);
            const more = shown.slice(3);
            return (
              <section
                key={c.id}
                id={c.id}
                aria-labelledby={`${c.id}-title`}
                className={`section-pad scroll-mt-28 py-14 sm:py-16 ${index % 2 === 0 ? "bg-muted/40" : ""}`}
              >
                <div className="mx-auto max-w-[72rem]">
                  <div className="flex flex-wrap items-end justify-between gap-4">
                    <div className="max-w-2xl">
                      <h2 id={`${c.id}-title`} className="guide-h2">
                        {c.heading}
                      </h2>
                      <p className="mt-3 text-muted-foreground">{c.blurb}</p>
                    </div>
                    <Link
                      to="/guides/$category/"
                      params={{ category: c.id }}
                      className="arrow-link text-sm font-semibold"
                    >
                      All {c.guides.length} {c.name} guides <span className="arrow">→</span>
                    </Link>
                  </div>
                  <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {cards.map((g) => (
                      <li key={g.slug}>
                        <GuideCard guide={g} />
                      </li>
                    ))}
                  </ul>
                  {more.length > 0 ? (
                    <ul className="mt-6 grid gap-x-8 gap-y-1 border-t border-border pt-5 sm:grid-cols-2">
                      {more.map((g) => (
                        <li key={g.slug}>
                          <Link
                            to="/guides/$category/$slug/"
                            params={{ category: g.category, slug: g.slug }}
                            className="group flex min-h-11 items-center justify-between gap-3 py-2 text-sm font-medium text-foreground hover:text-[var(--link)]"
                          >
                            {g.title}
                            <ArrowRight
                              className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            );
          })}
        </>
      ) : null}

      <section className="section-pad py-14 sm:py-16" aria-labelledby="about-guides">
        <div className="mx-auto grid max-w-[72rem] gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="mono-label">Straight answers</p>
            <h2 id="about-guides" className="guide-h2 mt-3">
              About these guides
            </h2>
          </div>
          <div className="lg:col-span-8">
            <FaqList items={FAQS} />
          </div>
        </div>
      </section>

      <section className="section-pad pb-6" aria-label="Why order from ECA Networks">
        <div className="mx-auto max-w-[72rem]">
          <TrustBar />
        </div>
      </section>

      <CtaBand
        title="Have a technical question not covered here?"
        body="Send the site details or the specification to the technical desk. Questions that come up often become the next guide."
      />
    </>
  );
}

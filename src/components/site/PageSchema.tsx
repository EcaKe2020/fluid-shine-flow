import { SITE_URL } from "@/lib/eca";
import { breadcrumbLd, graph, ORG_ID, WEBSITE_ID } from "@/lib/seo";
import { Jsonld } from "./primitives";

type PageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

/**
 * WebPage + BreadcrumbList for a route. The Organization, branches and WebSite live in the
 * sitewide BusinessSchema; this ties each page to them by @id.
 */
export function PageSchema({
  name,
  path,
  description,
  type = "WebPage",
  crumbs,
  extra = [],
  aboutId = ORG_ID,
}: {
  name: string;
  path: string;
  description?: string;
  type?: PageType;
  /** Intermediate breadcrumbs between Home and this page. */
  crumbs?: { name: string; path: string }[];
  /** Additional graph nodes, e.g. an ItemList. */
  extra?: Record<string, unknown>[];
  /** @id of the entity the page is about. Defaults to the organisation. */
  aboutId?: string;
}) {
  const url = `${SITE_URL}${path}`;
  return (
    <Jsonld
      data={graph(
        {
          "@type": type,
          "@id": `${url}#webpage`,
          url,
          name,
          ...(description ? { description } : {}),
          inLanguage: "en-KE",
          isPartOf: { "@id": WEBSITE_ID },
          about: { "@id": aboutId },
          breadcrumb: { "@id": `${url}#breadcrumb` },
        },
        { ...breadcrumbLd([{ name: "Home", path: "/" }, ...(crumbs ?? []), { name, path }]), "@id": `${url}#breadcrumb` },
        ...extra,
      )}
    />
  );
}

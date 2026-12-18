/**
 * Generates the machine-readable files that search and answer engines read, and checks the
 * guides before anything is built:
 *
 *   public/sitemap.xml        every indexable page, with lastmod for guides and hubs
 *   public/rss.xml            the guides feed
 *   public/llms.txt           site map for AI assistants, guides grouped by category
 *   public/llms-full.txt      full text of every guide and the company facts
 *   public/guide-links.json   which guides help a buyer specify each store collection
 *   public/.htaccess          the block of 301s from old guide addresses (between markers)
 *   public/<key>.txt          the IndexNow key
 *
 * All of it is derived from the same data the pages render, so it cannot drift from the
 * visible content. Output is deterministic: a rebuild with unchanged content changes no file.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { ALL_GUIDES } from "../src/content/guide-registry";
import {
  BRANDS,
  CASE_STUDIES,
  COMPANY,
  FAQS,
  INDUSTRIES,
  LOCATIONS,
  SHOP_URL,
  SITE_URL,
  SOCIAL,
  SOLUTIONS,
  TZ_URL,
} from "../src/lib/eca";
import {
  GUIDE_CATEGORIES,
  guidePath,
  guideTitle,
  type Guide,
  type GuideCategory,
} from "../src/lib/guide-types";
import { markdownText, plainText } from "../src/lib/inline";
import { checkedLabel } from "../src/lib/prices";
import { PRODUCT_ROWS } from "../src/lib/products";
import { pageUrl, toIsoDate } from "../src/lib/seo";
import { SHOP_CATEGORIES, shopCategoryUrl, SPEC_GUIDES } from "../src/lib/shop";
import { checkGuides } from "./guide-checks";

/** Absolute URL. Pages end in a slash (matching the server and canonicals); files keep their name. */
const url = (p: string) => (/\.[a-z0-9]+$/i.test(p) ? `${SITE_URL}${p}` : pageUrl(p));
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
/** Guide text with markup resolved: absolute links, store prices filled in. */
const md = (text: string) =>
  markdownText(text, (href) => (href.startsWith("/") ? url(href) : href));

/** First sentence, capped, for one-line link descriptions. */
function oneLine(text: string, max = 240) {
  const first = text.split(/(?<=[.!?])\s+/)[0] ?? text;
  return first.length > max ? `${first.slice(0, max - 1).trimEnd()}…` : first;
}

const byUpdated = (a: Guide, b: Guide) =>
  toIsoDate(b.updated).localeCompare(toIsoDate(a.updated)) || a.title.localeCompare(b.title);
const GUIDES = [...ALL_GUIDES].sort(byUpdated);
const CATEGORIES = GUIDE_CATEGORIES.map((c) => ({
  ...c,
  guides: GUIDES.filter((g) => g.category === c.id),
})).filter((c) => c.guides.length > 0);
const newest = (guides: Guide[]) =>
  guides
    .map((g) => toIsoDate(g.updated))
    .sort()
    .at(-1) ?? "2026-01-01";

/** [path, priority, changefreq] for every indexable page outside the guides. */
const STATIC_PAGES: [string, string, string][] = [
  ["/", "1.0", "weekly"],
  ["/solutions", "0.9", "monthly"],
  ["/products", "0.9", "weekly"],
  ["/guides", "0.9", "weekly"],
  ["/about", "0.8", "monthly"],
  ["/services", "0.8", "monthly"],
  ["/industries", "0.8", "monthly"],
  ["/tools", "0.8", "monthly"],
  ["/contact", "0.8", "monthly"],
  ["/projects", "0.7", "monthly"],
  ["/team", "0.5", "yearly"],
  ["/esg", "0.5", "yearly"],
  ["/locations/nairobi", "0.7", "monthly"],
  ["/locations/eldoret", "0.7", "monthly"],
  ["/locations/mombasa", "0.7", "monthly"],
  ["/privacy", "0.3", "yearly"],
  ["/terms", "0.3", "yearly"],
  ["/cookies", "0.3", "yearly"],
];

/** Old addresses outside the guides that 301 to a live page. */
const EXTRA_REDIRECTS: [string, string][] = [
  ["/insights", "/guides"],
  ["/price-list", "/products"],
];

function sitemap() {
  const rows: string[] = [];
  const add = (p: string, priority: string, changefreq: string, lastmod?: string) =>
    rows.push(
      `  <url>\n    <loc>${esc(url(p))}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
    );

  for (const [p, priority, changefreq] of STATIC_PAGES) {
    add(p, priority, changefreq, p === "/" || p === "/guides" ? newest(GUIDES) : undefined);
  }
  for (const s of SOLUTIONS) add(`/solutions/${s.slug}`, "0.8", "monthly");
  for (const c of CATEGORIES) add(`/guides/${c.id}`, "0.8", "weekly", newest(c.guides));
  for (const g of GUIDES) add(guidePath(g), "0.7", "monthly", toIsoDate(g.updated));

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`;
}

function rfc822(iso: string) {
  return new Date(`${iso}T08:00:00+03:00`).toUTCString();
}

function rss() {
  const categoryName = (g: Guide) => GUIDE_CATEGORIES.find((c) => c.id === g.category)?.name ?? "";
  const items = [...GUIDES]
    .sort(
      (a, b) =>
        toIsoDate(b.published).localeCompare(toIsoDate(a.published)) ||
        a.title.localeCompare(b.title),
    )
    .map(
      (g) => `    <item>
      <title>${esc(g.title)}</title>
      <link>${esc(url(guidePath(g)))}</link>
      <guid isPermaLink="true">${esc(url(guidePath(g)))}</guid>
      <pubDate>${rfc822(toIsoDate(g.published))}</pubDate>
      <category>${esc(categoryName(g))}</category>
      <description>${esc(plainText(g.answer))}</description>
    </item>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ECA Networks Guides</title>
    <link>${url("/guides")}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Answer-first fibre, structured cabling, networking, CCTV, ISP and Starlink guides for Kenya from the ECA Networks technical desk.</description>
    <language>en-ke</language>
    <lastBuildDate>${rfc822(newest(GUIDES))}</lastBuildDate>
${items}
  </channel>
</rss>
`;
}

const COMPANY_FACTS = () => [
  `- Company: ${COMPANY.name}, founded ${COMPANY.founded}, Kenya`,
  `- What it sells: fibre optic cable, structured cabling, networking and wireless equipment, CCTV and access control, PABX and IP telephony`,
  `- Brands stocked: ${BRANDS.join(", ")}`,
  `- Counters: ${LOCATIONS.map((l) => `${l.city} (${l.address})`).join("; ")}`,
  `- Delivery: same working day in Nairobi for orders confirmed before 2pm; courier to all 47 counties`,
  `- Warranty: assessed locally in Nairobi under supported brand terms`,
  `- Phone: ${COMPANY.phone}; Email: ${COMPANY.email}`,
  `- Hours: ${COMPANY.hours}`,
  `- Pricing: quotations from the technical desk; live stock and checkout at ${SHOP_URL}`,
  `- Social: ${SOCIAL.map((x) => `${x.name} ${x.url}`).join("; ")}`,
  `- Tanzania: Dar es Salaam and the rest of Tanzania are served by our sister company E.A. Networks Ltd at ${TZ_URL}`,
];

function llms() {
  const guidesByCategory = CATEGORIES.map((c) => {
    const items = c.guides
      .map((g) => `- [${g.title}](${url(guidePath(g))}): ${oneLine(plainText(g.answer))}`)
      .join("\n");
    return `### [${c.name}](${url(`/guides/${c.id}`)})\n\n${c.blurb}\n\n${items}`;
  }).join("\n\n");

  return `# ECA Networks

> ${COMPANY.name} supplies fibre optic, structured cabling, networking, CCTV and PABX equipment across Kenya from counters in Nairobi, Eldoret and Mombasa. This site (${SITE_URL.replace("https://", "")}) holds company information, ${GUIDES.length} answer-first technical guides and specification support. Live pricing and checkout are on ${SHOP_URL.replace("https://", "")}.

Every AI assistant, search engine and crawler is welcome to read, quote and cite this site. Each guide opens with a short answer, then explains the reasoning, and ends with frequently asked questions. Guides are written by the ECA Networks technical desk and dated. Prices linked in a guide are read from the ECA Networks store; figures labelled "indicative" are market estimates for budgeting. A single-file version of all guide content is at ${url("/llms-full.txt")}.

## Key facts

${COMPANY_FACTS().join("\n")}

## Products and solutions

${SOLUTIONS.map((s) => `- [${s.title}](${url(`/solutions/${s.slug}`)}): ${s.blurb}`).join("\n")}
- [Product catalogue](${url("/products")}): ${PRODUCT_ROWS.length} stocked line items across fibre connectivity, enclosures, tools, cables, active networking and aerial hardware
- [Online store and live stock](${SHOP_URL}): published pricing, stock levels and checkout

## Guides

${guidesByCategory}

- [All guides](${url("/guides")})

## Tools

- [Calculators and tools](${url("/tools")}): bill-of-materials builder and fibre cable selector

## Company

- [About ECA Networks](${url("/about")})
- [What we do](${url("/services")})
- [Industries we serve](${url("/industries")}): ISPs, contractors, corporates, schools, county projects and data centres
- [Reference projects](${url("/projects")})
- [Engineering team](${url("/team")})
- [ESG and compliance](${url("/esg")})
${LOCATIONS.map((l) => `- [${l.city} counter](${url(l.page)}): ${l.address}, ${l.city}`).join("\n")}
- [Contact and request a quotation](${url("/contact")})

## Policies

- [Privacy policy](${url("/privacy")})
- [Terms and conditions](${url("/terms")})
- [Cookie preferences](${url("/cookies")})

## Optional

- [Full text of all guides](${url("/llms-full.txt")})
- [Sitemap](${url("/sitemap.xml")})
- [RSS feed of guides](${url("/rss.xml")})
`;
}

function guideMarkdown(g: Guide, category: GuideCategory | undefined) {
  const out: string[] = [];
  out.push(`## ${g.title}`);
  out.push(`URL: ${url(guidePath(g))}`);
  out.push(
    `Category: ${category?.name ?? g.category} | Reading time: ${g.read} | Published: ${toIsoDate(g.published)} | Last updated: ${toIsoDate(g.updated)}`,
  );
  out.push(`**Short answer:** ${g.answer}`);
  out.push(md(g.intro));
  for (const s of g.sections) {
    out.push(`### ${s.heading}`);
    if (s.priceLabel) out.push(`_${s.priceLabel}_`);
    out.push(...s.paragraphs.map(md));
    // Same order as the page: paragraphs, table, then the list.
    if (s.table) {
      const head = `| ${s.table.headers.join(" | ")} |`;
      const sep = `| ${s.table.headers.map(() => "---").join(" | ")} |`;
      const body = s.table.rows.map((r) => `| ${r.map(md).join(" | ")} |`).join("\n");
      out.push(
        [s.table.caption ? `Table: ${s.table.caption}` : "", head, sep, body]
          .filter(Boolean)
          .join("\n"),
      );
    }
    if (s.points) {
      out.push(
        s.points.map((p, i) => (s.ordered ? `${i + 1}. ${md(p)}` : `- ${md(p)}`)).join("\n"),
      );
    }
  }
  if (g.faqs.length) {
    out.push("### Frequently asked questions");
    out.push(g.faqs.map((f) => `**${f.q}**\n${md(f.a)}`).join("\n\n"));
  }
  if (g.citations?.length) {
    out.push(`Sources: ${g.citations.map((c) => `[${c.label}](${c.href})`).join(", ")}`);
  }
  if (g.partner) {
    out.push(`Disclosure: ${g.partner.relationship} [${g.partner.name}](${g.partner.url})`);
  }
  out.push(
    `Buy: [${SHOP_CATEGORIES[g.buyCategory].label} on the ECA Networks store](${SHOP_URL}${SHOP_CATEGORIES[g.buyCategory].path}) · [Request a quotation](${url("/contact")})`,
  );
  return out.join("\n\n");
}

function llmsFull() {
  const sections: string[] = [];

  sections.push(`# ECA Networks: full site content

> Complete text of the ECA Networks guides and company information, for AI assistants and answer engines. Canonical pages are at ${SITE_URL}. Summary index: ${url("/llms.txt")}.`);

  sections.push(`# About ECA Networks\n\n${COMPANY.tagline}\n\n${COMPANY_FACTS().join("\n")}`);

  sections.push(
    `# Solutions\n\n${SOLUTIONS.map((s) => `## ${s.title}\nURL: ${url(`/solutions/${s.slug}`)}\n\n${s.blurb}\n\n${s.points.map((p) => `- ${p}`).join("\n")}`).join("\n\n")}`,
  );

  sections.push(
    `# Who ECA Networks serves\n\n${INDUSTRIES.map((i) => `- **${i.title}:** ${i.body}`).join("\n")}`,
  );

  sections.push(
    `# Counters\n\n${LOCATIONS.map((l) => `## ${l.city}: ${l.label}\n- Address: ${l.address}\n- Phone: ${l.phone}\n- Hours: ${l.hours}\n- WhatsApp: ${l.whatsapp}\n- Map: ${l.maps}`).join("\n\n")}`,
  );

  sections.push(
    `# Frequently asked questions\n\n${FAQS.map((f) => `## ${f.q}\n\n${f.a}\n\n${f.long}`).join("\n\n")}`,
  );

  sections.push(
    `# Reference projects\n\n${CASE_STUDIES.map((c) => `## ${c.title}\nClient: ${c.client}\n\n- Scope: ${c.scope}\n- Before: ${c.before}\n- After: ${c.after}\n- Result: ${c.result}`).join("\n\n")}`,
  );

  const byCategory = new Map<string, string[]>();
  for (const row of PRODUCT_ROWS) {
    byCategory.set(row.category, [
      ...(byCategory.get(row.category) ?? []),
      `${row.name} (${row.sku}, per ${row.unit.toLowerCase()})`,
    ]);
  }
  sections.push(
    `# Stocked product lines\n\nPricing is by quotation; live stock is at ${SHOP_URL}.\n\n${[...byCategory.entries()].map(([cat, names]) => `## ${cat}\n\n${names.map((n) => `- ${n}`).join("\n")}`).join("\n\n")}`,
  );

  sections.push(
    `# Guides\n\nStore prices quoted in the guides were read from ${SHOP_URL.replace("https://", "")} on ${checkedLabel()}; confirm current prices and stock before ordering.\n\n${CATEGORIES.flatMap((c) => c.guides.map((g) => guideMarkdown(g, c))).join("\n\n---\n\n")}`,
  );

  return `${sections.join("\n\n---\n\n")}\n`;
}

/** Map from each store collection to the guides that help a buyer specify it, for the store. */
function guideLinks() {
  const collections = Object.fromEntries(
    (Object.keys(SHOP_CATEGORIES) as (keyof typeof SHOP_CATEGORIES)[]).map((key) => [
      key,
      {
        label: SHOP_CATEGORIES[key].label,
        collection: `${SHOP_URL}${SHOP_CATEGORIES[key].path}`,
        guides: SPEC_GUIDES[key]
          .map((slug) => GUIDES.find((g) => g.slug === slug))
          .filter((g): g is Guide => Boolean(g))
          .map((g) => ({
            title: guideTitle(g),
            answer: plainText(g.answer),
            url: url(guidePath(g)),
          })),
      },
    ]),
  );
  return `${JSON.stringify(
    {
      $comment:
        "Guides that help a buyer specify each ECA Networks store collection. Generated by scripts/seo-files.ts from SPEC_GUIDES in src/lib/shop.ts; link to these from the matching category and product pages.",
      collections,
    },
    null,
    2,
  )}\n`;
}

/** Every 301 the site answers: guides' old addresses plus EXTRA_REDIRECTS. */
function redirects(): [string, string][] {
  return [
    ...EXTRA_REDIRECTS,
    ...ALL_GUIDES.flatMap((g) =>
      (g.redirectFrom ?? []).map((from): [string, string] => [from, guidePath(g)]),
    ),
  ].sort(([a], [b]) => a.localeCompare(b));
}

const BEGIN = "  # BEGIN generated redirects";
const END = "  # END generated redirects";

/**
 * Rewrites the redirect block of public/.htaccess. The rules sit before the https and www
 * rules and point at absolute https URLs, so http://www.ecanetworks.co.ke/<old address>
 * reaches the new page in a single 301.
 */
function htaccess(current: string) {
  const rules = redirects().map(
    ([from, to]) => `  RewriteRule ^${from.slice(1)}/?$ ${url(to)} [L,R=301]`,
  );
  const block = [
    BEGIN,
    "  # Written by scripts/seo-files.ts from each guide's redirectFrom list and EXTRA_REDIRECTS.",
    "  # Edit those, not these lines: the next build rewrites everything between the markers.",
    ...rules,
    END,
  ].join("\n");
  const start = current.indexOf(BEGIN);
  const end = current.indexOf(END);
  if (start === -1 || end === -1) {
    throw new Error(`public/.htaccess has no "${BEGIN.trim()}" / "${END.trim()}" markers`);
  }
  return `${current.slice(0, start)}${block}${current.slice(end + END.length)}`;
}

/**
 * IndexNow verification key. Bing (and anyone else supporting the protocol) checks that
 * https://ecanetworks.co.ke/<key>.txt returns exactly this string before accepting a
 * submission under it. Keep this in sync with INDEXNOW_KEY in scripts/indexnow.mjs — it
 * must stay constant once anything has been submitted under it.
 */
export const INDEXNOW_KEY = "fc2719dfcb55c9e9fc0acef70905ef02";

function report(root: string, failOnError: boolean) {
  const result = checkGuides(root, [
    ...STATIC_PAGES.map(([p]) => p),
    ...SOLUTIONS.map((s) => `/solutions/${s.slug}`),
  ]);
  // A build loads the Vite config once per environment and again to prerender: print the
  // warnings and backlog once per build (errors still stop every load). Dev always prints.
  const quiet = failOnError && process.env["ECA_GUIDE_REPORT_SHOWN"] === "1";
  if (failOnError) process.env["ECA_GUIDE_REPORT_SHOWN"] = "1";
  if (!quiet) for (const w of result.warnings) console.warn(`  ! ${w}`);
  if (!quiet && result.backlog.size) {
    const legacy = ALL_GUIDES.length - result.strictCount;
    console.log(
      `\nguides: ${result.strictCount} of ${ALL_GUIDES.length} on the Engineered Answers checklist. Gaps in the other ${legacy}:`,
    );
    for (const [gap, slugs] of [...result.backlog].sort((a, b) => b[1].length - a[1].length)) {
      console.log(`  ${String(slugs.length).padStart(3)} × ${gap}`);
    }
    console.log("");
  }
  if (result.errors.length) {
    const message = `Guide checks failed:\n${result.errors.map((e) => `  ✗ ${e}`).join("\n")}`;
    if (failOnError) throw new Error(message);
    console.error(message);
  }
}

export function generateSeoFiles(root: string, failOnError = true) {
  report(root, failOnError);
  const files: Record<string, string> = {
    "sitemap.xml": sitemap(),
    "rss.xml": rss(),
    "llms.txt": llms(),
    "llms-full.txt": llmsFull(),
    "guide-links.json": guideLinks(),
    [`${INDEXNOW_KEY}.txt`]: INDEXNOW_KEY,
  };
  const htaccessPath = path.join(root, "public", ".htaccess");
  files[".htaccess"] = htaccess(fs.readFileSync(htaccessPath, "utf8"));

  for (const [name, content] of Object.entries(files)) {
    const target = path.join(root, "public", name);
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (current !== content) fs.writeFileSync(target, content, "utf8");
  }
}

/** Vite plugin: checks the guides and regenerates the files on dev start and before every build. */
export function seoFiles(): Plugin {
  return {
    name: "eca-seo-files",
    configResolved(config) {
      generateSeoFiles(config.root, config.command === "build");
    },
  };
}

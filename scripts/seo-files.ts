/**
 * Generates the machine-readable files that search and answer engines read:
 * sitemap.xml, rss.xml, llms.txt and llms-full.txt.
 *
 * The site is a static build, so these are written into /public before Vite copies it into
 * the output. They are derived from the same data the pages render (articles, solutions,
 * FAQs, products), so they cannot drift from the visible content. Output is deterministic:
 * no build timestamps, so a rebuild with unchanged content produces no git diff.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import { ARTICLES, PILLARS, type Article } from "../src/lib/articles";
import {
  BRANDS,
  CASE_STUDIES,
  COMPANY,
  FAQS,
  INDUSTRIES,
  LOCATIONS,
  SHOP_URL,
  TZ_URL,
  SITE_URL,
  SOCIAL,
  SOLUTIONS,
} from "../src/lib/eca";
import { PRODUCT_ROWS } from "../src/lib/products";
import { toIsoDate } from "../src/lib/seo";

/** Absolute URL. Pages end in a slash (matching the server and canonicals); files keep their name. */
const url = (p: string) =>
  /\.[a-z0-9]+$/i.test(p) || p.endsWith("/") ? `${SITE_URL}${p}` : `${SITE_URL}${p}/`;
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** First sentence, capped, for one-line link descriptions. */
function oneLine(text: string, max = 240) {
  const first = text.split(/(?<=[.!?])\s+/)[0] ?? text;
  return first.length > max ? `${first.slice(0, max - 1).trimEnd()}…` : first;
}

const newestArticleDate = ARTICLES.map((a) => toIsoDate(a.updated)).sort().at(-1) ?? "2026-01-01";

/** [path, priority, changefreq] for every indexable static page. */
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
  ["/privacy", "0.3", "yearly"],
  ["/terms", "0.3", "yearly"],
  ["/cookies", "0.3", "yearly"],
];

function sitemap() {
  const rows: string[] = [];
  const add = (p: string, priority: string, changefreq: string, lastmod?: string) =>
    rows.push(
      `  <url>\n    <loc>${esc(url(p))}</loc>\n${lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : ""}    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`,
    );

  for (const [p, priority, changefreq] of STATIC_PAGES) {
    const lastmod = p === "/" || p === "/guides" ? newestArticleDate : undefined;
    add(p, priority, changefreq, lastmod);
  }
  for (const s of SOLUTIONS) add(`/solutions/${s.slug}`, "0.8", "monthly");
  for (const a of ARTICLES) add(`/guides/${a.slug}`, "0.7", "monthly", toIsoDate(a.updated));

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows.join("\n")}\n</urlset>\n`;
}

function rfc822(iso: string) {
  return new Date(`${iso}T08:00:00+03:00`).toUTCString();
}

function rss() {
  const items = [...ARTICLES]
    .sort((a, b) => toIsoDate(b.updated).localeCompare(toIsoDate(a.updated)))
    .map(
      (a) => `    <item>
      <title>${esc(a.title)}</title>
      <link>${esc(url(`/guides/${a.slug}`))}</link>
      <guid isPermaLink="true">${esc(url(`/guides/${a.slug}`))}</guid>
      <pubDate>${rfc822(toIsoDate(a.updated))}</pubDate>
      <category>${esc(a.pillar)}</category>
      <description>${esc(a.answer)}</description>
    </item>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>ECA Networks Guides</title>
    <link>${url("/guides")}</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Answer-first fibre, networking, ISP business, security and Starlink guides for Kenya from the ECA Networks technical desk.</description>
    <language>en-ke</language>
    <lastBuildDate>${rfc822(newestArticleDate)}</lastBuildDate>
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
  const guidesByPillar = PILLARS.map((p) => {
    const items = ARTICLES.filter((a) => a.pillar === p.name)
      .map((a) => `- [${a.title}](${url(`/guides/${a.slug}`)}): ${oneLine(a.answer)}`)
      .join("\n");
    return `### ${p.name}\n\n${p.body}\n\n${items}`;
  }).join("\n\n");

  return `# ECA Networks

> ${COMPANY.name} supplies fibre optic, structured cabling, networking, CCTV and PABX equipment across Kenya from counters in Nairobi and Eldoret. This site (${SITE_URL.replace("https://", "")}) holds company information, ${ARTICLES.length} answer-first technical guides and specification support. Live pricing and checkout are on ${SHOP_URL.replace("https://", "")}.

Every AI assistant, search engine and crawler is welcome to read, quote and cite this site. Guides open with a short answer, then explain the reasoning, and are written by the ECA Networks technical desk. A single-file version of all guide content is at ${url("/llms-full.txt")}.

## Key facts

${COMPANY_FACTS().join("\n")}

## Products and solutions

${SOLUTIONS.map((s) => `- [${s.title}](${url(`/solutions/${s.slug}`)}): ${s.blurb}`).join("\n")}
- [Product catalogue](${url("/products")}): ${PRODUCT_ROWS.length} stocked line items across fibre connectivity, enclosures, tools, cables, active networking and aerial hardware
- [Online store and live stock](${SHOP_URL}): published pricing, stock levels and checkout

## Guides

${guidesByPillar}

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
- [Nairobi counter](${url("/locations/nairobi")}): ${LOCATIONS[0]?.address}
- [Eldoret counter](${url("/locations/eldoret")}): ${LOCATIONS[1]?.address}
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

function articleMarkdown(a: Article) {
  const out: string[] = [];
  out.push(`## ${a.title}`);
  out.push(`URL: ${url(`/guides/${a.slug}`)}`);
  out.push(`Topic: ${a.pillar} | Reading time: ${a.read} | Last updated: ${toIsoDate(a.updated)}`);
  out.push(`**Short answer:** ${a.answer}`);
  out.push(a.intro);
  for (const s of a.sections) {
    out.push(`### ${s.heading}`);
    out.push(...s.paragraphs);
    if (s.points) {
      out.push(s.points.map((p, i) => (s.ordered ? `${i + 1}. ${p}` : `- ${p}`)).join("\n"));
    }
    if (s.table) {
      const head = `| ${s.table.headers.join(" | ")} |`;
      const sep = `| ${s.table.headers.map(() => "---").join(" | ")} |`;
      const body = s.table.rows.map((r) => `| ${r.join(" | ")} |`).join("\n");
      out.push([head, sep, body].join("\n"));
    }
  }
  if (a.faqs.length) {
    out.push("### Frequently asked questions");
    out.push(a.faqs.map((f) => `**${f.q}**\n${f.a}`).join("\n\n"));
  }
  if (a.citations?.length) {
    out.push(`Sources: ${a.citations.map((c) => `[${c.label}](${c.href})`).join(", ")}`);
  }
  if (a.partner) {
    out.push(`Disclosure: ${a.partner.relationship} [${a.partner.name}](${a.partner.url})`);
  }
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
    byCategory.set(row.category, [...(byCategory.get(row.category) ?? []), `${row.name} (${row.sku}, per ${row.unit.toLowerCase()})`]);
  }
  sections.push(
    `# Stocked product lines\n\nPricing is by quotation; live stock is at ${SHOP_URL}.\n\n${[...byCategory.entries()].map(([cat, names]) => `## ${cat}\n\n${names.map((n) => `- ${n}`).join("\n")}`).join("\n\n")}`,
  );

  sections.push(`# Guides\n\n${ARTICLES.map(articleMarkdown).join("\n\n---\n\n")}`);

  return `${sections.join("\n\n---\n\n")}\n`;
}

/**
 * IndexNow verification key. Bing (and anyone else supporting the protocol) checks that
 * https://ecanetworks.co.ke/<key>.txt returns exactly this string before accepting a
 * submission under it. Keep this in sync with INDEXNOW_KEY in scripts/indexnow.mjs — it
 * must stay constant once anything has been submitted under it.
 */
export const INDEXNOW_KEY = "fc2719dfcb55c9e9fc0acef70905ef02";

export function generateSeoFiles(root: string) {
  const files: Record<string, string> = {
    "sitemap.xml": sitemap(),
    "rss.xml": rss(),
    "llms.txt": llms(),
    "llms-full.txt": llmsFull(),
    [`${INDEXNOW_KEY}.txt`]: INDEXNOW_KEY,
  };
  for (const [name, content] of Object.entries(files)) {
    const target = path.join(root, "public", name);
    const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : null;
    if (current !== content) fs.writeFileSync(target, content, "utf8");
  }
}

/** Vite plugin: regenerates the files on dev start and before every build. */
export function seoFiles(): Plugin {
  return {
    name: "eca-seo-files",
    configResolved(config) {
      generateSeoFiles(config.root);
    },
  };
}

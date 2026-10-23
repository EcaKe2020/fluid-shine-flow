#!/usr/bin/env node
/**
 * Deploy-time SEO check, run automatically after `npm run build` (see "postbuild" in
 * package.json). Walks every prerendered page in dist/client and checks the things that
 * actually cause Search Console / Bing Webmaster Tools errors: missing or inconsistent
 * canonicals, broken internal links, bad structured data, wrong heading counts, and a
 * trailing-slash mismatch against the .htaccess normalization rules.
 *
 * Exits non-zero (fails the build) on real correctness bugs. Length/uniqueness issues are
 * printed as warnings only, since a slightly-long title isn't worth blocking a deploy over.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(root, "dist", "client");
const SITE_URL = "https://ecanetworks.co.ke";

if (!fs.existsSync(DIST)) {
  console.error(`seo-audit: ${DIST} doesn't exist — run \`npm run build\` first.`);
  process.exit(1);
}

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [full];
  });
}

const unescapeHtml = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&");

const htmlFiles = walk(DIST).filter((f) => f.endsWith(".html"));
const allFiles = new Set(walk(DIST).map((f) => path.relative(DIST, f).split(path.sep).join("/")));
// Not real routes: the standalone Apache ErrorDocument target, and the old /price-list URL,
// which .htaccess 301s to /products before this static file is ever served.
const SKIP_ROUTES = new Set(["/404", "/price-list"]);

/** Does an internal absolute path (e.g. "/guides/foo") resolve to a real built file? */
function pathExists(urlPath) {
  const clean = urlPath.split("#")[0].split("?")[0];
  if (clean === "/" || clean === "") return allFiles.has("index.html");
  const trimmed = clean.replace(/^\//, "").replace(/\/$/, "");
  return (
    allFiles.has(`${trimmed}/index.html`) ||
    allFiles.has(trimmed) ||
    allFiles.has(`${trimmed}.html`)
  );
}

const errors = [];
const warnings = [];
const titles = new Map();
const canonicals = new Map();

let checked = 0;
for (const file of htmlFiles) {
  const rel = "/" + path.relative(DIST, file).split(path.sep).join("/");
  const routePath = rel.replace(/\.html$/, "").replace(/\/index$/, "") || "/";
  if (SKIP_ROUTES.has(routePath)) continue;
  checked++;
  const html = fs.readFileSync(file, "utf8");

  // --- structured data ---
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(unescapeHtml(m[1]));
    } catch (e) {
      errors.push(`${routePath}: invalid JSON-LD (${e.message.slice(0, 80)})`);
    }
  }

  // --- canonical ---
  const canonMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canonMatch) {
    errors.push(`${routePath}: missing canonical link`);
  } else {
    const canon = unescapeHtml(canonMatch[1]);
    if (!canon.startsWith(SITE_URL)) {
      errors.push(`${routePath}: canonical is not an absolute ${SITE_URL} URL (${canon})`);
    } else {
      const canonPath = canon.slice(SITE_URL.length) || "/";
      if (canonPath !== routePath) {
        errors.push(`${routePath}: canonical points elsewhere (${canonPath})`);
      }
      if (canonPath !== "/" && canonPath.endsWith("/")) {
        errors.push(`${routePath}: canonical has a trailing slash (${canonPath}), .htaccess policy is no trailing slash`);
      }
      const prior = canonicals.get(canon);
      if (prior && prior !== routePath) warnings.push(`duplicate canonical "${canon}": ${prior} and ${routePath}`);
      canonicals.set(canon, routePath);
    }
  }

  // --- title / description ---
  const title = unescapeHtml((html.match(/<title>([^<]*)<\/title>/) || [])[1] || "");
  if (!title) errors.push(`${routePath}: missing <title>`);
  else if (title.length > 70) warnings.push(`${routePath}: title is ${title.length} chars ("${title}")`);
  titles.set(title, [...(titles.get(title) ?? []), routePath]);

  const desc = (html.match(/name="description" content="([^"]*)"/) || [])[1];
  if (!desc) errors.push(`${routePath}: missing meta description`);
  else if (desc.length > 175) warnings.push(`${routePath}: description is ${desc.length} chars`);

  // --- headings ---
  const h1Count = (html.match(/<h1[ >]/g) || []).length;
  if (h1Count !== 1) errors.push(`${routePath}: has ${h1Count} <h1> elements, expected 1`);

  // --- og:image ---
  if (!/property="og:image"/.test(html)) warnings.push(`${routePath}: missing og:image`);

  // --- internal links: trailing slash + broken target ---
  for (const m of html.matchAll(/<a\s[^>]*href="(\/[^"#]*)[^"]*"/g)) {
    const href = unescapeHtml(m[1]);
    if (href === "/") continue;
    if (href.endsWith("/")) warnings.push(`${routePath}: internal link with trailing slash (${href})`);
    if (!pathExists(href)) errors.push(`${routePath}: broken internal link to ${href}`);
  }
}

for (const [title, pages] of titles) {
  if (pages.length > 1) warnings.push(`duplicate <title> "${title}": ${pages.join(", ")}`);
}

console.log(`seo-audit: checked ${checked} pages (skipped ${htmlFiles.length - checked} non-route files)`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of warnings) console.log(`  ! ${w}`);
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  for (const e of errors) console.log(`  ✗ ${e}`);
  console.log("\nseo-audit failed.");
  process.exit(1);
}
console.log("seo-audit passed.");

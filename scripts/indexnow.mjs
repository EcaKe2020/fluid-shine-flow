#!/usr/bin/env node
/**
 * Tells Bing (and any other IndexNow-compatible engine) that pages on ecanetworks.co.ke
 * have changed, instead of waiting for the next crawl.
 *
 * Run this AFTER deploying a build to the live domain, not against localhost — IndexNow
 * fetches https://ecanetworks.co.ke/<key>.txt itself to verify the submission, so the key
 * file has to already be live.
 *
 * Usage:
 *   node scripts/indexnow.mjs                 submit every URL in public/sitemap.xml
 *   node scripts/indexnow.mjs /guides/fibre/adss-span-rating/ /about/   submit only these pages
 *
 * Keep INDEXNOW_KEY in sync with scripts/seo-files.ts — it must stay constant once
 * anything has been submitted under it.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "ecanetworks.co.ke";
const INDEXNOW_KEY = "fc2719dfcb55c9e9fc0acef70905ef02";
const root = path.dirname(fileURLToPath(import.meta.url)) + "/..";

function urlsFromSitemap() {
  const file = path.join(root, "public", "sitemap.xml");
  const xml = fs.readFileSync(file, "utf8");
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].replace(/&amp;/g, "&"),
  );
}

const argPaths = process.argv.slice(2);
const urlList = argPaths.length
  ? argPaths.map((p) => {
      // Page URLs end in a slash (the form that answers 200); files keep their name.
      const withLead = p.startsWith("/") ? p : `/${p}`;
      const page = /\.[a-z0-9]+$/i.test(withLead) || withLead.endsWith("/") ? withLead : `${withLead}/`;
      return `https://${HOST}${page}`;
    })
  : urlsFromSitemap();

if (urlList.length === 0) {
  console.error("Nothing to submit (public/sitemap.xml has no <loc> entries — run `npm run build` first).");
  process.exit(1);
}

console.log(`Submitting ${urlList.length} URL(s) to IndexNow as ${HOST}...`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: INDEXNOW_KEY,
    keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
    urlList,
  }),
});

const body = await res.text();
console.log(`IndexNow responded ${res.status} ${res.statusText}${body ? `: ${body}` : ""}`);

// 200/202 = accepted. 400/403 mean the key file isn't fetchable yet or the host doesn't match
// what's deployed — check https://ecanetworks.co.ke/<key>.txt directly if you see those.
if (res.status !== 200 && res.status !== 202) process.exit(1);

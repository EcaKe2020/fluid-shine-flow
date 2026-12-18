#!/usr/bin/env node
/**
 * Builds the web-sized copies of our photography into src/assets/optimized/.
 *
 *   npm run images:optimize
 *
 * Several originals are straight off a camera (up to 5760 x 3840 px) but are shown as cards
 * about 600 px wide. Shipping the originals costs visitors on mobile data hundreds of KB per
 * card and makes phones decode 20+ megapixel images. This writes, for each source:
 *
 *   <name>-480.avif / -480.webp / -960.avif / -960.webp   16:9 card crops for srcset
 *   <name>-og.jpg                                         1200 x 630 social preview (JPEG,
 *                                                         because WhatsApp and LinkedIn
 *                                                         previews don't reliably take WebP)
 *
 * (The homepage hero slides stay as hand-tuned 1200 x 1600 WebP: AVIF came out no smaller
 * for those busy photos at matching quality, so it would only add bytes and complexity.)
 *
 * The outputs are committed, so `npm run build` never needs sharp. Re-run this only when a
 * source photo changes or a new one is added to the lists below. Output is deterministic.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(root, "src", "assets");
const OUT = path.join(SRC, "optimized");

/** Photos used on guide cards and as guide social images. */
const CARDS = [
  "about2.webp",
  "about3.webp",
  "about6.webp",
  "aerial.jpg",
  "counter.jpg",
  "hero1.webp",
  "hero3.webp",
  "hero4.webp",
  "hero5.webp",
  "hero6.webp",
  "light-cabinet.jpg",
  "light-router.jpg",
  "light-splicer.jpg",
  "light-spool.jpg",
  "light-switch.jpg",
  "logistics.jpg",
  "product-cabinet.jpg",
  "product-router.jpg",
  "product-splicer.jpg",
  "product-spool.jpg",
  "product-switch.jpg",
  "rack.jpg",
  "splicing.jpg",
  "warehouse.jpg",
];

const CARD_WIDTHS = [480, 960];
const AVIF = { quality: 50, effort: 6 };
const WEBP = { quality: 72, effort: 6 };

fs.mkdirSync(OUT, { recursive: true });
const base = (file) => file.replace(/\.[a-z]+$/i, "");
let written = 0;
let before = 0;
let after = 0;

async function write(pipeline, file) {
  const buf = await pipeline.toBuffer();
  fs.writeFileSync(path.join(OUT, file), buf);
  written++;
  return buf.length;
}

for (const file of CARDS) {
  const input = path.join(SRC, file);
  before += fs.statSync(input).size;
  const img = () => sharp(input).rotate();
  for (const w of CARD_WIDTHS) {
    const h = Math.round((w * 9) / 16);
    const resized = () => img().resize(w, h, { fit: "cover", position: "centre" });
    const a = await write(resized().avif(AVIF), `${base(file)}-${w}.avif`);
    await write(resized().webp(WEBP), `${base(file)}-${w}.webp`);
    if (w === 960) after += a;
  }
  await write(
    img()
      .resize(1200, 630, { fit: "cover", position: "centre" })
      .jpeg({ quality: 80, mozjpeg: true }),
    `${base(file)}-og.jpg`,
  );
}

console.log(
  `images:optimize wrote ${written} files. Card sources ${(before / 1024 / 1024).toFixed(1)} MB -> ${(after / 1024).toFixed(0)} KB at 960w AVIF.`,
);

# Seasonal theme: Christmas 2026

The site carries a festive theme from **1 December 2026 to 5 January 2027** (Nairobi time).
It does four things:

- swaps the announcement bar for an evergreen and gold ribbon: "Order before 2pm for same-day
  dispatch this festive season · working days", plus a "Get a quote" link;
- adds a gold line on the trust bar's same-day dispatch item;
- puts a Santa hat on the "A" of the header logo, on every page;
- on the home page only, adds a "Feliz Navidad" greeting card above the main hero, in the
  style of ECA's Christmas poster: a white card with a logo-blue frame, gold stars, a
  Christmas tree, the poster's message and two buttons (Get a Quote, Shop online).

Nothing in it animates, there's no pop-up, and nothing moves once the page has painted.

## The switch

One line in `src/config/seasonal.ts`:

```ts
export const SEASONAL_THEME: string | null = "christmas2026";
```

| Setting                     | Result                                                                              |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `"christmas2026"`           | The theme is built in. Each visitor's browser shows it only inside the date window. |
| `null`, or the line deleted | The build contains none of the theme: no CSS, no markup, no script, no pictures.    |

After **5 January** the theme switches itself off in the browser, with no deploy. The
default announcement bar comes back, the hat and greeting disappear, and the pictures stop
downloading. Set the flag to `null` at the next deploy anyway (11 January in
`measurement.md`): until then every page still carries the theme's code (see "Measured"
below).

## Preview and test

- `https://ecanetworks.co.ke/?season=preview` shows the theme outside its window. Use it to
  check the theme before 1 December next year.
- `?season=off` hides it inside the window, for comparison screenshots.
- The build log says what it built: `Seasonal theme "christmas2026" is built in and shows
2026-12-01 to 2027-01-05 (Nairobi time).` If you build after the end date, it warns you to
  remove the flag.

## How it is built

| File                                    | Role                                                                                                                                                                       |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/config/seasonal.ts`                | The flag.                                                                                                                                                                  |
| `scripts/seasonal-theme.ts`             | Vite plugin. It points the import `virtual:seasonal-theme` at the theme folder, or at `src/seasonal/off.ts` when the flag is off. It also checks the folder and its dates. |
| `src/seasonal/christmas2026/season.ts`  | Theme id and date window.                                                                                                                                                  |
| `src/seasonal/christmas2026/theme.css`  | Colours, ribbon, hat and greeting styles, all scoped to `html[data-season="christmas2026"]`.                                                                               |
| `src/seasonal/christmas2026/Ribbon.tsx` | Ribbon markup: a long line on desktop and a short one on phones.                                                                                                           |
| `src/seasonal/christmas2026/Hero.tsx`   | The "Feliz Navidad" greeting. The gold stars are drawn in SVG, not downloaded.                                                                                             |
| `src/seasonal/christmas2026/images/`    | The hat and tree pictures, and their full-size sources in `images/source/`.                                                                                                |
| `src/seasonal/christmas2026/index.ts`   | Exports the CSS (with the pictures as CSS variables), the date-check script, the ribbon and the greeting.                                                                  |
| `src/seasonal/off.ts`                   | The "no theme" module: everything `null`.                                                                                                                                  |

A tiny script in the page `<head>` sets `data-season` on `<html>` only inside the window,
before the page paints. The CSS is inline in the same `<head>`. A cached page therefore always
carries its own theme, or none, and can't be left half-themed if the flag changes between
deploys. HTML is served with `max-age=0`, so visitors get the current version on their next
visit.

Nothing shifts when the theme is on:

- The ribbon sits inside the existing 40 px announcement bar, in the same box.
- The hat is drawn over the logo link (a CSS `::after`), so the logo and header don't move.
- The greeting is in the page's HTML and shown from the first paint, with a size set by its
  own text, so it never pops in.

### The pictures

The hat and tree are CSS background images, not `<img>` tags. A browser downloads a
background only when a rule using it applies to something on the page. The rules apply only
under `html[data-season="christmas2026"]`, so outside the window nobody downloads them, and the
tree, which is only in the greeting, downloads only on the home page. `index.ts` imports the
files with `?no-inline`; without it Vite would paste the small hat into the CSS as base64,
and every visitor would download it all year.

They were made from the transparent PNGs ECA supplied with its Christmas poster:

1. Tree (746 × 1003): removed the faint white haze around the tree and the glow around the
   star on top (near-white pixels that are partly see-through), then trimmed the empty edges.
2. Resized to 240 px wide and saved as AVIF (quality 34, 11.3 KB) and WebP (quality 55,
   alpha quality 60, 16.9 KB). Browsers that can read `image-set()` with `type()` get the
   AVIF; the rest get the WebP.
3. Hat (131 × 118): trimmed, resized to 96 px wide, saved as WebP (quality 82, 3.1 KB).

The tree is drawn at most 240 px wide, so one 240 px file serves every screen. On high-density
desktop screens it looks slightly soft. A sharper 2x copy would cost at least 19 KB more,
which would take the home page past the 20 KB budget.

### Layout of the greeting

| Screen width  | Layout                                                                                         |
| ------------- | ---------------------------------------------------------------------------------------------- |
| under 640 px  | Words across the top; the two buttons, a little smaller, stacked beside a ~90–128 px tree.     |
| 640 – 1023 px | The same, with a 160 px tree and the buttons side by side.                                     |
| 1024 px up    | Words and buttons on the left, a 240 px tree standing on the card's bottom edge, on the right. |

The greeting uses `<p>` tags, not headings, so the page's `<h1>` stays the main hero's.
"Feliz Navidad" is marked `lang="es"`, so screen readers pronounce it as Spanish.

## Measured (18 Dec 2026 build)

| Check                                                 | Result                                                                                                                                                                                                                                                                                         |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Added weight, home page                               | ≈ 19.2 KB: inline CSS 1.7 KB and script 0.2 KB gzipped, JavaScript +2.9 KB gzipped, hat 3.1 KB, tree 11.3 KB. Budget: under 20 KB.                                                                                                                                                             |
| Added weight, other pages                             | CSS, script and hat 5 KB, no tree. JavaScript changes by −6 to +5.7 KB gzipped, because the bundler regroups shared code when the theme is on: guide pages +5.7 KB, guide categories and solutions +2.6 KB, products, contact and tools about 6 KB less. So at most ≈ 10.7 KB, on guide pages. |
| JavaScript per page with the theme on                 | 131.5 – 147.3 KB gzipped, all under the 150 KB target.                                                                                                                                                                                                                                         |
| Contrast on evergreen `#0f3d2e` (WCAG AA needs 4.5:1) | Cream text 11.3:1, gold 6.3:1, sage 8.5:1                                                                                                                                                                                                                                                      |
| Contrast on the white greeting card                   | Logo blue `#0b5ca8` 6.8:1, grey label `#4b5a6c` 7.1:1, body text `#172433` 15.7:1                                                                                                                                                                                                              |
| Layout shift                                          | 0 on the home page at 360, 390, 768, 1024 and 1366 px wide, theme on and off; 0.002 on a guide page                                                                                                                                                                                            |
| Downloads                                             | Home: hat and the 240 px AVIF tree. Guide page: hat only. `?season=off`: neither.                                                                                                                                                                                                              |
| Flag set to `null`                                    | Build passes. Searching `dist/` for `data-season`, `season-ribbon`, `season-hero`, `festive`, `christmas2026`, `SeasonRibbon`, `SeasonHero`, `Feliz Navidad`, `santa-hat` and `tree-240` finds nothing.                                                                                        |

## Next season

1. Copy `src/seasonal/christmas2026/` to a new folder, such as `src/seasonal/easter2027/`.
2. Change the id and dates in its `season.ts`, and the `data-season` value and dates in its
   `index.ts` script.
3. Restyle `theme.css` and reword `Ribbon.tsx` and `Hero.tsx`, or delete the greeting (export
   `SeasonHero = null` from `index.ts`) and the hat rules. Replace or delete the pictures in
   `images/` and their imports in `index.ts`. Keep every claim to what the site already
   makes: same-day dispatch before 2pm on working days, the three counters and 47 counties.
4. Keep the theme's weight under 20 KB, pictures included, and check that nothing on the page
   moves.
5. Set `SEASONAL_THEME = "easter2027"`, build, and check the window with `?season=preview`.

Delete old theme folders once they are no longer needed: an unused folder is never built.

/**
 * Christmas 2026 theme, shown from 1 December 2026 to 5 January 2027 (Nairobi):
 * - an evergreen and gold ribbon in place of the announcement bar's messages;
 * - a Santa hat on the header logo;
 * - a "Feliz Navidad" greeting with the tree above the home page's hero.
 * Switched on and off with SEASONAL_THEME in src/config/seasonal.ts.
 */
import css from "./theme.css?inline";
import { SEASON } from "./season";
// ?no-inline keeps each picture a separate file: Vite would otherwise turn the small hat into
// base64 inside the CSS on every page, downloaded even outside the date window.
import hat from "./images/santa-hat-96.webp?no-inline";
import tree240Avif from "./images/tree-240.avif?no-inline";
import tree240Webp from "./images/tree-240.webp?no-inline";

export { SeasonRibbon } from "./Ribbon";
export { SeasonHero } from "./Hero";

export { SEASON };

/**
 * The pictures as CSS variables on the themed <html>. A browser downloads a background image
 * only when a rule that uses it applies to an element on the page, so the hat and tree load
 * only inside the date window, and the tree only on the home page. One 240px tree serves every
 * screen: it is drawn at most 240px wide, and a sharper 2x copy (19KB or more) would take the
 * home page past the theme's 20KB budget.
 */
const pictures = `html[data-season="${SEASON.id}"]{--festive-hat:url(${hat});--festive-tree-plain:url(${tree240Webp});--festive-tree:image-set(url(${tree240Avif}) type("image/avif"),url(${tree240Webp}) type("image/webp"))}`;

/** Inlined into every page's <head>, so a cached page always carries the CSS it was built with. */
export const seasonStyle: string = css + pictures;

/**
 * Runs in <head> before the first paint and sets data-season on <html> only inside the date
 * window, in Nairobi time (UTC+3 all year), so the theme switches itself off after 5 January
 * even if nobody rebuilds the site, and never flashes in or out. For checking outside the
 * window: ?season=preview shows it, ?season=off hides it.
 */
export const seasonScript: string = `(function(){try{var q=/[?&]season=(preview|off)\\b/.exec(location.search);var d=new Date(Date.now()+108e5).toISOString().slice(0,10);if(q?q[1]==="preview":d>="${SEASON.start}"&&d<="${SEASON.end}")document.documentElement.setAttribute("data-season","${SEASON.id}")}catch(e){}})();`;

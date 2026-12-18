/**
 * Types for the module scripts/seasonal-theme.ts provides: the switched-on theme in
 * src/seasonal/<id>/index.ts, or src/seasonal/off.ts when none is.
 */
declare module "virtual:seasonal-theme" {
  import type { ComponentType } from "react";

  /** The theme's id and date window (inclusive, Nairobi dates), or null when off. */
  export const SEASON: { id: string; start: string; end: string } | null;
  /** The theme's CSS, inlined into every page's <head>. */
  export const seasonStyle: string | null;
  /** Inline <head> script that switches the theme on only inside its date window. */
  export const seasonScript: string | null;
  /** Replaces the announcement bar's messages while the theme is showing. */
  export const SeasonRibbon: ComponentType | null;
  /** Seasonal greeting above the home page hero, shown only while the theme is showing. */
  export const SeasonHero: ComponentType | null;
}

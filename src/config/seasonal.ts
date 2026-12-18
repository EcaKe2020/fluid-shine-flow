/**
 * Seasonal theme switch: the one line to change.
 *
 *   SEASONAL_THEME = "christmas2026"   the theme is built in, and shows only inside its own
 *                                      date window (src/seasonal/christmas2026/season.ts),
 *                                      checked in the visitor's browser in Nairobi time
 *   SEASONAL_THEME = null              the build contains none of the theme's CSS, markup
 *                                      or script (deleting this line does the same)
 *
 * Each theme lives in src/seasonal/<id>/. scripts/seasonal-theme.ts reads this flag and
 * points `virtual:seasonal-theme` at that folder, or at src/seasonal/off.ts.
 */
export const SEASONAL_THEME: string | null = "christmas2026";

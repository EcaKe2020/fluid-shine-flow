/**
 * Vite plugin behind the seasonal theme switch (src/config/seasonal.ts).
 *
 * `import ... from "virtual:seasonal-theme"` resolves to src/seasonal/<SEASONAL_THEME>/index.ts
 * when a theme is switched on, and to src/seasonal/off.ts otherwise. With the switch off, the
 * theme folder is never part of the module graph, so the build holds none of its CSS or code.
 */
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";
import * as config from "../src/config/seasonal";

const VIRTUAL_ID = "virtual:seasonal-theme";

/** Today's date in Nairobi (UTC+3, no daylight saving), as YYYY-MM-DD. */
function nairobiToday() {
  return new Date(Date.now() + 3 * 3600 * 1000).toISOString().slice(0, 10);
}

export function seasonalTheme(): Plugin {
  // Read loosely so that deleting the flag's line switches the theme off rather than failing.
  const theme = (config as { SEASONAL_THEME?: string | null }).SEASONAL_THEME ?? null;
  let target = "";

  return {
    name: "eca-seasonal-theme",
    enforce: "pre",
    configResolved(resolved) {
      const dir = path.join(resolved.root, "src", "seasonal");
      if (!theme) {
        target = path.join(dir, "off.ts");
        return;
      }
      if (!/^[a-z0-9-]+$/.test(theme))
        throw new Error(`SEASONAL_THEME "${theme}" is not a folder name`);
      target = path.join(dir, theme, "index.ts");
      if (!fs.existsSync(target)) {
        throw new Error(
          `SEASONAL_THEME is "${theme}" but src/seasonal/${theme}/index.ts does not exist`,
        );
      }
      const window = fs.readFileSync(path.join(dir, theme, "season.ts"), "utf8");
      const end = window.match(/end:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
      const start = window.match(/start:\s*"(\d{4}-\d{2}-\d{2})"/)?.[1];
      if (!start || !end)
        throw new Error(`src/seasonal/${theme}/season.ts needs start and end dates`);
      if (resolved.command === "build") {
        const today = nairobiToday();
        if (today > end) {
          resolved.logger.warn(
            `\nSeasonal theme "${theme}" ended on ${end}. It no longer shows, but its code still ships: set SEASONAL_THEME = null in src/config/seasonal.ts.\n`,
          );
        } else {
          resolved.logger.info(
            `Seasonal theme "${theme}" is built in and shows ${start} to ${end} (Nairobi time).`,
          );
        }
      }
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? target : null;
    },
  };
}

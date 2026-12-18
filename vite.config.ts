import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { seoFiles } from "./scripts/seo-files";
import { seasonalTheme } from "./scripts/seasonal-theme";

export default defineConfig({
  plugins: [
    seoFiles(),
    seasonalTheme(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoSubfolderIndex: true,
        autoStaticPathsDiscovery: true,
      },
    }),
    viteReact(),
  ],
});

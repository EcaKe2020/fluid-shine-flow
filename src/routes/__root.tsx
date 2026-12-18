import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { seasonScript, seasonStyle } from "virtual:seasonal-theme";

import appCss from "../styles.css?url";
// Same files the @font-face rules in styles.css point at (Vite dedupes them by content), so
// preloading starts the headline and body fonts in parallel with the stylesheet.
import archivoLatin from "@fontsource-variable/archivo/files/archivo-latin-wght-normal.woff2?url";
import unboundedLatin from "@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2?url";
import ogImage from "../assets/counter.jpg";
import { absUrl, ROBOTS_META } from "../lib/seo";
import { Header } from "../components/site/Header";
import { Footer } from "../components/site/Footer";
import { FloatingActions } from "../components/site/FloatingActions";
import { ConsentBanner } from "../components/site/ConsentBanner";
import { AnnouncementBar } from "../components/site/AnnouncementBar";
import { MobileActionBar } from "../components/site/MobileActionBar";
import { BusinessSchema } from "../components/site/BusinessSchema";
import { LazyToaster } from "../components/site/LazyToaster";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "ECA Networks | Fibre and Networking Supplier in Nairobi" },
      {
        name: "description",
        content:
          "ECA Networks supplies fibre optic cable, structured cabling, MikroTik and PoE networking, CCTV and PABX equipment from Nairobi to all 47 counties in Kenya.",
      },
      { name: "author", content: "ECA Networks Ltd" },
      { name: "robots", content: ROBOTS_META },
      { name: "googlebot", content: ROBOTS_META },
      { name: "bingbot", content: ROBOTS_META },
      { name: "theme-color", content: "#e2e8f0" },
      { name: "format-detection", content: "telephone=yes" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "ECA Networks" },
      { property: "og:locale", content: "en_KE" },
      { property: "og:image", content: absUrl(ogImage) },
      {
        property: "og:image:alt",
        content: "ECA Networks trade counter in Nairobi with fibre reels and switches on the shelf",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: absUrl(ogImage) },
    ],
    links: [
      { rel: "preload", href: unboundedLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: archivoLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "ECA Networks guides",
        href: "/rss.xml",
      },
      {
        rel: "alternate",
        type: "text/markdown",
        title: "ECA Networks, summary for AI assistants",
        href: "/llms.txt",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: a seasonal theme's head script may set data-season on <html>
    // before React hydrates (see src/config/seasonal.ts).
    <html lang="en-KE" suppressHydrationWarning>
      <head>
        {seasonScript ? <script dangerouslySetInnerHTML={{ __html: seasonScript }} /> : null}
        {seasonStyle ? <style dangerouslySetInnerHTML={{ __html: seasonStyle }} /> : null}
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const isHome = useLocation().pathname === "/";
  return (
    <div className="flex min-h-screen flex-col">
      <AnnouncementBar />
      <Header />
      <main className={`flex-1 ${isHome ? "pt-[112px]" : "pt-[96px]"}`}>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
      <MobileActionBar />
      <ConsentBanner />
      <BusinessSchema />
      <LazyToaster />
    </div>
  );
}

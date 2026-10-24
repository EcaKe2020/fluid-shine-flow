/**
 * Google Analytics 4, loaded only after the visitor accepts.
 *
 * Nothing from Google is requested until consent is granted, so the cookie policy stays true,
 * and lab tools like PageSpeed (which never click Accept) measure the site without it.
 * Page views on client-side navigation are recorded by GA4's enhanced measurement
 * ("page changes based on browser history events", on by default), so no manual hits here.
 */
export const GA_MEASUREMENT_ID = "G-PJFNX02NJQ";

/** Only the live site reports. Local dev, previews and staging stay out of the data. */
const PRODUCTION_HOSTS = new Set(["ecanetworks.co.ke"]);

const CONSENT_KEY = "eca-analytics-consent";
/** Fired by the cookie policy page to reopen the consent prompt. */
export const CONSENT_OPEN_EVENT = "eca:open-consent";

export type Consent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function analyticsEnabled() {
  return typeof window !== "undefined" && PRODUCTION_HOSTS.has(window.location.hostname);
}

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function storeConsent(value: Consent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage blocked: the choice simply isn't remembered */
  }
}

let loaded = false;

/** Injects gtag.js once. Call only after consent is granted. */
export function loadAnalytics() {
  if (loaded || !analyticsEnabled()) return;
  loaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // gtag reads the arguments object, not an array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID);

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(s);
}

/** Withdrawing consent: stop collection now and delete GA's first-party cookies. */
export function revokeAnalytics() {
  window.gtag?.("consent", "update", { analytics_storage: "denied" });
  const host = window.location.hostname;
  for (const c of document.cookie.split(";")) {
    const name = c.split("=")[0]!.trim();
    if (name === "_ga" || name.startsWith("_ga_")) {
      for (const domain of [host, `.${host}`]) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=${domain}`;
      }
    }
  }
}

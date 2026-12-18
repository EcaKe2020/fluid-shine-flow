import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  analyticsEnabled,
  CONSENT_OPEN_EVENT,
  loadAnalytics,
  readConsent,
  revokeAnalytics,
  storeConsent,
  type Consent,
} from "@/lib/analytics";

/**
 * Asks once whether Google Analytics may run, then remembers the answer. Rendered only after
 * mount, so prerendered HTML never contains it and returning visitors never see a flash.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled()) return;
    const stored = readConsent();
    if (stored === "granted") loadAnalytics();
    if (stored === null) setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  const choose = (value: Consent) => {
    storeConsent(value);
    if (value === "granted") loadAnalytics();
    else revokeAnalytics();
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Analytics cookies"
      className="consent-banner fixed left-3 right-20 z-[90] rounded-3xl border border-black/10 bg-[#fafafa]/95 p-5 text-[#0d0d0d] backdrop-blur-xl sm:left-auto sm:right-24 sm:max-w-sm"
    >
      <p className="text-[15px] leading-snug">
        We'd like to use Google Analytics to see which pages help buyers. Nothing loads until you
        say yes, and there are no advertising trackers.{" "}
        <Link to="/cookies/" className="underline underline-offset-2 hover:text-[#2244e0]">
          Cookie policy
        </Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="rounded-full bg-[#2244e0] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2b4bee]"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="rounded-full border border-black/20 px-5 py-2.5 text-sm font-semibold hover:border-[#2244e0] hover:text-[#2244e0]"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

/** Button for the cookie policy page that reopens the prompt. */
export function ChangeConsentButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className="btn-outline"
    >
      Change analytics choice
    </button>
  );
}

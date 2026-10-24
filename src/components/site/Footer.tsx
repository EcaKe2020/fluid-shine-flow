import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import footerWaves from "@/assets/footer-waves.webp";
import logo from "@/assets/logo.webp";
import {
  AGENCY,
  COMPANY,
  LOCATIONS,
  shopUrl,
  SOCIAL,
  SOLUTIONS,
  TZ_URL,
  WHATSAPP_URL,
  WHATSAPP_URL_ELDORET,
} from "@/lib/eca";

const COMPANY_LINKS = [
  { to: "/about/", label: "About ECA Networks" },
  { to: "/services/", label: "What we do" },
  { to: "/projects/", label: "Reference projects" },
  { to: "/team/", label: "Engineering team" },
  { to: "/esg/", label: "ESG and compliance" },
  { to: "/contact/", label: "Contact" },
] as const;

const RESOURCE_LINKS = [
  { to: "/guides/", label: "Buying guides" },
  { to: "/tools/", label: "Calculators and tools" },
  { to: "/products/", label: "Product catalogue" },
  { to: "/price-list/", label: "Price list" },
  { to: "/industries/", label: "Who we serve" },
] as const;

const LINK = "link-sweep text-[16px] text-[#0d0d0d] hover:text-[#2244e0]";

function Newsletter() {
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    // Static site, no mailing-list backend: hand the request to the visitor's mail client.
    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      "Newsletter signup",
    )}&body=${encodeURIComponent(`Please add ${value} to the ECA Networks mailing list.`)}`;
    toast.success("Opening your email app to confirm your signup");
    setEmail("");
  };

  return (
    <form onSubmit={submit} className="mt-6 flex max-w-md items-center gap-2" aria-label="Newsletter signup">
      <label htmlFor="newsletter-email" className="sr-only">
        Your email
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        autoComplete="email"
        className="min-w-0 flex-1 rounded-full border border-black/20 bg-transparent px-5 py-3.5 text-[16px] text-[#0d0d0d] outline-none placeholder:text-[#4b5a6c] focus:border-[#2244e0]"
      />
      <button
        type="submit"
        aria-label="Subscribe"
        className="flex size-[3.1rem] shrink-0 items-center justify-center rounded-full bg-[#172433] text-[#fafafa] hover:bg-[#2244e0]"
      >
        →
      </button>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="site-footer px-3 pb-3 pt-24 md:px-4 md:pb-4 md:pt-32">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[#fafafa] text-[#0d0d0d] md:rounded-[44px]">
        {/* Wave artwork rising from the bottom of the panel, with a little grain */}
        <div
          className="footer-waves absolute inset-0 -z-10"
          style={{ backgroundImage: `url(${footerWaves})` }}
          aria-hidden="true"
        />
        <div className="grain-dark absolute inset-0 -z-10" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1280px] px-6 pb-8 pt-14 sm:px-10 md:pt-20">
          <div className="grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
            {/* Quick links */}
            <nav aria-label="Solutions" className="md:col-span-3 lg:col-span-2">
              <h2 className="mono-label !text-[#4b5a6c]">Solutions</h2>
              <ul className="mt-5 space-y-3.5">
                {SOLUTIONS.map((s) => (
                  <li key={s.slug}>
                    <Link to="/solutions/$slug/" params={{ slug: s.slug }} className={LINK}>
                      {s.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={shopUrl("footer")} target="_blank" rel="noreferrer" className={LINK}>
                    Online store ↗
                  </a>
                </li>
              </ul>
            </nav>

            <nav aria-label="Resources" className="md:col-span-3 lg:col-span-2">
              <h2 className="mono-label !text-[#4b5a6c]">Resources</h2>
              <ul className="mt-5 space-y-3.5">
                {RESOURCE_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={LINK}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Company" className="md:col-span-3 lg:col-span-2">
              <h2 className="mono-label !text-[#4b5a6c]">Company</h2>
              <ul className="mt-5 space-y-3.5">
                {COMPANY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className={LINK}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Newsletter */}
            <div className="md:col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="text-2xl font-medium leading-snug tracking-[-0.02em]">
                Get stock alerts and buying guides in your inbox.
              </p>
              <Newsletter />
              <div className="mt-10">
                <p className="mono-label !text-[#4b5a6c]">Follow us</p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {SOCIAL.map((s) => (
                    <li key={s.name}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noreferrer me"
                        className={LINK}
                        aria-label={`ECA Networks on ${s.name}`}
                      >
                        {s.name} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Company info */}
          <div className="mt-16 grid gap-10 border-t border-black/10 pt-10 md:grid-cols-2 lg:grid-cols-5">
            {LOCATIONS.map((loc) => (
              <address key={loc.city} className="not-italic">
                <p className="mono-label !text-[#4b5a6c]">{loc.city} counter</p>
                <p className="mt-4 text-[16px] leading-relaxed">{loc.address}</p>
                <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[16px]">
                  <a href={loc.phoneHref} className={LINK}>
                    {loc.phone}
                  </a>
                  <a
                    href={loc.city === "Eldoret" ? WHATSAPP_URL_ELDORET : WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className={LINK}
                  >
                    WhatsApp
                  </a>
                </p>
              </address>
            ))}
            <div>
              <p className="mono-label !text-[#4b5a6c]">Tanzania store</p>
              <p className="mt-4 text-[16px] leading-relaxed">
                Dar es Salaam and the rest of Tanzania are served by E.A. Networks Ltd, our
                sister company, from a dedicated local store.
              </p>
              <p className="mt-2 text-[16px]">
                <a href={TZ_URL} target="_blank" rel="noreferrer" className={LINK}>
                  ecanetworks.co.tz ↗
                </a>
              </p>
            </div>
            <div className="md:col-span-2">
              <p className="mono-label !text-[#4b5a6c]">Registered supplier</p>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-[#2d3948]">
                {COMPANY.name}. KRA PIN and company registration are printed on every quotation and
                tax invoice.{" "}
                <a href={`mailto:${COMPANY.email}`} className="link-sweep text-[#0d0d0d]">
                  {COMPANY.email}
                </a>
              </p>
            </div>
          </div>

          {/* Legal bar */}
          <div className="mt-14 flex flex-col gap-6 border-t border-black/10 pt-6 md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-[#2d3948]">
              <li>© {new Date().getFullYear()} {COMPANY.name}</li>
              <li>
                <Link to="/privacy/" className="link-sweep hover:text-[#0d0d0d]">
                  Privacy
                </Link>
              </li>
              <li>
                <Link to="/terms/" className="link-sweep hover:text-[#0d0d0d]">
                  Terms
                </Link>
              </li>
              <li>
                <Link to="/cookies/" className="link-sweep hover:text-[#0d0d0d]">
                  Cookie preferences
                </Link>
              </li>
              <li>
                SEO partner:{" "}
                <a
                  href={AGENCY.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-sweep text-[#0d0d0d] hover:text-[#2244e0]"
                >
                  {AGENCY.name} ↗
                </a>
              </li>
            </ul>
            <img
              src={logo}
              alt="ECA Networks"
              className="no-gray h-9 w-auto self-start md:self-auto"
              width={144}
              height={48}
            />
          </div>
        </div>
      </div>
    </footer>
  );
}

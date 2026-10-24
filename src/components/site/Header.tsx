import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.webp";
import { COMPANY, SOLUTIONS } from "@/lib/eca";
import { ANNOUNCEMENT_HEIGHT } from "./AnnouncementBar";
import { Beams } from "./Beams";

const NAV = [
  { to: "/solutions/", label: "Solutions", dropdown: true },
  { to: "/products/", label: "Products", dropdown: false },
  { to: "/projects/", label: "Projects", dropdown: false },
  { to: "/guides/", label: "Guides", dropdown: false },
  { to: "/about/", label: "About", dropdown: false },
] as const;

const MOBILE_NAV = [
  { to: "/solutions/", label: "Solutions" },
  { to: "/products/", label: "Products" },
  { to: "/services/", label: "What we do" },
  { to: "/industries/", label: "Industries" },
  { to: "/projects/", label: "Projects" },
  { to: "/tools/", label: "Tools" },
  { to: "/guides/", label: "Guides" },
  { to: "/about/", label: "About" },
  { to: "/contact/", label: "Contact" },
] as const;

/** Gap between the viewport edge (or announcement bar) and the floating nav pill. */
const PILL_GAP = 16;

/** On navy the full-colour logo is recoloured to a light monochrome mark. */
const LOGO_ON_NAVY = "grayscale(1) brightness(2.6) contrast(1.05)";

const NAV_LINK =
  "link-sweep whitespace-nowrap text-[15px] font-medium text-[#0d0d0d]/70 hover:text-[#0d0d0d]";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [top, setTop] = useState(ANNOUNCEMENT_HEIGHT + PILL_GAP);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setTop(Math.max(PILL_GAP, ANNOUNCEMENT_HEIGHT + PILL_GAP - window.scrollY));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`site-header fixed inset-x-3 z-[100] rounded-[28px] border backdrop-blur-xl transition-[background-color,border-color] duration-300 md:inset-x-4 md:rounded-[44px] ${
          scrolled
            ? "border-black/10 bg-[rgba(250,250,250,0.86)]"
            : "border-white/60 bg-[rgba(250,250,250,0.72)]"
        }`}
        style={{ top }}
      >
        <div className="flex h-[68px] items-center gap-6 px-5 md:h-[80px] md:gap-8 md:px-8">
          <Link to="/" className="flex shrink-0 items-center" aria-label={`${COMPANY.short} home`}>
            <img
              src={logo}
              alt="ECA Networks"
              className="no-gray h-8 w-auto md:h-9"
              width={128}
              height={40}
            />
          </Link>

          <nav
            className="hidden flex-1 items-center justify-center gap-9 lg:flex"
            aria-label="Primary navigation"
          >
            {NAV.map((item) =>
              item.dropdown ? (
                <div key={item.to} className="group/drop relative py-5">
                  <Link
                    to={item.to}
                    activeProps={{ className: "!text-[#0d0d0d]" }}
                    className={`${NAV_LINK} inline-flex items-center gap-1`}
                  >
                    {item.label}
                    <ChevronDown className="size-3.5 transition-transform group-hover/drop:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-2 opacity-0 transition-all duration-300 group-hover/drop:visible group-hover/drop:opacity-100">
                    <div className="rounded-3xl border border-black/10 bg-[#fafafa] p-2">
                      {SOLUTIONS.map((s) => (
                        <Link
                          key={s.slug}
                          to="/solutions/$slug/"
                          params={{ slug: s.slug }}
                          className="group/item block rounded-2xl px-4 py-3 transition-colors hover:bg-[#e2e8f0]"
                        >
                          <p className="flex items-center justify-between text-sm font-semibold text-[#0d0d0d]">
                            {s.title}
                            <span className="-translate-x-1.5 text-[#2244e0] opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100">
                              →
                            </span>
                          </p>
                          <p className="mt-0.5 line-clamp-1 text-xs text-[#4b5a6c]">{s.blurb}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.to}
                  to={item.to}
                  activeProps={{ className: "!text-[#0d0d0d]" }}
                  className={NAV_LINK}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto hidden items-center gap-3 lg:ml-0 lg:flex">
            <Link
              to="/industries/"
              className="btn-outline hidden !px-5 !py-3.5 !text-[0.75rem] xl:inline-flex"
            >
              For Contractors
            </Link>
            <Link to="/contact/" className="btn-cobalt !px-6 !py-3.5 !text-[0.75rem]">
              Get a Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="ml-auto flex size-11 items-center justify-center rounded-full bg-[#172433] text-[#fafafa] lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </header>

      {/* Full-screen mobile overlay. Sits outside <header> because backdrop-filter would trap fixed children. */}
      {open ? (
        <div
          className="panel-dark fixed inset-0 z-[999] flex flex-col overflow-hidden lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <Beams />
          <div className="container-x relative flex h-[84px] shrink-0 items-center justify-between">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center">
              <img
                src={logo}
                alt="ECA Networks"
                className="no-gray h-8 w-auto"
                style={{ filter: LOGO_ON_NAVY }}
                width={128}
                height={40}
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-11 items-center justify-center rounded-full bg-[#fafafa] text-[#172433]"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="container-x relative flex-1 overflow-y-auto py-4">
            <ul>
              {MOBILE_NAV.map((item, i) => (
                <li key={item.to} className="border-b border-white/15">
                  <Link
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 font-[family-name:var(--font-display)] text-[1.6rem] font-light uppercase leading-none tracking-[-0.02em] text-[#fafafa] hover:text-[#9db0ff]"
                  >
                    <span>{item.label}</span>
                    <span className="mono-label !text-[#a9b4c4]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-x relative grid gap-3 pb-8 pt-4">
            <Link to="/contact/" onClick={() => setOpen(false)} className="btn-cobalt">
              Get a Quote <span className="arrow">→</span>
            </Link>
            <Link to="/industries/" onClick={() => setOpen(false)} className="btn-outline">
              For Contractors
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}

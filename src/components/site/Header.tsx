import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import { COMPANY, SOLUTIONS } from "@/lib/eca";

const LEFT_NAV = [
  { to: "/solutions", label: "Solutions", dropdown: true },
  { to: "/services", label: "What We Do", dropdown: false },
  { to: "/industries", label: "Industries", dropdown: false },
  { to: "/projects", label: "Projects", dropdown: false },
  { to: "/tools", label: "Tools", dropdown: false },
  { to: "/products", label: "Products", dropdown: false },
] as const;

const RIGHT_NAV = [
  { to: "/about", label: "About" },
  { to: "/guides", label: "Guides" },
  { to: "/contact", label: "Contact" },
] as const;

const MOBILE_NAV = [
  { to: "/solutions", label: "Solutions" },
  { to: "/services", label: "What We Do" },
  { to: "/industries", label: "Industries" },
  { to: "/projects", label: "Projects" },
  { to: "/tools", label: "Tools" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/guides", label: "Guides" },
  { to: "/contact", label: "Contact" },
] as const;

const NAV_LINK =
  "nav-link relative whitespace-nowrap text-sm font-medium transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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

  return (
    <header
      className={`site-header fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${isHome ? "is-hero" : ""} ${scrolled ? "is-scrolled" : ""} ${
        scrolled ? "px-3 pt-3 sm:px-5 sm:pt-4" : "px-0 pt-0"
      }`}
    >
      <div
        className={`relative mx-auto flex items-center transition-all duration-500 ${
          scrolled
            ? "h-14 max-w-[1200px] rounded-full border border-border/70 bg-background/80 px-5 shadow-lg backdrop-blur-xl sm:px-7"
            : "h-16 max-w-none rounded-none border border-transparent bg-transparent px-[clamp(20px,6vw,120px)]"
        }`}
      >
      {/* Left navigation */}
      <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
        {LEFT_NAV.map((item) =>
          item.dropdown ? (
            <div key={item.to} className="group/drop relative py-2">
              <Link
                to={item.to}
                activeProps={{ className: "text-primary after:scale-x-100" }}
                className={`${NAV_LINK} inline-flex items-center gap-1`}
              >
                {item.label}
                <ChevronDown className="size-3.5 transition-transform group-hover/drop:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover/drop:visible group-hover/drop:opacity-100">
                <div className="sheen overflow-hidden bg-card p-2 shadow-lg">
                  {SOLUTIONS.map((s) => (
                    <Link
                      key={s.slug}
                      to="/solutions/$slug"
                      params={{ slug: s.slug }}
                      className="block rounded px-3 py-2.5 transition-colors hover:bg-muted"
                    >
                      <p className="text-sm font-bold text-foreground">{s.title}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">{s.blurb}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-primary after:scale-x-100" }}
              className={NAV_LINK}
            >
              {item.label}
            </Link>
          ),
        )}
      </nav>

      {/* Center: logo - truly centered in viewport */}
      <Link
        to="/"
        className="absolute left-1/2 -translate-x-1/2 flex shrink-0 items-center transition-transform duration-400"
        aria-label={`${COMPANY.short} home`}
      >
        <img
          src={logo}
          alt="ECA Networks logo"
          className={`w-auto transition-all duration-400 ${scrolled ? "h-7" : "h-8"}`}
          width={128}
          height={40}
        />
      </Link>

      {/* Right navigation */}
      <nav className="ml-auto hidden items-center gap-6 lg:flex" aria-label="Secondary navigation">
        {RIGHT_NAV.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeProps={{ className: "text-primary after:scale-x-100" }}
            className={NAV_LINK}
          >
            {item.label}
          </Link>
        ))}
        <Link
          to="/contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Request a quote <ArrowRight className="size-3.5" />
        </Link>
      </nav>

      {/* Mobile menu button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="nav-link ml-auto flex size-9 items-center justify-center lg:hidden"
        aria-label="Open menu"
        aria-expanded={open}
      >
        <Menu className="size-5" />
      </button>
      </div>

      {/* Mobile overlay */}
      {open ? (
        <div className="fixed inset-0 z-[999] flex flex-col bg-background lg:hidden">
          <div className="flex h-16 items-center justify-between px-[clamp(24px,5vw,80px)]">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center">
              <img
                src={logo}
                alt="ECA Networks logo"
                className="h-8 w-auto"
                width={128}
                height={40}
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-9 items-center justify-center text-foreground"
              aria-label="Close menu"
            >
              <X className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-[clamp(24px,5vw,80px)] py-4">
            <div className="grid gap-0.5">
              {MOBILE_NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="border-b border-border py-3 text-xl font-semibold text-foreground/85 transition-colors hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
          <div className="border-t border-border px-[clamp(24px,5vw,80px)] py-5">
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="btn-radius flex items-center justify-center gap-1.5 bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              Request a quote <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}

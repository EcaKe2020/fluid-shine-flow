import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin, MessageCircle, Truck } from "lucide-react";
import { useEffect, useState } from "react";
import warehouse from "@/assets/warehouse.jpg";
import logistics from "@/assets/logistics.jpg";
import aerial from "@/assets/aerial.jpg";
import { Button } from "@/components/ui/button";
import { COMPANY, shopUrl, WHATSAPP_URL } from "@/lib/eca";

const SLIDE_MS = 6500;

const SLIDES = [
  {
    image: warehouse,
    alt: "Warehouse aisles stocked with fibre cable reels",
    tag: "Warehouse — Nairobi",
    eyebrow: "Stocked in Nairobi and Eldoret",
    titleLead: "The network gear your project needs.",
    titleAccent: "Ready when you are.",
    copy: "Fibre cable, active equipment and installation hardware for contractors, ISPs and technical teams across Kenya.",
  },
  {
    image: logistics,
    alt: "Network equipment being loaded for delivery",
    tag: "Dispatch — 47 counties",
    eyebrow: "Delivery across Kenya",
    titleLead: "One order, packed properly,",
    titleAccent: "sent to site.",
    copy: "Bring us the bill of materials. Our technical desk checks the list, confirms stock and organises dispatch.",
  },
  {
    image: aerial,
    alt: "Fibre technicians installing an aerial cable route",
    tag: "Field — Installation",
    eyebrow: "Specified for the route",
    titleLead: "Equipment chosen for",
    titleAccent: "the work on the ground.",
    copy: "We help teams match span ratings, fibre counts, PoE budgets and fittings before work begins.",
  },
] as const;

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(
      () => setActive((current) => (current + 1) % SLIDES.length),
      SLIDE_MS,
    );
    return () => window.clearInterval(timer);
  }, [paused]);

  const goTo = (index: number) => setActive((index + SLIDES.length) % SLIDES.length);
  const slide = SLIDES[active] ?? SLIDES[0];

  return (
    <section
      className="relative min-h-screen overflow-hidden bg-foreground"
      aria-roledescription="carousel"
      aria-label="ECA Networks capabilities"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((s, index) => (
        <div
          key={s.image}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${index === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          aria-hidden={index !== active}
        >
          <img
            src={s.image}
            alt={s.alt}
            className={`size-full object-cover transition-transform ease-out ${
              index === active
                ? "scale-110 duration-[9000ms]"
                : "scale-100 duration-0"
            }`}
          />
        </div>
      ))}
      <div className="hero-scrim absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      />

      <div className="section-pad relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col items-center justify-center py-32 text-center">
        {/* Floating credential cards */}
        <div
          className="pointer-events-none absolute left-[6%] top-[32%] hidden xl:block"
          aria-hidden="true"
        >
          <div className="float-slow flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <Truck className="size-5" />
            </span>
            <span className="text-left text-xs leading-tight text-hero-foreground">
              <span className="block font-bold">Same-day</span>
              <span className="text-hero-muted">Nairobi dispatch</span>
            </span>
          </div>
        </div>
        <div
          className="pointer-events-none absolute right-[6%] top-[42%] hidden xl:block"
          aria-hidden="true"
        >
          <div className="float-slow flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md [animation-delay:1.5s]">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
              <MapPin className="size-5" />
            </span>
            <span className="text-left text-xs leading-tight text-hero-foreground">
              <span className="block font-bold">47 counties</span>
              <span className="text-hero-muted">Courier delivery</span>
            </span>
          </div>
        </div>

        <div key={active} className="flex w-full max-w-4xl flex-col items-center">
          <p className="hero-copy-in mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-hero-foreground backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-primary" />
            {slide.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,5.6vw,5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-hero-foreground">
            <span className="hero-copy-in block" style={{ animationDelay: "80ms" }}>
              {slide.titleLead}
            </span>
            <span className="hero-copy-in block text-primary" style={{ animationDelay: "180ms" }}>
              {slide.titleAccent}
            </span>
          </h1>
          <p
            className="hero-copy-in mt-6 max-w-2xl text-base leading-relaxed text-hero-muted sm:text-lg"
            style={{ animationDelay: "280ms" }}
          >
            {slide.copy}
          </p>
          <div
            className="hero-copy-in mt-9 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Button asChild size="lg" className="h-12 rounded-full px-7">
              <Link to="/contact">
                Request a quotation <ArrowRight />
              </Link>
            </Button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-5 text-sm font-semibold text-hero-foreground backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <MessageCircle className="size-4 text-green-400" />
              WhatsApp: {COMPANY.phone}
            </a>
            <a
              href={shopUrl("hero")}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit the ECA Networks online shop"
              className="inline-flex size-12 items-center justify-center rounded-full border border-white/20 bg-white/10 text-hero-foreground backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <ArrowUpRight className="size-5" />
            </a>
          </div>
        </div>

        {/* Story-style progress + slide switcher */}
        <div
          className="mt-16 flex w-full max-w-sm items-center gap-2"
          role="tablist"
          aria-label="Hero slides"
        >
          {SLIDES.map((s, i) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show slide ${i + 1}: ${s.tag}`}
              onClick={() => goTo(i)}
              className="group h-[3px] flex-1 overflow-hidden rounded-full bg-white/25"
            >
              <span
                key={i === active ? `bar-${active}` : undefined}
                className={`block h-full origin-left bg-white ${
                  i < active ? "scale-x-100" : i === active ? "animate-[hero-progress_linear_forwards]" : "scale-x-0"
                }`}
                style={
                  i === active
                    ? { animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }
                    : undefined
                }
              />
            </button>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex">
        <div className="float-slow flex flex-col items-center gap-1 text-hero-muted">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.25em]">Scroll</span>
          <ChevronDown className="size-4" />
        </div>
      </div>
    </section>
  );
}

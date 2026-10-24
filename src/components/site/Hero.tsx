import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import adss1 from "@/assets/hero-reels-adss-1.jpg";
import adss2 from "@/assets/hero-reels-adss-2.jpg";
import asu1 from "@/assets/hero-reels-asu-1.jpg";
import asu2 from "@/assets/hero-reels-asu-2.jpg";

const SLIDE_MS = 6500;

/** Real yard photos of ECA-branded reels. Captions only state what's printed on the drums. */
const SLIDES = [
  {
    src: asu1,
    alt: "Stacked ECA-branded ASU 8 core fibre cable drums at the ECA Networks yard",
    caption: "ASU 8-core · 80 m span · 4 km drums",
  },
  {
    src: adss1,
    alt: "ECA-branded ADSS 12 core fibre cable drums lined up under a warehouse canopy",
    caption: "ADSS 12-core · 60 m span · 4 km drums",
  },
  {
    src: asu2,
    alt: "Wooden ECA ASU 8 core fibre drums stacked ready for dispatch",
    caption: "Held in stock, not on back-order",
  },
  {
    src: adss2,
    alt: "Rows of ECA ADSS 12 core aerial fibre cable reels in the yard",
    caption: "Same-day dispatch from Nairobi",
  },
] as const;

/** Navy panel over a crossfading photo carousel, headline anchored bottom-left. */
export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const autoplay = !paused && !reducedMotion;

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  const slide = SLIDES[active] ?? SLIDES[0];

  return (
    <section
      className="panel-frame panel-dark flex flex-col justify-end"
      style={{ minHeight: "max(34rem, calc(100svh - 10.5rem))" }}
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* Photo layer */}
      <div className="absolute inset-0" aria-live="off">
        {SLIDES.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            aria-hidden={i !== active}
            width={1200}
            height={1600}
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            decoding="async"
            className={`absolute inset-0 size-full object-cover transition-[opacity,transform] ease-out ${
              i === active
                ? "scale-[1.06] opacity-100 duration-[1400ms,9000ms]"
                : "scale-100 opacity-0 duration-[1400ms]"
            }`}
          />
        ))}
      </div>

      {/* Navy tint, legibility gradients, cobalt glow and grain keep the panel on-brand */}
      <div className="absolute inset-0 bg-[#172433]/55" aria-hidden="true" />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0f1a26] via-[#0f1a26]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0f1a26]/80 via-[#0f1a26]/30 to-transparent"
        aria-hidden="true"
      />
      <div className="hero-glow absolute inset-0" aria-hidden="true" />
      <div className="grain absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 px-6 pb-12 pt-32 sm:px-10 md:px-16 md:pb-20">
        <p className="mono-label hero-copy-in !text-[#9db0ff]">Fibre · Networking · Surveillance</p>
        <h1
          id="hero-title"
          className="display-xl hero-copy-in mt-6 max-w-[16ch] text-balance lg:max-w-[13ch]"
          style={{ animationDelay: "80ms" }}
        >
          Build networks that never let you down
        </h1>
        <div
          className="hero-copy-in mt-8 flex max-w-4xl flex-col gap-8 md:flex-row md:items-center md:gap-10"
          style={{ animationDelay: "220ms" }}
        >
          <Link to="/contact" className="btn-cobalt shrink-0 self-start">
            Get a Quote <span className="arrow">→</span>
          </Link>
          <p className="max-w-md text-lg leading-snug text-[#d4dbe6]">
            Fibre, networking and surveillance equipment stocked in Nairobi and Eldoret, shipped to
            all 47 counties.
          </p>
        </div>

        {/* Slide caption + controls */}
        <div className="mt-12 flex flex-col gap-4 lg:absolute lg:right-24 lg:top-32 lg:mt-0 lg:w-72">
          <p key={active} className="mono-label hero-copy-in !text-[#fafafa]/85">
            {slide.caption}
          </p>
          <div className="flex items-center gap-2" role="tablist" aria-label="Choose a photo">
            {SLIDES.map((s, i) => (
              <button
                key={s.src}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show photo ${i + 1} of ${SLIDES.length}`}
                onClick={() => setActive(i)}
                className="group h-6 flex-1 cursor-pointer"
              >
                <span className="relative block h-[3px] overflow-hidden rounded-full bg-white/25 group-hover:bg-white/45">
                  <span
                    key={i === active ? `bar-${active}` : undefined}
                    className={`absolute inset-0 block origin-left rounded-full bg-[#9db0ff] ${
                      i < active ? "scale-x-100" : i === active ? "" : "scale-x-0"
                    }`}
                    style={
                      i === active
                        ? autoplay
                          ? { animation: `hero-progress ${SLIDE_MS}ms linear forwards` }
                          : { transform: "scaleX(1)" }
                        : undefined
                    }
                  />
                </span>
              </button>
            ))}
            <span className="mono-label ml-2 !text-[#fafafa]/70 tabular-nums">
              {String(active + 1).padStart(2, "0")}/{String(SLIDES.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

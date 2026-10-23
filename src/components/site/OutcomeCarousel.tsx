import { useEffect, useState } from "react";

export type Outcome = {
  /** Headline statement */
  statement: string;
  /** Who it was for, including location */
  client: string;
  /** What the job was */
  project: string;
  image: string;
  alt: string;
};

const ROTATE_MS = 7000;

/** Auto-rotating client outcomes for a navy panel. Pauses on hover or focus. */
export function OutcomeCarousel({ items }: { items: readonly Outcome[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || items.length < 2) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % items.length), ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused, items.length]);

  const go = (i: number) => setActive((i + items.length) % items.length);
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div
      className="grid items-stretch gap-x-10 gap-y-10 md:grid-cols-12"
      role="group"
      aria-roledescription="carousel"
      aria-label="Client outcomes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex flex-col justify-between md:col-span-7">
        <div key={active} className="hero-copy-in" aria-live={paused ? "polite" : "off"}>
          <p className="text-[clamp(1.5rem,2.8vw,2.375rem)] font-light leading-[1.18] tracking-[-0.025em] text-[#fafafa]">
            “{current.statement}”
          </p>
          <div className="mt-10 flex items-center gap-4">
            <span
              className="size-1.5 shrink-0 rounded-full bg-[#9db0ff]"
              aria-hidden="true"
            />
            <div>
              <p className="mono-label !text-[#fafafa]">{current.client}</p>
              <p className="mono-label mt-1 !text-[#9db0ff]">{current.project}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center gap-6">
          <div className="flex flex-1 gap-2" role="tablist" aria-label="Choose an outcome">
            {items.map((item, i) => (
              <button
                key={item.project}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show outcome ${i + 1}: ${item.client}`}
                onClick={() => go(i)}
                className="group h-6 flex-1 cursor-pointer"
              >
                <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/20 group-hover:bg-white/40">
                  <span
                    key={i === active ? `bar-${active}` : undefined}
                    className={`absolute inset-y-0 left-0 block w-full origin-left rounded-full bg-[#9db0ff] ${
                      i < active ? "scale-x-100" : i === active ? "" : "scale-x-0"
                    }`}
                    style={
                      i === active
                        ? {
                            animation: `hero-progress ${ROTATE_MS}ms linear forwards`,
                            animationPlayState: paused ? "paused" : "running",
                          }
                        : undefined
                    }
                  />
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous outcome"
              className="flex size-12 items-center justify-center rounded-full border border-white/30 text-[#fafafa] hover:border-[#9db0ff] hover:text-[#9db0ff]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next outcome"
              className="flex size-12 items-center justify-center rounded-full bg-[#fafafa] text-[#172433] hover:bg-[#2244e0] hover:text-white"
            >
              →
            </button>
          </div>
        </div>
      </div>

      <div className="relative min-h-[320px] overflow-hidden rounded-[28px] md:col-span-5 md:min-h-[440px]">
        {items.map((item, i) => (
          <img
            key={item.image}
            src={item.image}
            alt={item.alt}
            width={1200}
            height={900}
            loading="lazy"
            className={`absolute inset-0 size-full object-cover transition-opacity duration-[1200ms] ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden={i !== active}
          />
        ))}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#172433]/80 via-transparent to-transparent"
          aria-hidden="true"
        />
        <p className="mono-label absolute bottom-5 left-6 !text-[#fafafa]/85">
          {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}

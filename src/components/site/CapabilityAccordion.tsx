import { Link } from "@tanstack/react-router";
import { useState } from "react";

export type Capability = {
  slug: string;
  title: string;
  blurb: string;
  /** Short label used on the collapsed vertical tab */
  tab: string;
};

/** Abstract cobalt artwork per panel. Pure SVG so it stays crisp and light. */
function Art({ index }: { index: number }) {
  const common = { className: "absolute inset-0 size-full", "aria-hidden": true as const };
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" {...common}>
          <defs>
            <linearGradient id="g0" x1="0" x2="1">
              <stop offset="0" stopColor="#1c3fd9" />
              <stop offset="1" stopColor="#5b7cff" />
            </linearGradient>
          </defs>
          <path
            d="M-40 380 C 90 220, 220 120, 330 250 S 520 420, 660 200"
            fill="none"
            stroke="url(#g0)"
            strokeWidth="64"
            strokeLinecap="round"
          />
          <path
            d="M-40 440 C 110 300, 240 210, 340 320 S 520 470, 660 300"
            fill="none"
            stroke="#2244e0"
            strokeOpacity=".35"
            strokeWidth="26"
            strokeLinecap="round"
          />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" {...common}>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={60 + c * 100}
                y={90 + r * 90}
                width="70"
                height="60"
                rx="10"
                fill={(r + c) % 3 === 0 ? "#2244e0" : "#7d97ff"}
                fillOpacity={(r + c) % 3 === 0 ? 0.95 : 0.55}
              />
            )),
          )}
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" {...common}>
          {[70, 130, 190, 250].map((r) => (
            <circle
              key={r}
              cx="330"
              cy="260"
              r={r}
              fill="none"
              stroke="#2244e0"
              strokeOpacity={0.9 - r / 400}
              strokeWidth="14"
            />
          ))}
          <circle cx="330" cy="260" r="34" fill="#2244e0" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice" {...common}>
          <rect x="150" y="90" width="300" height="300" rx="70" fill="#2244e0" fillOpacity=".92" />
          <circle cx="300" cy="240" r="84" fill="#dbe4ff" />
          <circle cx="300" cy="240" r="40" fill="#2244e0" />
          <rect x="70" y="330" width="120" height="120" rx="30" fill="#7d97ff" fillOpacity=".6" />
        </svg>
      );
  }
}

/**
 * One expanded panel plus narrow vertical tabs on desktop; stacked full cards on mobile.
 * Hover, focus or click a tab to open it.
 */
export function CapabilityAccordion({ items }: { items: readonly Capability[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4 lg:h-[34rem] lg:flex-row" role="list">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <article
            key={item.slug}
            role="listitem"
            onMouseEnter={() => setActive(i)}
            className={`group relative min-h-[22rem] overflow-hidden rounded-[28px] border border-black/10 bg-gradient-to-b from-[#dfe9fd] to-[#c9d9f8] transition-[flex,border-color] duration-500 ease-out hover:border-[#2244e0]/50 lg:min-h-0 lg:rounded-[36px] ${
              open ? "lg:flex-[1_1_0%]" : "lg:flex-[0_0_6rem]"
            }`}
          >
            <Art index={i} />

            {/* Collapsed vertical label (desktop only) */}
            <button
              type="button"
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-expanded={open}
              aria-label={`Open ${item.title}`}
              className={`absolute inset-x-0 bottom-0 top-0 hidden items-end justify-center pb-8 transition-opacity duration-300 lg:flex ${
                open ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            >
              <span className="mono-label !text-[#172433] [text-orientation:mixed] [writing-mode:vertical-rl] rotate-180">
                {item.tab}
              </span>
            </button>

            {/* Expanded content */}
            <div
              className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#172433] via-[#172433]/85 to-transparent px-7 pb-8 pt-40 text-[#fafafa] transition-opacity duration-500 lg:px-10 ${
                open ? "opacity-100" : "lg:pointer-events-none lg:opacity-0"
              }`}
            >
              <p className="mono-label !text-[#9db0ff]">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.4rem,2.4vw,2rem)] font-light uppercase leading-[1.1] tracking-[-0.02em]">
                {item.title}
              </h3>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-[#c2ccda]">{item.blurb}</p>
              <Link
                to="/solutions/$slug/"
                params={{ slug: item.slug }}
                tabIndex={open ? 0 : -1}
                className="arrow-link mt-6 text-[15px] text-[#fafafa]"
              >
                Explore <span className="arrow">→</span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

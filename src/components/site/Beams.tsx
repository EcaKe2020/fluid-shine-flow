import { useEffect, useRef } from "react";

const BEAMS = [
  { x: "4%", w: "170px", a: 0.1, d: "36s", delay: "-8s" },
  { x: "17%", w: "22px", a: 0.42, d: "27s", delay: "-3s", thin: true },
  { x: "27%", w: "70px", a: 0.16, d: "31s", delay: "-21s" },
  { x: "38%", w: "12px", a: 0.55, d: "23s", delay: "-11s", thin: true },
  { x: "49%", w: "240px", a: 0.09, d: "40s", delay: "-15s" },
  { x: "61%", w: "28px", a: 0.5, d: "25s", delay: "-6s", thin: true },
  { x: "70%", w: "110px", a: 0.16, d: "32s", delay: "-1s" },
  { x: "80%", w: "10px", a: 0.5, d: "29s", delay: "-13s", thin: true },
  { x: "90%", w: "60px", a: 0.2, d: "28s", delay: "-19s" },
] as const;

/**
 * Signature background: diagonal cobalt light-beam streaks with film grain on deep navy.
 * Fill the nearest positioned ancestor. `parallax` adds a slow scroll-linked drift.
 */
export function Beams({ soft = false, parallax = false }: { soft?: boolean; parallax?: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!parallax) return;
    const node = root.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      node.style.setProperty("--scroll", String(Math.min(window.scrollY, 1200)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [parallax]);

  return (
    <div ref={root} className={`beams${soft ? " is-soft" : ""}`} aria-hidden="true">
      <div className="beams-drift">
        {BEAMS.map((b) => (
          <span
            key={b.x}
            className={`beam${"thin" in b ? " is-thin" : ""}`}
            style={
              {
                "--x": b.x,
                "--w": b.w,
                "--a": b.a,
                "--d": b.d,
                "--delay": b.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

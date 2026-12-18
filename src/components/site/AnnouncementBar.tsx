import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SeasonRibbon } from "virtual:seasonal-theme";
import { shopUrl } from "@/lib/eca";
import { Beams } from "./Beams";

/** Height in px. The fixed header offsets itself by this until the page scrolls past it. */
export const ANNOUNCEMENT_HEIGHT = 40;

const MESSAGES = [
  {
    text: "Orders confirmed before 2pm leave Nairobi the same working day.",
    label: "Get a quote",
    to: "/contact/",
  },
  {
    text: "Live stock and trade pricing are on the ECA Networks online store.",
    label: "Open the store",
    href: shopUrl("announcement"),
  },
  {
    text: "New counter in Mombasa: Meru Road, near Fantasy Restaurant.",
    label: "Find the counter",
    to: "/locations/mombasa/",
  },
] as const;

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % MESSAGES.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const message = MESSAGES[index] ?? MESSAGES[0];
  const linkClass =
    "arrow-link shrink-0 !pb-0 text-[13px] text-[#f4f2ec] hover:text-[#9db0ff]";

  return (
    <div
      className="relative z-[101] overflow-hidden border-b border-white/10"
      style={{ height: ANNOUNCEMENT_HEIGHT }}
      role="region"
      aria-label="Announcement"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Beams soft />
      <div className="container-x relative flex h-full items-center justify-center">
        <p
          key={index}
          className="hero-copy-in flex min-w-0 items-center gap-x-4 text-[13px] text-[#f4f2ec]"
        >
          <span className="truncate text-[#c9cfda]">{message.text}</span>
          {"to" in message ? (
            <Link to={message.to} className={linkClass}>
              {message.label} <span className="arrow">→</span>
            </Link>
          ) : (
            <a href={message.href} target="_blank" rel="noreferrer" className={linkClass}>
              {message.label} <span className="arrow">→</span>
            </a>
          )}
        </p>
      </div>
      {SeasonRibbon ? <SeasonRibbon /> : null}
    </div>
  );
}

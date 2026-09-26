import { Link } from "@tanstack/react-router";
import { Beams } from "./Beams";

/** Navy panel with the beam texture, headline anchored bottom-left like the reference. */
export function Hero() {
  return (
    <section
      className="panel-frame panel-dark flex flex-col justify-end"
      style={{ minHeight: "max(34rem, calc(100svh - 10.5rem))" }}
      aria-labelledby="hero-title"
    >
      <Beams parallax />

      <div className="relative z-10 px-6 pb-14 pt-32 sm:px-10 md:px-16 md:pb-20">
        <p className="mono-label hero-copy-in !text-[#9db0ff]">Fibre · Networking · Surveillance</p>
        <h1
          id="hero-title"
          className="display-xl hero-copy-in mt-6 max-w-[16ch] text-balance"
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
          <p className="max-w-md text-lg leading-snug text-[#c2ccda]">
            Fibre, networking and surveillance equipment stocked in Nairobi and Eldoret, shipped to
            all 47 counties.
          </p>
        </div>
      </div>

      <a
        href="#intro"
        className="mono-label absolute bottom-8 right-8 z-10 hidden items-center gap-2 !text-[#fafafa]/75 hover:!text-[#fafafa] md:flex md:right-16"
        aria-label="Scroll to content"
      >
        Scroll <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

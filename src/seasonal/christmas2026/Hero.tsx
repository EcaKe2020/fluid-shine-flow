import { QuoteButton, ShopButton } from "@/components/site/primitives";

/** A bevelled gold star like the ones on the Christmas poster, drawn rather than downloaded. */
function Star({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 100 96" aria-hidden="true" focusable="false">
      <path
        d="M50 4L61.8 35.8L95.7 37.2L69 58.2L78.2 90.8L50 72L21.8 90.8L31 58.2L4.3 37.2L38.2 35.8Z"
        fill="var(--festive-gold-deep)"
      />
      <path
        d="M50 4L61.8 35.8L50 52ZM95.7 37.2L69 58.2L50 52ZM78.2 90.8L50 72L50 52ZM21.8 90.8L31 58.2L50 52ZM4.3 37.2L38.2 35.8L50 52Z"
        fill="var(--festive-gold-light)"
      />
    </svg>
  );
}

/**
 * The home page's Christmas greeting, above the main hero (src/routes/index.tsx). It shows
 * only while the theme is on (theme.css), and its pictures are CSS backgrounds that apply only
 * then, so outside the date window nothing is downloaded. The greeting is not a heading: the
 * page's <h1> stays the main hero's.
 */
export function SeasonHero() {
  return (
    <section className="season-hero" aria-label="Christmas greetings from ECA Networks">
      <div className="season-hero__copy">
        <p className="mono-label season-hero__eyebrow">
          Season&rsquo;s greetings<span className="season-hero__from"> · ECA Networks</span>
        </p>
        <p className="season-hero__title" lang="es">
          Feliz Navidad
        </p>
        <p className="season-hero__sub">Merry Christmas and a happy 2027</p>
        <p className="season-hero__body">
          Best wishes from all of us at ECA. Move with confidence through 2027, knowing we have you
          covered.
        </p>
      </div>
      <div className="season-hero__actions">
        <QuoteButton />
        <ShopButton medium="season-hero" />
      </div>
      <div className="season-hero__art" aria-hidden="true">
        <span className="season-hero__tree" />
        <Star className="season-hero__star season-hero__star--a" />
        <Star className="season-hero__star season-hero__star--b" />
        <Star className="season-hero__star season-hero__star--c" />
      </div>
    </section>
  );
}

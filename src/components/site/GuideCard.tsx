import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { getCategory, type GuideMeta } from "@/lib/guide-types";
import { guideImage, type GuideImage } from "@/lib/guide-images";
import { getGuide } from "@/lib/guides";

/** Responsive photo: AVIF first, WebP fallback, sized to the card it sits in. */
export function GuidePhoto({
  image,
  sizes,
  className = "",
  eager = false,
}: {
  image: GuideImage;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    <picture>
      <source type="image/avif" srcSet={image.avifSrcSet} sizes={sizes} />
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={sizes}
        alt={image.alt}
        width={960}
        height={540}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={className}
      />
    </picture>
  );
}

/** "21 September 2026" -> "21 Sep 2026" for compact card footers. */
function shortDate(human: string) {
  return human.replace(/^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/, "$1 $2 $3");
}

/** Guide card: category and reading time, headline, the short answer, last update. */
export function GuideCard({
  guide,
  showPhoto = true,
  headingLevel = "h3",
}: {
  guide: GuideMeta;
  showPhoto?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const category = getCategory(guide.category);
  return (
    <Link
      to="/guides/$category/$slug/"
      params={{ category: guide.category, slug: guide.slug }}
      className="guide-card group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-colors hover:border-[var(--cobalt)]"
    >
      {showPhoto ? (
        <div className="relative aspect-[16/9] shrink-0 overflow-hidden bg-muted">
          <GuidePhoto
            image={guideImage(guide.slug, guide.category)}
            sizes="(min-width: 1024px) 30rem, (min-width: 640px) 45vw, 92vw"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6">
        <p className="mono-label flex flex-wrap items-center gap-x-2 !text-[0.72rem]">
          <span className="!text-[var(--link)]">{category?.name}</span>
          <span aria-hidden="true">·</span>
          <span>{guide.read}</span>
        </p>
        <Heading className="mt-3 font-[family-name:var(--font-sans)] text-lg !font-semibold normal-case leading-snug tracking-[-0.01em] text-foreground">
          {guide.title}
        </Heading>
        <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {guide.answer}
        </p>
        <p className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="font-mono">Updated {shortDate(guide.updated)}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--link)]">
            Read guide
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </p>
      </div>
    </Link>
  );
}

/** "Spec it first" links from a product line to the guides that help size it. */
export function SpecGuideLinks({
  slugs,
  label = "Spec it first",
  className = "",
}: {
  slugs: readonly string[];
  label?: string;
  className?: string;
}) {
  const guides = slugs.map(getGuide).filter((g): g is GuideMeta => Boolean(g));
  if (guides.length === 0) return null;
  return (
    <div className={className}>
      <p className="mono-label !text-[0.7rem]">{label}</p>
      <ul className="mt-2 space-y-1.5">
        {guides.map((g) => (
          <li key={g.slug}>
            <Link
              to="/guides/$category/$slug/"
              params={{ category: g.category, slug: g.slug }}
              className="text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:text-[var(--link)] hover:decoration-[var(--link)]"
            >
              {g.seoTitle ?? g.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

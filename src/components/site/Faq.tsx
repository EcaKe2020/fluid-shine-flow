import { plainText } from "@/lib/inline";
import { InlineText } from "./InlineText";
import { Jsonld } from "./primitives";

type Item = { q: string; a: string; long?: string };

/**
 * Visible question-and-answer list. By default it also emits matching FAQPage structured data;
 * pages that put the FAQPage into their own @graph (guides) pass schema={false}.
 * Answers may use guide inline markup ([label](href), {{PRICE_TOKENS}}).
 */
export function FaqList({ items, schema = true }: { items: readonly Item[]; schema?: boolean }) {
  return (
    <div className="w-full">
      {schema ? (
        <Jsonld
          data={{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: plainText([item.a, item.long].filter(Boolean).join(" ")),
              },
            })),
          }}
        />
      ) : null}
      {items.map((item) => (
        <details key={item.q} className="group border-b border-border py-6 content-left">
          <summary className="flex cursor-pointer items-start justify-between gap-4 text-base font-semibold text-foreground">
            {item.q}
            <span className="mt-0.5 shrink-0 text-xl font-light text-primary transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="mt-3 space-y-5 text-sm leading-relaxed text-muted-foreground">
            <p className="font-medium text-foreground">
              <InlineText text={item.a} />
            </p>
            {item.long ? (
              <p>
                <InlineText text={item.long} />
              </p>
            ) : null}
          </div>
        </details>
      ))}
    </div>
  );
}

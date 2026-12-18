import { Fragment } from "react";
import { parseInline, UNPRICED } from "@/lib/inline";
import { checkedLabel, formatPrice, PRICE_CATALOG } from "@/lib/prices";
import { SHOP_URL } from "@/lib/eca";

const LINK =
  "font-medium text-[var(--link)] underline decoration-[0.08em] underline-offset-[3px] hover:decoration-2";

/** A {{PRICE_TOKEN}}: the store price, linked to the product, or a plain store link if unpriced. */
function Price({ token }: { token: string }) {
  const entry = PRICE_CATALOG.prices[token];
  if (!entry) {
    return (
      <a href={SHOP_URL} target="_blank" rel="noreferrer" className={LINK}>
        {UNPRICED}
      </a>
    );
  }
  const out = entry.availability === "OutOfStock";
  return (
    <a
      href={`${entry.url}?utm_source=corporate-site&utm_medium=guide-price`}
      target="_blank"
      rel="noreferrer"
      className={`${LINK} whitespace-nowrap tabular-nums`}
      title={`${entry.name}: ECA Networks store price on ${checkedLabel()}`}
      data-price-token={token}
    >
      {formatPrice(entry)}
      {out ? " (out of stock when checked)" : ""}
    </a>
  );
}

/** Site paths always carry the trailing slash (the server 301s without it), before any #hash. */
function withSlash(href: string) {
  const [path = "", hash] = href.split("#");
  const slashed = path.endsWith("/") || /\.[a-z0-9]+$/i.test(path) ? path : `${path}/`;
  return hash ? `${slashed}#${hash}` : slashed;
}

/**
 * Guide text with [label](href) links and {{PRICE_TOKENS}} rendered. In-text links are plain
 * anchors: always crawlable, and they don't depend on the router's typed route list.
 */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, i) => {
        if (part.kind === "text") return <Fragment key={i}>{part.text}</Fragment>;
        if (part.kind === "price") return <Price key={i} token={part.token} />;
        if (part.href.startsWith("/")) {
          return (
            <a key={i} href={withSlash(part.href)} className={LINK}>
              {part.label}
            </a>
          );
        }
        return (
          <a key={i} href={part.href} target="_blank" rel="noreferrer" className={LINK}>
            {part.label}
          </a>
        );
      })}
    </>
  );
}

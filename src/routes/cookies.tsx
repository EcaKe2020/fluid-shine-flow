import { createFileRoute, Link } from "@tanstack/react-router";
import { COMPANY } from "@/lib/eca";
import { Eyebrow, Heading, Lead, Panel, Reveal, Section } from "@/components/site/primitives";
import { ChangeConsentButton } from "@/components/site/ConsentBanner";
import { pageUrl } from "@/lib/seo";
import { PageSchema } from "@/components/site/PageSchema";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy | ECA Networks Kenya" },
      {
        name: "description",
        content:
          "What ECA Networks stores in your browser, how Google Analytics runs only with your consent, and how to change your choice or clear cookies.",
      },
      { property: "og:title", content: "Cookie Policy | ECA Networks" },
      {
        property: "og:description",
        content:
          "A short, honest account of the browser storage this site uses and how to control it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl(`/cookies`) }],
  }),
  component: Cookies,
});

const ITEMS = [
  {
    title: "What we set",
    body: "One entry in your browser remembers whether you accepted or declined analytics, so we only ask once. Nothing else is stored until you accept.",
  },
  {
    title: "Google Analytics, only if you accept",
    body: "With your consent we load Google Analytics 4 to count visits and see which pages help buyers, including clicks on quote, store and contact links (never what you type into a form). It sets first-party cookies (_ga and _ga_*) that last up to two years. Advertising features stay off, and nothing from Google loads before you say yes. Decline, or change your mind later, and those cookies are deleted.",
  },
  {
    title: "Referral tags to the store",
    body: "Links to ecanetworks.com carry a campaign tag so the store can tell which page sent you. The tag describes the page, never the person.",
  },
  {
    title: "Third party storage",
    body: "Fonts are served from this site, not from Google. Map links and the WhatsApp handoff open services run by their providers, which may set their own cookies once you use them, under their policies rather than ours.",
  },
  {
    title: "No advertising trackers",
    body: "There is no advertising pixel, no cross site profiling and no behavioural retargeting on this site. If that changes, this page changes with it and the date below moves.",
  },
  {
    title: "Clearing or blocking",
    body: "Every browser lets you clear site data or block storage per site. Core pages and contact details remain available when optional storage is blocked.",
  },
  {
    title: "Questions",
    body: `Write to ${COMPANY.email} or call ${COMPANY.phone} and a person, not a form, answers.`,
  },
];

function Cookies() {
  return (
    <>
      <PageSchema
        name="Cookie policy"
        path="/cookies"
        description="What ECA Networks stores in your browser, how Google Analytics runs only with your consent, and how to change your choice or clear cookies."
      />
      <Section className="pt-28 sm:pt-32">
        <div className="rise max-w-3xl">
          <Eyebrow>Cookie policy</Eyebrow>
          <Heading as="h1">
            One preference stored, <span className="ink-text">analytics only if you agree</span>
          </Heading>
          <Lead className="mt-5">
            {COMPANY.name} runs a brochure and quotation site, not an advertising network, so the
            browser storage list here is genuinely short.
          </Lead>
        </div>

        <div className="mt-12 grid max-w-4xl gap-4">
          {ITEMS.map((item, i) => (
            <Reveal key={item.title} delay={i * 45}>
              <Panel>
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </Panel>
            </Reveal>
          ))}
        </div>

        <div className="mt-10">
          <ChangeConsentButton />
        </div>

        <div className="mt-10 flex flex-wrap gap-5 text-sm font-semibold">
          <Link to="/privacy/" className="text-primary hover:underline">
            Privacy policy
          </Link>
          <Link to="/terms/" className="text-primary hover:underline">
            Terms and conditions
          </Link>
        </div>
      </Section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { FaqBlock } from "@/components/site/FaqBlock";
import { ArrowUpRight, Download, FileText, ShoppingCart, Truck, Warehouse } from "lucide-react";
import { ProductTable } from "@/components/site/ProductTable";
import {
  CtaBand,
  Eyebrow,
  Heading,
  Lead,
  Panel,
  QuoteButton,
  Reveal,
  Section,
  ShopButton,
  Content,
  CardContentWrapper,
} from "@/components/site/primitives";
import { PageSchema } from "@/components/site/PageSchema";
import { SpecGuideLinks } from "@/components/site/GuideCard";
import { PRODUCT_ROWS, type ProductRow } from "@/lib/products";
import { SHOP_CATEGORIES, shopCategoryUrl, SPEC_GUIDES, type ShopCategoryKey } from "@/lib/shop";
import { pageUrl } from "@/lib/seo";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Product Catalogue | ECA Networks Kenya" },
      {
        name: "description",
        content:
          "Browse our complete product catalogue of networking equipment and cabling products. Download the catalogue or request a quotation.",
      },
      { property: "og:title", content: "Product Catalogue | ECA Networks" },
      {
        property: "og:description",
        content:
          "Complete product catalogue of networking equipment, fibre optic cabling, connectivity hardware and tools available from ECA Networks Kenya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl(`/products`) }],
  }),
  component: ProductsPage,
});

const PAGE_FAQS = [
  {
    q: "Are prices shown in the catalogue?",
    a: "Pricing comes by quotation because reel lengths, quantities and brand options change the figure.",
    long: "Send the SKUs you need and pricing with availability comes back from the technical desk.",
  },
  {
    q: "Which brands do you stock?",
    a: "MikroTik, Hikvision, Dahua, Ubiquiti, TP-Link, HSGQ, Yealink and Starlink are the regular lines.",
    long: "Other brands are sourced on request when the specification calls for them.",
  },
  {
    q: "Is the stock genuine with warranty?",
    a: "Yes. Equipment comes through supplier channels with warranty handled locally from Nairobi.",
    long: "Warranty terms appear per line item on the quotation.",
  },
  {
    q: "Can I download the catalogue to share internally?",
    a: "Yes. The catalogue exports as a PDF from the table on this page.",
    long: "The export keeps whatever search or category filter you applied.",
  },
] as const;

/** Pick up to `n` real stocked names matching `test`, read live off PRODUCT_ROWS so this list
 * can never claim a product we don't actually carry. */
function pickStock(test: (row: ProductRow) => boolean, n = 4) {
  return PRODUCT_ROWS.filter(test)
    .map((r) => r.name)
    .slice(0, n);
}

type ShopBlogPost = {
  category: ShopCategoryKey;
  blurb: string;
  /** Real stocked examples (from PRODUCT_ROWS) or, where we don't carry row-level SKUs for this
   * line yet, the brands we supply it under. Never invented. */
  examples: string[];
  examplesAreBrands?: boolean;
  medium: string;
};

const SHOP_BLOG: ShopBlogPost[] = [
  {
    category: "fibreOptics",
    blurb:
      "Splicing, splitting and termination consumables for FTTH and backbone builds: splitters, patchcords, pigtails, adapters and the fusion and OTDR kit that proves the link before handover.",
    examples: pickStock(
      (r) =>
        r.category === "Fibre connectivity" ||
        /ODF|Closure|FAT\b/i.test(r.name) ||
        /Cleaver|OTDR|Splicer/i.test(r.name),
      5,
    ),
    medium: "products-category-fibre",
  },
  {
    category: "adss",
    blurb:
      "Aerial fibre cable rated by span, from short building-to-building drops to full pole routes shared with power lines.",
    examples: pickStock((r) => /ADSS/i.test(r.name), 5),
    medium: "products-category-adss",
  },
  {
    category: "structuredCabling",
    blurb:
      "Cabinets, CAT6 runs and the patching hardware that turns a server room into something a certification report will pass.",
    examples: pickStock((r) => /Cabinet|CAT ?6|Faceplate/i.test(r.name), 5),
    medium: "products-category-cabling",
  },
  {
    category: "wireless",
    blurb:
      "MikroTik and Ubiquiti routers, PoE switches, point to point and point to multipoint radios, and indoor or outdoor access points for offices, campuses and WISP links.",
    examples: pickStock(
      (r) =>
        (!/^HSGQ/i.test(r.name) && /Router|Mikrotik|Switch/i.test(r.name)) ||
        /Nanostation|EAP110/i.test(r.name),
      5,
    ),
    medium: "products-category-wireless",
  },
  {
    category: "hsgq",
    blurb:
      "HSGQ GPON and EPON OLTs, ONUs and SFP transceivers, the active hardware behind most of the FTTH rollouts we supply.",
    examples: pickStock((r) => /^HSGQ/i.test(r.name), 5),
    medium: "products-category-hsgq",
  },
  {
    category: "security",
    blurb:
      "IP CCTV cameras, NVRs and access control under the Hikvision and Dahua lines, sized to the storage and PoE budget the site actually needs.",
    examples: ["Hikvision", "Dahua"],
    examplesAreBrands: true,
    medium: "products-category-security",
  },
  {
    category: "power",
    blurb:
      "UPS and solar backup kits sized to keep routers, ONTs and switches running through load shedding, specified by runtime rather than guesswork.",
    examples: [],
    medium: "products-category-power",
  },
  {
    category: "pabx",
    blurb:
      "IP PABX systems and Yealink handsets for offices that want extensions, voicemail and call routing on the same cabling as the network.",
    examples: ["Yealink"],
    examplesAreBrands: true,
    medium: "products-category-pabx",
  },
];

const PRODUCT_HIGHLIGHTS = [
  {
    icon: Warehouse,
    title: "Extensive stock range",
    body: "Hundreds of networking products available from our Nairobi warehouse.",
  },
  {
    icon: FileText,
    title: "Downloadable catalogue",
    body: "Export the full product list as a PDF for offline reference and sharing.",
  },
  {
    icon: ShoppingCart,
    title: "Request pricing",
    body: "Contact our technical desk for competitive pricing on any product.",
  },
  {
    icon: Truck,
    title: "Nationwide delivery",
    body: "We ship to all major towns across Kenya with fast turnaround times.",
  },
];

function ProductsPage() {
  return (
    <>
      <PageSchema name="Product catalogue" path="/products" type="CollectionPage" description="Browse our complete product catalogue of networking equipment and cabling products. Download the catalogue or request a quotation."
        extra={[
          {
            "@type": "ItemList",
            name: "ECA Networks product catalogue",
            numberOfItems: PRODUCT_ROWS.length,
            itemListElement: PRODUCT_ROWS.map((row, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: row.name,
            })),
          },
        ]}
      />
      {/* Hero Section */}
      <Section className="pt-16 sm:pt-24">
        <Content>
          <div className="rise flex flex-col items-center text-center">
            <Eyebrow>Product Catalogue</Eyebrow>
            <Heading as="h1" center className="mt-4 max-w-4xl">
              Complete range of networking equipment & cabling
            </Heading>
            <Lead center className="mt-6 max-w-2xl">
              Browse our full product catalogue of fibre optic, copper connectivity, and active
              networking equipment. All items are available from our Nairobi warehouse.
            </Lead>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <QuoteButton label="Request quotation" />
              <ShopButton label="Browse online store" />
            </div>
          </div>
        </Content>
      </Section>

      {/* Value Proposition Section */}
      <Section className="pt-12 sm:pt-16">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>Why Choose ECA</Eyebrow>
          <Heading center className="mt-4">
            Products backed by expertise
          </Heading>
          <Lead center className="mt-6 max-w-3xl">
            We don't just stock products — we help you specify the right solution. Every item in
            our catalogue is selected for Kenyan deployment conditions.
          </Lead>
        </Reveal>
        
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCT_HIGHLIGHTS.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={i * 70}>
                <CardContentWrapper>
                  <Panel className="flex h-full flex-col items-center text-center p-6 transition-transform hover:-translate-y-1">
                    {/* Rendered missing Icon */}
                    <div className="mb-5 flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-6" strokeWidth={1.5} />
                    </div>
                    {/* Fixed semantic hierarchy */}
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </Panel>
                </CardContentWrapper>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Shop By Category — what each line is, who stocks it, where to buy it */}
      <Section className="pt-16 sm:pt-24">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>Shop by category</Eyebrow>
          <Heading center className="mt-4">
            What each product line is, and where to buy it
          </Heading>
          <Lead center className="mt-6 max-w-3xl">
            The quotation desk handles project volumes and mixed bills of materials. For a single
            item at the published price, each line below opens straight to its category on the
            ECA Networks online store.
          </Lead>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SHOP_BLOG.map((post, i) => {
            const meta = SHOP_CATEGORIES[post.category];
            return (
              <Reveal key={post.category} delay={i * 60}>
                <CardContentWrapper>
                  <Panel className="flex h-full flex-col p-6">
                    <h3 className="text-lg font-bold tracking-tight text-foreground">
                      {meta.label}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {post.blurb}
                    </p>
                    {post.examples.length > 0 ? (
                      <p className="mt-4 text-xs text-muted-foreground">
                        <span className="font-bold text-foreground">
                          {post.examplesAreBrands ? "Brands: " : "Stocked: "}
                        </span>
                        {post.examples.join(", ")}
                      </p>
                    ) : null}
                    <SpecGuideLinks
                      slugs={SPEC_GUIDES[post.category]}
                      className="mt-5 border-t border-border pt-4"
                    />
                    <a
                      href={shopCategoryUrl(post.category, post.medium)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary/80"
                    >
                      Shop {meta.label}
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </Panel>
                </CardContentWrapper>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Catalogue Table Section */}
      <Section className="pt-16 sm:pt-24">
        <Reveal className="flex flex-col items-center text-center">
          <Eyebrow>Browse Products</Eyebrow>
          <Heading center className="mt-4">
            Filter, search and download the catalogue
          </Heading>
          <Lead center className="mt-6 max-w-3xl">
            Use the search and category filters to find what you need. Download the full catalogue
            as a PDF for offline use, or contact us for pricing and availability.
          </Lead>
          
          <div className="mt-10 w-full text-left">
            <ProductTable />
          </div>
        </Reveal>
      </Section>

      {/* Bottom CTA Card */}
      <Section className="pt-12 pb-16">
        <Reveal>
          <div className="gloss relative overflow-hidden rounded-[2.5rem] border border-border/50 bg-muted/30 p-8 shadow-sm sm:p-14 text-center">
            <div className="relative z-10 flex flex-col items-center">
              <Heading center>Need a formal quotation?</Heading>
              <Lead center className="mt-5 max-w-2xl text-muted-foreground">
                For project pricing, bulk orders, or specialised requirements, our technical desk
                will prepare a detailed quotation within 24 hours.
              </Lead>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <QuoteButton label="Request quotation" />
                <ShopButton medium="products-contact" />
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <FaqBlock items={PAGE_FAQS} title="Questions about the catalogue" />

      <CtaBand
        title="Ready to specify your project?"
        body="Download the catalogue, share it with your team, and send us the SKUs you need. We'll reply with availability and pricing."
      />
    </>
  );
}
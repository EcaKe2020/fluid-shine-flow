import logo from "@/assets/logo.png";
import eldoretShop from "@/assets/eldoret-shop.jpg";
import mombasaShop from "@/assets/mombasa-shop.webp";
import { BRANDS, COMPANY, LOCATIONS, SHOP_URL, SITE_URL as SITE, SOCIAL, SOLUTIONS } from "@/lib/eca";
import { absUrl, ORG_ID, WEBSITE_ID, pageUrl } from "@/lib/seo";

/** Machine-readable opening hours per counter (the display strings in eca.ts are prose). */
const HOURS: Record<string, { days: string[]; opens: string; closes: string }[]> = {
  Nairobi: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    { days: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
  Eldoret: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
  ],
  Mombasa: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    { days: ["Saturday"], opens: "09:00", closes: "13:00" },
  ],
};

/** Shopfront photo of each counter, for LocalBusiness.image: Google prefers a photo of the place. */
const PHOTO: Record<string, string | undefined> = {
  Eldoret: eldoretShop,
  Mombasa: mombasaShop,
};

/** County each counter sits in, for PostalAddress.addressRegion. */
const REGION: Record<string, string> = {
  Nairobi: "Nairobi",
  Eldoret: "Uasin Gishu",
  Mombasa: "Mombasa",
};

/**
 * Map pin of each counter in decimal degrees, emitted as GeoCoordinates when filled in.
 * Copy the figures from the Google Business Profile listing of that counter, so search
 * engines see the same point as Google Maps. Leave undefined until then: a guessed or
 * city-centre coordinate is worse than none.
 */
const GEO: Record<string, { latitude: number; longitude: number } | undefined> = {
  Nairobi: undefined,
  Eldoret: undefined,
  Mombasa: undefined,
};

/** Organisation, branch and website structured data, rendered once per page. */
export function BusinessSchema() {
  const logoUrl = absUrl(logo);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: COMPANY.name,
        alternateName: COMPANY.short,
        url: SITE,
        logo: { "@type": "ImageObject", url: logoUrl, caption: `${COMPANY.short} logo` },
        image: logoUrl,
        foundingDate: String(COMPANY.founded),
        email: COMPANY.email,
        telephone: COMPANY.phone,
        description: COMPANY.tagline,
        slogan: "Fibre and network infrastructure, stocked in Kenya.",
        sameAs: [SHOP_URL, ...SOCIAL.map((s) => s.url)],
        knowsAbout: [
          "fibre optic cable supply",
          "ADSS and aerial fibre",
          "FTTH and GPON equipment",
          "structured cabling",
          "MikroTik and networking equipment",
          "wireless and ISP equipment",
          "Starlink hardware",
          "CCTV and access control",
          "PABX and IP telephony",
        ],
        brand: BRANDS.map((brand) => ({ "@type": "Brand", name: brand })),
        areaServed: { "@type": "Country", name: "Kenya" },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: COMPANY.phone,
            email: COMPANY.email,
            areaServed: "KE",
            availableLanguage: ["English", "Swahili"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: LOCATIONS[1]?.phone ?? COMPANY.phone,
            areaServed: "KE",
            availableLanguage: ["English", "Swahili"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Networking, fibre and security equipment",
          itemListElement: SOLUTIONS.map((s) => ({
            "@type": "OfferCatalog",
            name: s.title,
            description: s.blurb,
            url: pageUrl(`/solutions/${s.slug}`),
          })),
        },
      },
      ...LOCATIONS.map((location) => ({
        "@type": ["LocalBusiness", "ElectronicsStore"],
        "@id": `${pageUrl(`/`)}#${location.city.toLowerCase()}`,
        name: `${COMPANY.short} ${location.city}`,
        parentOrganization: { "@id": ORG_ID },
        url: pageUrl(location.page),
        image: PHOTO[location.city] ? [absUrl(PHOTO[location.city]!), logoUrl] : logoUrl,
        telephone: location.phone,
        email: COMPANY.email,
        openingHoursSpecification: (HOURS[location.city] ?? []).map((h) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: h.days,
          opens: h.opens,
          closes: h.closes,
        })),
        hasMap: location.maps,
        address: {
          "@type": "PostalAddress",
          streetAddress: location.address,
          addressLocality: location.city,
          addressRegion: REGION[location.city],
          addressCountry: "KE",
        },
        ...(GEO[location.city]
          ? { geo: { "@type": "GeoCoordinates", ...GEO[location.city] } }
          : {}),
        areaServed: { "@type": "Country", name: "Kenya" },
        priceRange: "KES",
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE,
        name: COMPANY.short,
        inLanguage: "en-KE",
        publisher: { "@id": ORG_ID },
        // Searches the guides (/guides/?q=...). Google retired the sitelinks search box in
        // 2024, but other search and answer engines still read this.
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${pageUrl("/guides")}?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}

import logo from "@/assets/logo.png";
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
        url: pageUrl(`/locations/${location.city.toLowerCase()}`),
        image: logoUrl,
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
          addressCountry: "KE",
        },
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
      },
    ],
  };

  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}

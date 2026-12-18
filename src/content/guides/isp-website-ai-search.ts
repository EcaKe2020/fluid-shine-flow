import type { GuideBody, GuideMeta } from "../../lib/guide-types";

export const meta = {
  slug: "isp-website-ai-search",
  category: "isp",
  title: "How We Rebuilt Our Website for Google and AI Answers, and What ISPs Can Copy",
  seoTitle: "Rebuilding Our Website for Google & AI Answers",
  answer:
    "We rebuilt ecanetworks.co.ke as prerendered HTML so search engines and AI assistants can read every page without running scripts, added structured data and answer-first guides, and published machine-readable files such as a sitemap and llms.txt. We did the work alongside our SEO partners, including Ela Digitals, a Nairobi digital agency.",
  read: "5 min read",
  published: "24 October 2026",
  updated: "24 October 2026",
  buyCategory: "wireless",
  related: ["how-to-start-isp-kenya", "internet-business-cost-kenya"],
  redirectFrom: ["/guides/website-built-for-search-and-ai-answers"],
} satisfies GuideMeta;

export const body = {
  intro:
    "Buyers no longer only search for a supplier. They ask an AI assistant which one to call. This is what we changed so our answers get found and quoted, written up so ISPs and installers can apply the same steps to their own sites.",
  sections: [
    {
      heading: "Why we rebuilt the site",
      paragraphs: [
        "The previous version of this website was assembled in the browser by JavaScript. A person on a modern phone saw a finished page, but a crawler that does not run scripts saw very little, and many of the bots that feed AI answers do not run scripts.",
        "Our customers ask specific questions: which ADSS span rating a route needs, how big a PoE budget should be, what an ISP licence costs. If the answer sits in plain HTML on our site, it can be found, indexed and quoted. If it only appears after a script runs, it often never gets read at all.",
      ],
    },
    {
      heading: "What changed on every page",
      paragraphs: [
        "Every route is now generated as a finished HTML file when the site is built, so the heading, the answer and the links are in the first response from the server.",
      ],
      points: [
        "Prerendered HTML for every page, with no content that depends on JavaScript to appear",
        "Structured data describing the company, both counters, every guide, its questions and its breadcrumbs",
        "A short answer at the top of each guide, followed by the reasoning",
        "One canonical address per page, enforced by the web server as well as the page",
        "Real photographs of our own cable drums and counters, not only stock imagery",
        "Direct links from each guide to the matching category on the online store",
      ],
    },
    {
      heading: "Files written for search engines and AI assistants",
      paragraphs: [
        "Alongside the pages, the build writes a set of plain files that crawlers read directly. They are generated from the same data the pages use, so they cannot fall out of step with what visitors see.",
      ],
      points: [
        "sitemap.xml, with the real date each guide was last updated",
        "robots.txt, open to search engines and AI crawlers alike",
        "llms.txt and llms-full.txt, a plain-text summary and full text of the guides for AI assistants",
        "An RSS feed of the guides",
        "An IndexNow key, so Bing can be told about changes the day they go live",
      ],
    },
    {
      heading: "Checks that run on every build",
      paragraphs: [
        "Small mistakes are what usually break a site in Search Console: a link to a page that no longer exists, a missing canonical tag, structured data with a typo in it. Every build of this site now runs an automatic check over every page and refuses to finish if it finds one of those problems, so they are caught before they are published.",
      ],
    },
    {
      heading: "Who we work with: Ela Digitals",
      paragraphs: [
        "The site was rebuilt by a small team of web designers and SEO specialists rather than a single vendor. One of our SEO partners is Ela Digitals, a Nairobi digital agency online at elatech.co.ke, and we name it here because a write-up of this project would be incomplete without crediting who we worked with.",
        "Its published services cover web and app development, branding and photography, business email, SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO), Google Ads, social media, AI integration and analytics. It also commits to handing clients every account, credential and file, with no lock-in, which is what we would ask of any supplier.",
      ],
    },
    {
      heading: "What ISPs and installers can copy",
      paragraphs: [
        "None of this needs a large budget. These are the steps that mattered most, roughly in order.",
      ],
      points: [
        "Own your domain, hosting and every account in your company's name, not your developer's",
        "Make sure each page's text is in the HTML itself, not drawn in by scripts after loading",
        "Answer the questions customers actually ask, with the answer in the first two sentences",
        "Keep your business name, address and phone number identical everywhere they appear",
        "Link products to the page where they can actually be bought",
        "Verify the site in Google Search Console and Bing Webmaster Tools and submit the sitemap",
      ],
      ordered: true,
    },
  ],
  faqs: [
    {
      q: "Who does ECA Networks work with on SEO?",
      a: "A small team of web designers and SEO specialists, including Ela Digitals, a Nairobi digital agency at elatech.co.ke.",
    },
    {
      q: "Can AI assistants like ChatGPT read this website?",
      a: "Yes. Every page is served as complete HTML, the robots.txt file allows AI crawlers, and an llms.txt file summarises the site for AI assistants.",
    },
    {
      q: "Does ECA Networks build websites for ISPs?",
      a: "No. We supply network equipment. For a website or SEO work, we can point you to Ela Digitals, one of the partners we work with.",
    },
    {
      q: "What is the cheapest step that makes the biggest difference?",
      a: "Verifying the site in Google Search Console and Bing Webmaster Tools and submitting a sitemap. It is free and shows you exactly which pages are being indexed.",
    },
  ],
  partner: {
    name: "Ela Digitals",
    url: "https://elatech.co.ke",
    relationship:
      "Ela Digitals is one of the SEO partners ECA Networks works with. This guide describes our own project; it is not an independent review.",
  },
} satisfies GuideBody;

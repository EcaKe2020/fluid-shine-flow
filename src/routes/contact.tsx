import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Paperclip, Phone, CheckCircle2, Copy } from "lucide-react";
import { COMPANY, LOCATIONS, SOLUTIONS, TZ_URL } from "@/lib/eca";
import { FaqList } from "@/components/site/Faq";
import { notify } from "@/lib/notify";
import { track } from "@/lib/analytics";
import {
  Eyebrow,
  Heading,
  Lead,
  Reveal,
  Section,
  ShopButton,
  WhatsAppButton,
  Content,
} from "@/components/site/primitives";
import { PageSchema } from "@/components/site/PageSchema";
import { pageUrl } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ECA Networks | Nairobi, Eldoret and Mombasa" },
      {
        name: "description",
        content:
          "Contact the ECA Networks technical desk in Nairobi, Eldoret or Mombasa. Send a request for quotation and get pricing, stock status and specification advice.",
      },
      { property: "og:title", content: "Contact ECA Networks: Nairobi, Eldoret and Mombasa" },
      {
        property: "og:description",
        content:
          "Phone, WhatsApp, email and counter details for all three ECA Networks branches, plus a lean request for quotation form built around what the desk needs to price a job.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: pageUrl(`/contact`) }],
  }),
  component: Contact,
});

const PROJECT_TYPES = [
  ...SOLUTIONS.map((s) => s.title),
  "Mixed project or tender",
  "General enquiry",
];

const FAQS = [
  {
    q: "Where is ECA Networks located?",
    a: `${COMPANY.name} runs three counters: Gaberone Plaza on Moi Avenue in Nairobi, Veecam House in Eldoret and Meru Road, near Fantasy Restaurant, in Mombasa. Orders are dispatched countrywide by courier and can also be collected at any of the three.`,
  },
  {
    q: "What details should a request for quotation include?",
    a: "Site type, quantities or distances, whether the route is aerial, ducted or indoor, the county for freight, and any brand or grade constraints. That is usually enough to price without a second round of questions.",
  },
  {
    q: "How quickly does the desk reply?",
    a: "Within the same working day for clear lists received during business hours. Requests needing drawing interpretation are acknowledged first and priced after review.",
  },
];

function reference() {
  const now = new Date();
  const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const seq = String(Math.floor(Math.random() * 9000) + 1000);
  return `RFQ-${stamp}-${seq}`;
}

function Contact() {
  const [sentRef, setSentRef] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    projectType: PROJECT_TYPES[0] ?? "General enquiry",
    message: "",
  });

  const set =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = reference();
    const body = [
      `Reference: ${ref}`,
      `Name: ${form.name}`,
      `Company: ${form.company}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      `Project type: ${form.projectType}`,
      fileName ? `Attachment to follow: ${fileName}` : "",
      "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n");

    window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
      `${ref} from ${form.company || form.name}`,
    )}&body=${encodeURIComponent(body)}`;
    setSentRef(ref);
    // The project type is a fixed list; nothing the visitor typed is sent.
    track("generate_lead", { method: "rfq_form", project_type: form.projectType });
    notify("RFQ reference generated", {
      description: "Opening your mail client with formatted specifications.",
    });
  };

  const field =
    "mt-1.5 w-full rounded-lg border border-border bg-background/70 px-4 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/25";

  return (
    <>
      <PageSchema name="Contact ECA Networks" path="/contact" type="ContactPage" description="Contact the ECA Networks technical desk in Nairobi, Eldoret or Mombasa. Send a request for quotation and get pricing, stock status and specification advice." />

      <Section className="pt-28 sm:pt-32">
        <Content>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] items-start">
            <div className="rise">
              <Eyebrow>Get a quotation</Eyebrow>
              <Heading as="h1">
                Send the specification and the technical desk returns a quotation
              </Heading>
              <Lead className="mt-5">
                A request that includes distances, quantities and the county gets a complete answer
                first time. Everything else takes an extra phone call, and we would rather skip it.
              </Lead>

              <div className="mt-10 grid gap-5 sm:grid-cols-2">
                {LOCATIONS.map((loc) => (
                  <div key={loc.city} className="sheen p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">
                        {loc.label}
                      </p>
                      <h2 className="mt-2 text-xl font-bold text-foreground">{loc.city}</h2>
                      <p className="mt-4 flex items-start gap-2.5 text-sm text-muted-foreground">
                        <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
                        {loc.address}
                      </p>
                      <p className="mt-2.5 flex items-center gap-2.5 text-sm">
                        <Phone className="size-4 shrink-0 text-primary" />
                        <a
                          href={loc.phoneHref}
                          className="font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {loc.phone}
                        </a>
                      </p>
                      <p className="mt-2.5 flex items-center gap-2.5 text-sm text-muted-foreground">
                        <Clock className="mt-0.5 size-4 shrink-0 text-primary" />
                        {loc.hours}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-5 border-t border-border/60 pt-4">
                      <a
                        href={loc.maps}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                      >
                        Directions
                        <ArrowUpRight className="size-3.5" />
                      </a>
                      <Link
                        to={loc.page}
                        className="text-sm font-semibold text-foreground hover:text-primary"
                      >
                        More about {loc.city}
                      </Link>
                    </div>
                  </div>
                ))}
                <div className="sheen p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ember">
                      Sister store
                    </p>
                    <h2 className="mt-2 text-xl font-bold text-foreground">Tanzania</h2>
                    <p className="mt-4 text-sm text-muted-foreground">
                      Dar es Salaam and the rest of Tanzania are served by E.A. Networks Ltd,
                      our sister company, from a dedicated local store.
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-5 border-t border-border/60 pt-4">
                    <a
                      href={TZ_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Visit ecanetworks.co.tz
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-2.5 text-sm">
                <Mail className="size-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-foreground hover:text-primary transition-colors"
                >
                  {COMPANY.email}
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <WhatsAppButton />
                <ShopButton medium="contact-page" />
              </div>
            </div>

            <Reveal>
              <div className="sheen p-6 sm:p-8">
                <div className="border-b border-border/80 pb-4 mb-6">
                  <h2 className="text-xl font-bold text-foreground">Request for quotation</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Seven fields, one reference number. Submitting opens your mail client with
                    everything formatted for the desk.
                  </p>
                </div>

                <form onSubmit={submit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-medium text-foreground">
                      Name <span className="text-primary">*</span>
                      <input
                        required
                        value={form.name}
                        onChange={set("name")}
                        className={field}
                        placeholder="John Doe"
                      />
                    </label>
                    <label className="block text-sm font-medium text-foreground">
                      Company
                      <input
                        value={form.company}
                        onChange={set("company")}
                        className={field}
                        placeholder="Company Ltd"
                      />
                    </label>
                    <label className="block text-sm font-medium text-foreground">
                      Email <span className="text-primary">*</span>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={set("email")}
                        className={field}
                        placeholder="john@company.com"
                      />
                    </label>
                    <label className="block text-sm font-medium text-foreground">
                      Phone
                      <input
                        value={form.phone}
                        onChange={set("phone")}
                        className={field}
                        placeholder="07xx xxx xxx"
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium text-foreground">
                    Project type
                    <select
                      value={form.projectType}
                      onChange={set("projectType")}
                      className={field}
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium text-foreground">
                    Message <span className="text-primary">*</span>
                    <textarea
                      required
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      className={field}
                      placeholder="Example: 2.4 km aerial route, 12 core ADSS, longest span 110 m, 8 closures, 40 subscriber drops, delivery to Nakuru."
                    />
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-border px-4 py-3 text-sm text-muted-foreground transition hover:border-primary hover:text-foreground">
                    <Paperclip className="size-4 text-primary shrink-0" />
                    <span className="truncate">{fileName || "Attach a drawing or part list, optional"}</span>
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-primary px-6 py-3 text-sm font-bold text-primary-foreground  transition hover:bg-primary/90"
                  >
                    Send request
                  </button>

                  {sentRef ? (
                    <div className="mt-4 rounded-lg border border-ember/30 bg-ember/5 p-4 text-sm text-foreground space-y-2">
                      <div className="flex items-center gap-2 font-bold text-ember">
                        <CheckCircle2 className="size-4" />
                        <span>Reference generated: {sentRef}</span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        If your mail client did not open automatically, copy your reference and email{" "}
                        <a href={`mailto:${COMPANY.email}`} className="text-primary font-semibold underline">
                          {COMPANY.email}
                        </a>{" "}
                        directly with the subject line containing <span className="font-mono font-bold text-foreground">{sentRef}</span>.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard.writeText(sentRef);
                          notify("Reference copied to clipboard");
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline pt-1"
                      >
                        <Copy className="size-3.5" /> Copy reference code
                      </button>
                    </div>
                  ) : null}
                </form>
              </div>
            </Reveal>
          </div>
        </Content>
      </Section>

      <Section className="py-20">
        <Content>
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <Eyebrow>Directions</Eyebrow>
              <Heading className="mt-2">Find the counter without calling for landmarks</Heading>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {LOCATIONS.map((loc, i) => (
              <Reveal key={`map-${loc.city}`} delay={i * 80}>
                <div className="sheen overflow-hidden p-2">
                  <iframe
                    title={`Map of ECA Networks ${loc.city}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(loc.mapQuery)}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[300px] w-full rounded-[12px] border-0"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 p-4">
                    <p className="text-sm font-bold text-foreground">
                      {loc.city}
                      <span className="ml-2 font-normal text-muted-foreground">{loc.address}</span>
                    </p>
                    <a
                      href={loc.maps}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                    >
                      Get directions
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Content>
      </Section>

      <Section className="py-20 border-t border-border/80">
        <Content>
          <Reveal>
            <div className="max-w-xl mb-10">
              <Eyebrow>Answers</Eyebrow>
              <Heading className="mt-2">Before you write</Heading>
            </div>
          </Reveal>
          <FaqList items={FAQS} />
        </Content>
      </Section>
    </>
  );
}
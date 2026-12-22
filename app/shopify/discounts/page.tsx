import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";
import { AppCta } from "@/components/shopify/AppCta";
import { SalePriceMockup } from "@/components/shopify/SalePriceMockup";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata, absoluteUrl } from "@/lib/seo";
import { site } from "@/content/site";
import { discountsApp as app, shopifyContact } from "@/content/shopify";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Tribus Discounts for Shopify",
  description:
    "Run sales, tiered offers, free gifts and promo codes from one place, and show them as real sale prices across your Shopify store. 14-day free trial.",
  path: "/shopify/discounts",
});

const ACCENT_DOT: Record<string, string> = {
  teal: "bg-teal",
  indigo: "bg-indigo",
  coral: "bg-coral",
  amber: "bg-amber",
  blue: "bg-blue",
  green: "bg-green",
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${absoluteUrl("/shopify/discounts")}#app`,
  name: app.listingName,
  alternateName: app.name,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Shopify",
  url: absoluteUrl("/shopify/discounts"),
  description: app.summary,
  publisher: { "@id": `${site.url}/#organization` },
  offers: app.plans.map((p) => ({
    "@type": "Offer",
    name: p.name,
    price: p.price.replace("$", ""),
    priceCurrency: "USD",
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: app.faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function DiscountsAppPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Shopify apps", path: "/shopify" },
            { name: app.name, path: "/shopify/discounts" },
          ]),
          softwareSchema,
          faqSchema,
        ]}
      />

      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="bg-mesh pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-teal-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-teal" />
              <Link href="/shopify">Shopify app</Link>
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl text-balance">
              {app.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg text-ink-soft text-balance">
              {app.name} runs sales, tiered offers, free gifts and promo codes
              from one place, on their own schedule. Simple sales show up as
              real sale prices everywhere in your store, and checkout uses
              Shopify’s own discount engine.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <AppCta placement="hero" />
              <a
                href="#pricing"
                className="inline-flex items-center rounded-full px-5 py-3.5 text-base font-semibold text-ink ring-1 ring-ink/15 transition-colors hover:bg-ink/[0.04]"
              >
                See pricing
              </a>
            </div>
            <p className="mt-4 text-sm text-ink-soft">
              {app.appStoreUrl
                ? `${app.trialDays}-day free trial on every plan.`
                : `Coming soon to the Shopify App Store. ${app.trialDays}-day free trial on every plan.`}
            </p>
          </div>
          <Reveal>
            <SalePriceMockup />
          </Reveal>
        </div>
      </div>

      {/* Clients */}
      <div className="mx-auto max-w-7xl px-5 pb-4 sm:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-wider text-ink-soft">
          Made by the team that builds e-commerce for
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-14 gap-y-6">
          {app.clients.map((c) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={c.name}
              src={c.logo}
              alt={c.name}
              width={c.width}
              height={c.height}
              loading="lazy"
              style={{ height: 40 * (c.scale ?? 1), width: "auto" }}
              className="select-none mix-blend-multiply"
            />
          ))}
        </div>
      </div>

      {/* Features */}
      <Section id="features">
        <SectionHeading
          kicker="What it does"
          title="Build a campaign in a few steps. Let it run on its own."
          description="Everything a store needs for a busy promotions calendar, without stacking five apps on top of each other."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {app.features.map((f, i) => (
            <Reveal key={f.title} delay={0.04 * i}>
              <div className="h-full rounded-[var(--radius-xl2)] bg-white p-6 shadow-card ring-1 ring-ink/5">
                <span className={cn("block h-2 w-10 rounded-full", ACCENT_DOT[f.accent])} />
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-ink-soft">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-ink-soft">{app.themes}</p>
      </Section>

      {/* Why it's safe */}
      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-3">
          {[
            {
              t: "Checkout never waits for us",
              b: "Discounts at checkout run inside Shopify, through a Shopify Function. If our servers are slow or down, your shoppers still get their discount.",
            },
            {
              t: "Prices come back on time",
              b: "Every sale price is recorded with the original price, and restored when the campaign ends. One button restores everything at once.",
            },
            {
              t: "Test before you publish",
              b: "The test cart shows which campaign applies to any cart, and why, before a single shopper sees it.",
            },
          ].map((x) => (
            <div key={x.t}>
              <h3 className="font-display text-2xl font-bold text-ink">{x.t}</h3>
              <p className="mt-3 text-lg text-ink-soft">{x.b}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Getting started */}
      <Section id="getting-started">
        <SectionHeading kicker="Getting started" title="Live in minutes." />
        <ol className="mt-10 grid gap-5 md:grid-cols-4">
          {app.steps.map((s, i) => (
            <li key={s} className="rounded-[var(--radius-xl2)] bg-white p-6 shadow-card ring-1 ring-ink/5">
              <span className="font-display text-4xl font-bold text-teal">{i + 1}</span>
              <p className="mt-3 text-ink-soft">{s}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Pricing */}
      <Section id="pricing">
        <SectionHeading
          align="center"
          kicker="Pricing"
          title="Every feature on every plan."
          description="Plans differ only by how many discounted orders you get a month, across all your campaigns together, and by the support you get."
        />
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-ink-soft">
          <span>✓ {app.trialDays}-day free trial</span>
          <span>✓ Billed by Shopify, on your Shopify invoice</span>
          <span>✓ Change or cancel any time</span>
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {app.plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-[var(--radius-xl2)] p-7",
                p.highlight
                  ? "bg-ink text-paper shadow-card-hover lg:-my-3 lg:py-10"
                  : "bg-white text-ink shadow-card ring-1 ring-ink/5",
              )}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-7 rounded-full bg-teal px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">
                  Most popular
                </span>
              )}
              <p className="font-display text-xl font-bold">{p.name}</p>
              <p className={cn("mt-1 min-h-[3rem] text-sm", p.highlight ? "text-paper/70" : "text-ink-soft")}>{p.fit}</p>
              <p className="mt-4 font-display text-5xl font-bold tracking-tight">
                {p.price}
                <span className={cn("text-base font-medium tracking-normal", p.highlight ? "text-paper/60" : "text-ink-soft")}>/month</span>
              </p>
              <p className={cn("mt-2 text-sm font-semibold", p.highlight ? "text-teal" : "text-teal-ink")}>
                Up to {p.orders} discounted orders / month
              </p>
              <div className="mt-6">
                <AppCta
                  placement={`pricing_${p.name.toLowerCase()}`}
                  tone={p.highlight ? "light" : "dark"}
                  className="w-full px-4 py-3 text-sm"
                />
              </div>
              <ul className={cn("mt-7 space-y-3 border-t pt-6 text-sm", p.highlight ? "border-paper/15 text-paper/85" : "border-ink/10 text-ink-soft")}>
                {app.included.map((f) => (
                  <li key={f} className="flex gap-3">
                    <Check light={p.highlight} />
                    {f}
                  </li>
                ))}
                <li className={cn("flex gap-3 font-semibold", p.highlight ? "text-paper" : "text-ink")}>
                  <Check light={p.highlight} />
                  {p.support}
                </li>
              </ul>
            </div>
          ))}
        </div>

        {/* Enterprise */}
        <div id="enterprise" className="relative mt-8 overflow-hidden rounded-[var(--radius-xl2)] bg-white p-8 shadow-card ring-1 ring-ink/5 sm:p-10">
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-mesh opacity-70" />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.3fr_auto] lg:items-center">
            <div>
              <p className="font-display text-2xl font-bold text-ink">Enterprise</p>
              <p className="mt-1 text-ink-soft">{app.enterprise.fit}</p>
              <p className="mt-3 font-display text-3xl font-bold text-ink">Custom pricing</p>
            </div>
            <ul className="grid gap-3 text-ink-soft sm:grid-cols-2">
              {app.enterprise.perks.map((perk) => (
                <li key={perk} className="flex gap-3">
                  <Check />
                  {perk}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${shopifyContact.sales}?subject=${encodeURIComponent("Tribus Discounts Enterprise")}`}
              className="inline-flex items-center justify-center rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition-transform hover:-translate-y-0.5 hover:bg-teal-ink"
            >
              Talk to sales
            </a>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-ink-soft">
          Prices in USD. A discounted order is any order where at least one of
          your campaigns applied, counted once across all campaigns; orders
          with no discount don’t count. Go over your plan and your discounts keep working; we
          ask you to move to the next plan. Enterprise plans are added to your
          store once we agree, and you pick them on the app’s plan page.
        </p>
      </Section>

      {/* FAQ */}
      <Section id="faq">
        <SectionHeading kicker="FAQ" title="Questions merchants ask." />
        <div className="mt-10 divide-y divide-ink/10 rounded-[var(--radius-xl2)] bg-white px-6 shadow-card ring-1 ring-ink/5">
          {app.faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink">
                {f.q}
                <span className="text-2xl text-teal transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-6 text-ink-soft">
          More in the <Link href="/shopify/discounts/support" className="text-teal-ink underline">support guide</Link>.
        </p>
      </Section>

      {/* Early access / contact */}
      <Section id="early-access">
        <div className="grid gap-12 rounded-[var(--radius-xl2)] bg-ink p-8 text-paper sm:p-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              {app.appStoreUrl ? "Questions before you install?" : "Be first to try it."}
            </h2>
            <p className="mt-4 text-lg text-paper/70">
              {app.appStoreUrl
                ? "Tell us about your store and the promotions you run. We answer on working days."
                : "Tell us about your store and we’ll let you know as soon as Tribus Discounts is on the Shopify App Store."}
            </p>
            {app.appStoreUrl && (
              <div className="mt-6">
                <AppCta placement="footer" tone="light" />
              </div>
            )}
          </div>
          <div className="rounded-[var(--radius-xl2)] bg-paper p-6 text-ink sm:p-8">
            <ContactForm
              source="shopify-discounts"
              messageLabel="Your store and the promotions you run"
              messagePlaceholder="Store URL, roughly how many orders a month, and what you want to run…"
              submitLabel={app.appStoreUrl ? "Send" : "Request early access"}
            />
          </div>
        </div>
      </Section>

      <div className="mx-auto max-w-7xl px-5 pb-8 text-sm text-ink-soft sm:px-8">
        <Link href="/shopify/discounts/support" className="underline">Support</Link>
        {" · "}
        <Link href="/shopify/discounts/privacy" className="underline">Privacy policy</Link>
        {" · "}
        <a href={`mailto:${shopifyContact.support}`} className="underline">{shopifyContact.support}</a>
      </div>
    </>
  );
}

function Check({ light = false }: { light?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className={cn("mt-0.5 h-4 w-4 shrink-0", light ? "text-teal" : "text-teal-ink")}
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 10.5l4 4 8-9" />
    </svg>
  );
}

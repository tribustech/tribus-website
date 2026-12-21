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
          kicker="Pricing"
          title="Every feature on every plan."
          description={`Plans differ only by how many orders a month use one of your campaigns. ${app.trialDays}-day free trial, billed by Shopify on your Shopify invoice.`}
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {app.plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "flex flex-col rounded-[var(--radius-xl2)] p-6 ring-1",
                p.highlight ? "bg-ink text-paper ring-ink" : "bg-white text-ink shadow-card ring-ink/5",
              )}
            >
              <p className="font-semibold">{p.name}</p>
              <p className="mt-3 font-display text-4xl font-bold">
                {p.price}
                <span className={cn("text-base font-medium", p.highlight ? "text-paper/60" : "text-ink-soft")}>/month</span>
              </p>
              <p className={cn("mt-3", p.highlight ? "text-paper/80" : "text-ink-soft")}>
                {p.orders} orders with a campaign, per month
              </p>
            </div>
          ))}
          <div id="enterprise" className="flex flex-col rounded-[var(--radius-xl2)] bg-teal/15 p-6 ring-1 ring-teal/30">
            <p className="font-semibold text-ink">Enterprise</p>
            <p className="mt-3 font-display text-4xl font-bold text-ink">Custom</p>
            <p className="mt-3 text-ink-soft">
              Above 10,000 orders, or custom terms: onboarding, theme help and priority support.
            </p>
            <a
              href={`mailto:${shopifyContact.sales}?subject=${encodeURIComponent("Tribus Discounts Enterprise")}`}
              className="mt-auto pt-4 font-semibold text-teal-ink underline underline-offset-4"
            >
              Talk to us
            </a>
          </div>
        </div>
        <p className="mt-6 text-ink-soft">
          Go over your plan and your discounts keep working; we ask you to move
          to the next plan. Enterprise plans are added to your store once we
          agree, and you pick them on the app’s plan page like any other.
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

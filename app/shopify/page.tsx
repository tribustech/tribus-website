import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { discountsApp, shopifyContact } from "@/content/shopify";

export const metadata = pageMetadata({
  title: "Shopify apps",
  description:
    "Shopify apps by Tribus Technologies, for stores that run serious promotions.",
  path: "/shopify",
});

export default function ShopifyAppsPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Shopify apps", path: "/shopify" },
        ])}
      />
      <header className="max-w-3xl">
        <p className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-teal-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-teal" />
          Shopify apps
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl text-balance">
          Shopify apps by Tribus.
        </h1>
        <p className="mt-5 text-lg text-ink-soft text-balance">
          We build Shopify apps for stores that run serious promotions. Built on
          Shopify’s own discount engine and checkout, by the team that builds
          e-commerce software for Romanian brands.
        </p>
      </header>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <Link
          href="/shopify/discounts"
          className="group rounded-[var(--radius-xl2)] bg-white p-8 shadow-card ring-1 ring-ink/5 transition-shadow hover:shadow-card-hover"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-coral text-2xl font-bold text-white">
            %
          </div>
          <h2 className="mt-6 font-display text-2xl font-bold text-ink">
            {discountsApp.name}
          </h2>
          <p className="mt-2 text-ink-soft">{discountsApp.summary}</p>
          <p className="mt-6 font-semibold text-teal-ink">
            Learn more <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </p>
        </Link>
      </div>

      <p className="mt-14 text-ink-soft">
        Questions about our Shopify apps? Write to{" "}
        <a href={`mailto:${shopifyContact.support}`} className="text-teal-ink underline">
          {shopifyContact.support}
        </a>
        .
      </p>
    </div>
  );
}

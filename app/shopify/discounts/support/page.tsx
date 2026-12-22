import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { discountsApp as app, shopifyContact } from "@/content/shopify";
import { DocPage } from "../../DocPage";

export const metadata = pageMetadata({
  title: "Tribus Discounts Support",
  description:
    "Set up Tribus Discounts on your Shopify store: campaigns, promo codes, sale prices, themes and plans.",
  path: "/shopify/discounts/support",
});

export default function DiscountsSupportPage() {
  return (
    <DocPage title="Support">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Shopify apps", path: "/shopify" },
          { name: app.name, path: "/shopify/discounts" },
          { name: "Support", path: "/shopify/discounts/support" },
        ])}
      />
      <p>
        Write to <a href={`mailto:${shopifyContact.support}`}>{shopifyContact.support}</a>{" "}
        or press <strong>Report an issue</strong> inside the app. We answer on
        working days, Romanian time.
      </p>

      <h2>Getting started</h2>
      <ol>
        {app.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>

      <h2>Campaigns</h2>
      <p>
        A campaign is one offer with its schedule: what it gives (percent or
        fixed amount off, spend-more tiers, a free gift or free shipping), who
        gets it (everyone, or shoppers with a promo code) and which products it
        reaches (products, collections or tags, with exclusions).
        <strong> Save</strong> keeps your changes as a draft;{" "}
        <strong>Publish</strong> sends the active campaigns to checkout.
      </p>

      <h2>Promo codes</h2>
      <p>
        Codes work in the cart, at checkout and in links. You can limit a code
        to once per customer or to a total number of uses. The promo-code field
        also accepts codes made in Shopify or by other apps, such as Klaviyo,
        and hands them to Shopify.
      </p>

      <h2>Sale prices</h2>
      <p>
        Simple sales can be shown as real sale prices: the app writes the sale
        price into the product’s price and the full price into its compare-at
        price, then puts the full price back when the campaign ends. The{" "}
        <strong>Sale prices</strong> page lists every product the app changed
        and has a <strong>Restore all prices</strong> button.
      </p>

      <h2>Themes</h2>
      <p>
        {app.themes} To check another theme, open your store with{" "}
        <code>?dapp-debug=1</code> at the end of the address and set the right
        elements in <strong>Settings, Theme selectors</strong>. Or write to us
        and we’ll help.
      </p>

      <h2>Plans and billing</h2>
      <p>
        Every plan has every feature and a {app.trialDays}-day free trial;
        plans differ by the number of discounted orders a month, across all
        your campaigns together. Billing is handled by Shopify. See{" "}
        <Link href="/shopify/discounts#pricing">pricing</Link>.
      </p>

      <h2>FAQ</h2>
      {app.faqs.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <p>
        <Link href="/shopify/discounts">{app.name}</Link> ·{" "}
        <Link href="/shopify/discounts/privacy">Privacy policy</Link>
      </p>
    </DocPage>
  );
}

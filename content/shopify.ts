/**
 * Content for the Shopify apps section (/shopify, /shopify/discounts, …).
 *
 * Everything that changes at launch lives here: once the app is approved,
 * set `appStoreUrl` and every "coming soon" call to action becomes an
 * "Install on Shopify" button.
 */

export const shopifyContact = {
  support: "shopify@wearetribus.com",
  sales: "shopify@wearetribus.com",
  privacy: "shopify@wearetribus.com",
};

export interface Feature {
  title: string;
  body: string;
  accent: "teal" | "indigo" | "coral" | "amber" | "blue" | "green";
}

export interface Plan {
  name: string;
  price: string;
  orders: string;
  /** One line on who the plan is for. */
  fit: string;
  /** Support level, shown as the plan's last line. */
  support: string;
  highlight?: boolean;
}

export interface ClientLogo {
  name: string;
  logo: string;
  width: number;
  height: number;
  scale?: number;
}

export interface Faq {
  q: string;
  a: string;
}

export const discountsApp = {
  slug: "discounts",
  name: "Tribus Discounts",
  listingName: "Tribus Discounts: Sale Prices",
  /** Shopify App Store link. null until the listing is approved. */
  appStoreUrl: null as string | null,
  tagline: "Every promotion in one place, shown as a real sale price.",
  summary:
    "Schedule discounts, tiers, free gifts, promo codes and free shipping, and show sales as real prices across your Shopify store.",
  trialDays: 14,
  themes: "Works with the Dawn and Horizon themes. Other themes can be connected from the app’s settings.",

  features: [
    {
      title: "Real sale prices",
      body: "Simple sales are written into each product’s price and compare-at price, so your theme, search and product feeds show them. The full price comes back when the campaign ends.",
      accent: "coral",
    },
    {
      title: "Every kind of offer",
      body: "Percent or fixed amount off products or the whole order, spend-more tiers, free gifts and free shipping.",
      accent: "teal",
    },
    {
      title: "Automatic or by code",
      body: "Run a campaign for everyone, or unlock it with a promo code that works in the cart, at checkout and in links.",
      accent: "indigo",
    },
    {
      title: "Precise targeting",
      body: "Pick products, collections or tags, and exclude what should never be discounted.",
      accent: "amber",
    },
    {
      title: "Usage limits",
      body: "Once per customer, or a total number of uses for the whole campaign.",
      accent: "blue",
    },
    {
      title: "Clear stacking",
      body: "You decide which campaigns combine and which one wins, so a cart never gets a discount you didn’t plan.",
      accent: "green",
    },
    {
      title: "On your storefront",
      body: "Discounted prices, badges and a progress bar that shows shoppers how close they are to the next tier.",
      accent: "teal",
    },
    {
      title: "Calendar and test cart",
      body: "See what runs when, and check which campaign applies to a cart before your shoppers do.",
      accent: "indigo",
    },
  ] satisfies Feature[],

  steps: [
    "Install Tribus Discounts from the Shopify App Store and choose a plan.",
    "In your theme editor, open App embeds and turn on Promotions.",
    "In the app, press Add demo campaigns to see examples, or create your first campaign.",
    "Open Test cart to check what a shopper will get, then publish.",
  ],

  plans: [
    { name: "Starter", price: "$19", orders: "100", fit: "For new stores running their first promotions.", support: "Email support on working days" },
    { name: "Growth", price: "$49", orders: "500", fit: "For stores with a promotion calendar every month.", support: "Email support, replies within one working day", highlight: true },
    { name: "Pro", price: "$99", orders: "2,000", fit: "For busy stores running several campaigns at once.", support: "Priority support" },
    { name: "Plus", price: "$249", orders: "10,000", fit: "For high-volume stores and big seasonal sales.", support: "24/7 priority support and an onboarding call" },
  ] satisfies Plan[],

  /** Included on every plan. */
  included: [
    "Unlimited campaigns",
    "Real sale prices, restored on time",
    "Tiers, free gifts and free shipping",
    "Promo codes with usage limits",
    "Storefront badges and progress bar",
    "Calendar, test cart and statistics",
  ],

  enterprise: {
    fit: "For brands above 10,000 orders a month, or with custom terms.",
    perks: [
      "Pricing agreed with you, invoiced by Shopify or by us",
      "24/7 support with a dedicated contact",
      "Onboarding and theme setup by our team",
      "Custom storefront work on request",
    ],
  },

  /** Brands Tribus builds e-commerce for (logos in /public/images/clients). */
  clients: [
    { name: "Secom", logo: "/images/clients/secom.png", width: 300, height: 96 },
    { name: "PescarMania", logo: "/images/clients/pescarmania.png", width: 152, height: 94, scale: 1.5 },
    { name: "Rundezvous", logo: "/images/clients/rundezvous.png", width: 248, height: 56 },
  ] satisfies ClientLogo[] as ClientLogo[],

  faqs: [
    {
      q: "Do discounts still work at checkout if the app is slow or down?",
      a: "Yes. Checkout discounts run inside Shopify, through a Shopify Function. They don’t call our servers.",
    },
    {
      q: "What happens to sale prices if I remove the app?",
      a: "Campaigns shown as a sale price change your products’ prices. Before you remove the app, press Restore all prices on the Sale prices page. If the app is removed during a sale, the products keep the sale price; the full price is in each product’s compare-at price, and reinstalling the app within 48 hours offers to put the prices back.",
    },
    {
      q: "Which products are left alone by sale prices?",
      a: "Products that already have a compare-at price above their price, and products sold by subscription. Those get the discount at checkout instead.",
    },
    {
      q: "My theme isn’t Dawn or Horizon. Will prices show correctly?",
      a: "Checkout always works. For prices on your pages, open your store with ?dapp-debug=1 at the end of the address to see what the app reads, and set the right elements in Settings, Theme selectors. Or write to us and we’ll help.",
    },
    {
      q: "Can I use codes from other apps, such as Klaviyo?",
      a: "Yes. The promo-code field also accepts codes made in Shopify or by other apps, and hands them to Shopify.",
    },
    {
      q: "What counts as an order on my plan?",
      a: "Every order where at least one of your campaigns applied, counted once, across all your campaigns together. Orders without a discount don’t count. If you go over, your discounts keep working; we ask you to move to the next plan.",
    },
  ] satisfies Faq[],
};

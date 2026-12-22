import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { discountsApp as app, shopifyContact } from "@/content/shopify";
import { DocPage } from "../../DocPage";

export const metadata = pageMetadata({
  title: "Tribus Discounts Privacy Policy",
  description:
    "What the Tribus Discounts Shopify app handles when a merchant installs it, why, and for how long.",
  path: "/shopify/discounts/privacy",
});

export default function DiscountsPrivacyPage() {
  return (
    <DocPage title="Privacy Policy" updated="21 December 2026">
      <p>
        <strong>{app.listingName}</strong> (“the app”) is provided by Tribus
        Technologies SRL, Bucharest, Romania (“we”). Contact for privacy
        questions:{" "}
        <a href={`mailto:${shopifyContact.privacy}`}>{shopifyContact.privacy}</a>.
      </p>
      <p>
        This policy says what data the app handles when a merchant installs it
        on a Shopify store, why, and for how long.
      </p>

      <h2>1. Roles</h2>
      <p>
        The merchant decides what the app is used for and is the controller of
        its customers’ data. We process that data for the merchant, on the
        merchant’s instructions, as a processor.
      </p>

      <h2>2. What the app handles</h2>
      <h3>About the store</h3>
      <table>
        <thead>
          <tr><th>Data</th><th>Why</th><th>Kept until</th></tr>
        </thead>
        <tbody>
          <tr><td>Store domain and Shopify access token</td><td>To call Shopify’s API for the store</td><td>Uninstall</td></tr>
          <tr><td>Campaigns, settings, sale-price records and price history</td><td>To run the merchant’s promotions and put prices back</td><td>Uninstall (campaigns, settings); Shopify’s shop deletion request (price records)</td></tr>
          <tr><td>Company details the merchant enters (name, address, email, phone, registration number)</td><td>To print them in a campaign’s rules</td><td>Uninstall</td></tr>
        </tbody>
      </table>

      <h3>About the merchant’s staff</h3>
      <table>
        <thead>
          <tr><th>Data</th><th>Why</th><th>Kept until</th></tr>
        </thead>
        <tbody>
          <tr><td>Shopify staff account id</td><td>The history log shows who changed what</td><td>Shopify’s shop deletion request</td></tr>
          <tr><td>Messages sent with “Report an issue”, and the reply address the sender gives</td><td>To answer the report</td><td>Shopify’s shop deletion request</td></tr>
        </tbody>
      </table>
      <p>The app does not read staff names or email addresses.</p>

      <h3>About the store’s customers</h3>
      <table>
        <thead>
          <tr><th>Data</th><th>Why</th><th>Kept until</th></tr>
        </thead>
        <tbody>
          <tr><td>Shopify customer id and order id, for orders that used a campaign with a usage limit</td><td>To enforce “once per customer” and a campaign’s total limit</td><td>The customer id is cleared 90 days after the campaign ended or was deleted. The order count stays, without the customer id. Everything is deleted at uninstall.</td></tr>
          <tr><td>A customer tag in Shopify, for “once per customer” campaigns</td><td>Checkout uses the tag to stop a second use</td><td>It is the merchant’s data in Shopify; the merchant can remove it</td></tr>
          <tr><td>Order id and amounts for orders bought at a sale price the app set</td><td>The merchant’s statistics</td><td>Shopify’s shop deletion request</td></tr>
          <tr><td>A one-way hash of the shopper’s IP address or customer id, when a promo code is typed</td><td>To limit how often codes can be tried</td><td>24 hours</td></tr>
        </tbody>
      </table>
      <p>
        The app does not read or store customers’ names, email addresses, phone
        numbers, postal addresses or payment details.
      </p>
      <p>
        <strong>In the shopper’s browser.</strong> The storefront script keeps
        the promo codes a shopper applied in the browser’s local storage and
        session storage, so they stay applied from page to page. This is needed
        for the function the shopper asked for. It is not used for tracking or
        advertising, and the app sets no cookies.
      </p>

      <h2>3. What we do not do</h2>
      <ul>
        <li>We do not sell personal data or share it for advertising.</li>
        <li>We do not use the data for anything other than providing the app to the merchant.</li>
        <li>We do not make automated decisions with legal or similarly significant effects. A usage limit only decides whether a discount applies to an order.</li>
      </ul>

      <h2>4. Who else processes the data</h2>
      <table>
        <thead>
          <tr><th>Provider</th><th>Role</th><th>Where</th></tr>
        </thead>
        <tbody>
          <tr><td>Shopify</td><td>The platform the app runs on</td><td>See Shopify’s privacy policy</td></tr>
          <tr><td>DigitalOcean</td><td>Hosts the app’s server and database</td><td>Frankfurt, Germany</td></tr>
          <tr><td>Sentry (Functional Software, Inc.)</td><td>Error reports and app logs, without customer data or access tokens</td><td>United States</td></tr>
          <tr><td>PostHog</td><td>Usage analytics of the app’s admin, per store (pages viewed, actions taken), without customer data</td><td>European Union</td></tr>
        </tbody>
      </table>

      <h2>5. Security</h2>
      <ul>
        <li>All connections to the app and to its database use TLS.</li>
        <li>The database is encrypted at rest by the hosting provider.</li>
        <li>Access to the production server and database is limited to the Tribus engineers who build and run the app.</li>
      </ul>

      <h2>6. Requests from customers</h2>
      <p>
        A customer who wants to see or delete their data asks the merchant.
        Shopify passes the request to the app:
      </p>
      <ul>
        <li>Data request: we give the merchant the list of campaigns the customer’s orders used.</li>
        <li>Deletion request: the customer id is removed from our records.</li>
        <li>Shop deletion, 48 hours after uninstall: everything we hold for the store is deleted.</li>
      </ul>
      <p>
        Under the GDPR you can also complain to the Romanian data protection
        authority (ANSPDCP).
      </p>

      <h2>7. Changes</h2>
      <p>We publish changes to this policy at this address and change the date above.</p>

      <p>
        <Link href="/shopify/discounts">{app.name}</Link> ·{" "}
        <Link href="/shopify/discounts/support">Support</Link>
      </p>
    </DocPage>
  );
}

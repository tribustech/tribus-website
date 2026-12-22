"use client";

import { track } from "@/lib/analytics";
import { trackConversion } from "@/lib/adTags";
import { cn } from "@/lib/utils";
import { discountsApp } from "@/content/shopify";

/**
 * Primary call to action for the Tribus Discounts app. Before the App Store
 * listing is live it scrolls to the early-access form; afterwards it links to
 * the listing. Both clicks are tracked so ad campaigns can be measured.
 */
export function AppCta({
  placement,
  tone = "dark",
  className,
}: {
  /** Where on the page the button sits, sent with the analytics event. */
  placement: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const url = discountsApp.appStoreUrl;
  const base = cn(
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-base font-semibold transition-transform hover:-translate-y-0.5",
    tone === "dark"
      ? "bg-ink text-paper hover:bg-teal-ink"
      : "bg-teal text-ink",
    className,
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener"
        className={base}
        onClick={() => {
          track("shopify_install_click", { app: discountsApp.slug, placement });
          trackConversion("install_click");
        }}
      >
        Install on Shopify
      </a>
    );
  }

  return (
    <a
      href="#early-access"
      className={base}
      onClick={() => track("shopify_early_access_click", { app: discountsApp.slug, placement })}
    >
      Get early access
    </a>
  );
}

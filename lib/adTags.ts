/**
 * Advertising tags (Google tag for Google Ads, Meta Pixel), loaded only after
 * the visitor accepts cookies in the banner. Each tag stays off until its id
 * is set in the environment:
 *
 *   NEXT_PUBLIC_GOOGLE_TAG_ID          Google Ads tag, e.g. AW-123456789
 *   NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL  conversion label for a submitted form
 *   NEXT_PUBLIC_GOOGLE_ADS_INSTALL_LABEL conversion label for "Install on Shopify"
 *   NEXT_PUBLIC_META_PIXEL_ID          Meta Pixel id
 *
 * Consent is kept in our own storage key, so the tags never load for a
 * visitor who has not pressed Accept, whatever PostHog's state is.
 */

const CONSENT_KEY = "tribus:ad-consent";

const GOOGLE_TAG_ID = process.env.NEXT_PUBLIC_GOOGLE_TAG_ID;
const GOOGLE_LABELS: Record<Conversion, string | undefined> = {
  lead: process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL,
  install_click: process.env.NEXT_PUBLIC_GOOGLE_ADS_INSTALL_LABEL,
};
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

export type Conversion = "lead" | "install_click";

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[]; callMethod?: unknown };
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

let loaded = false;

export function hasAdConsent(): boolean {
  try {
    return window.localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

export function setAdConsent(granted: boolean) {
  try {
    window.localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
  } catch {
    // Private mode: no storage, no tags.
  }
  if (granted) loadAdTags();
}

function addScript(src: string) {
  const s = document.createElement("script");
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Loads the configured tags once, and only with consent. */
export function loadAdTags() {
  if (loaded || typeof window === "undefined" || !hasAdConsent()) return;
  loaded = true;

  if (GOOGLE_TAG_ID) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", GOOGLE_TAG_ID);
    addScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GOOGLE_TAG_ID)}`);
  }

  if (META_PIXEL_ID && !window.fbq) {
    const fbq = ((...args: unknown[]) => {
      if (typeof fbq.callMethod === "function") (fbq.callMethod as Gtag)(...args);
      else fbq.queue!.push(args);
    }) as Fbq;
    fbq.queue = [];
    window.fbq = fbq;
    window._fbq = fbq;
    (fbq as unknown as { loaded: boolean; version: string }).loaded = true;
    (fbq as unknown as { version: string }).version = "2.0";
    addScript("https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }
}

/** Reports a conversion to the ad platforms that are loaded. */
export function trackConversion(kind: Conversion) {
  if (!loaded) return;
  const label = GOOGLE_LABELS[kind];
  if (GOOGLE_TAG_ID && label && window.gtag) {
    window.gtag("event", "conversion", { send_to: `${GOOGLE_TAG_ID}/${label}` });
  }
  if (META_PIXEL_ID && window.fbq) {
    window.fbq("track", kind === "lead" ? "Lead" : "InitiateCheckout");
  }
}

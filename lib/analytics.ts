import posthog from "posthog-js";
import { setAdConsent } from "@/lib/adTags";

export type ConsentStatus = "granted" | "denied" | "pending";

const enabled = () => Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY);

export function getConsent(): ConsentStatus {
  if (!enabled()) return "granted"; // no analytics, nothing to ask
  return posthog.get_explicit_consent_status();
}

export function setConsent(granted: boolean) {
  setAdConsent(granted);
  if (!enabled()) return;
  if (granted) posthog.opt_in_capturing();
  else posthog.opt_out_capturing();
}

export function track(event: string, properties?: Record<string, unknown>) {
  if (!enabled()) return;
  posthog.capture(event, properties);
}

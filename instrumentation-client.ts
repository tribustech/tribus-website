import posthog from "posthog-js";

// Analytics (PostHog, EU cloud). Events go through our own domain
// (/ingest, see next.config.ts) so ad blockers don't drop them.
//
// Consent model (GDPR / ePrivacy):
// - Until the visitor accepts cookies, PostHog runs in cookieless mode:
//   anonymous pageviews and clicks, no cookies or local storage, no replay.
// - After "Accept", PostHog stores its cookie and records the session
//   (session replay), so we can see exactly how people use the site.
// - "Decline" keeps the cookieless mode.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  try {
    posthog.init(key, {
      api_host: "/ingest",
      ui_host: "https://eu.posthog.com",
      defaults: "2026-08-30",
      person_profiles: "identified_only",
      cookieless_mode: "on_reject",
      opt_out_capturing_by_default: true,
      session_recording: {
        maskAllInputs: true,
      },
    });
  } catch {
    // Analytics must never break the site.
  }
}

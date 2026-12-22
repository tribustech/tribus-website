"use client";

import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/analytics";
import { hasAdConsent, loadAdTags } from "@/lib/adTags";

export const OPEN_COOKIE_SETTINGS = "tribus:open-cookie-settings";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Decide on the client only: consent lives in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(getConsent() === "pending");
    if (hasAdConsent()) loadAdTags();
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS, reopen);
  }, []);

  if (!open) return null;

  const choose = (granted: boolean) => {
    setConsent(granted);
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl overflow-hidden rounded-2xl bg-white text-ink shadow-2xl ring-1 ring-ink/10 sm:inset-x-6 sm:bottom-6"
    >
      <div className="flex h-1 w-full">
        <span className="flex-1 bg-teal" />
        <span className="flex-1 bg-indigo" />
        <span className="flex-1 bg-coral" />
        <span className="flex-1 bg-amber" />
      </div>
      <div className="p-5 sm:p-6">
        <p className="font-display text-lg font-semibold">
          Help us build a better site 🍪
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          We&apos;d love to see which pages are actually useful to you. With
          your OK we use analytics cookies, anonymous session recordings, and
          Google and Meta cookies that tell us which of our ads brought you
          here. We never see what you type, and we never sell data.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => choose(true)}
            className="rounded-full bg-teal px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-ink"
          >
            Sure, accept
          </button>
          <button
            type="button"
            onClick={() => choose(false)}
            className="rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
          >
            No thanks
          </button>
        </div>
      </div>
    </div>
  );
}

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}
    >
      Cookie settings
    </button>
  );
}

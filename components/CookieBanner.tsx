"use client";

import { useEffect, useState } from "react";
import { getConsent, setConsent } from "@/lib/analytics";

export const OPEN_COOKIE_SETTINGS = "tribus:open-cookie-settings";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Decide on the client only: consent lives in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(getConsent() === "pending");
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
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-2xl rounded-2xl border border-ink/10 bg-white p-5 text-ink shadow-xl sm:inset-x-6 sm:bottom-6"
    >
      <p className="text-sm leading-relaxed text-ink-soft">
        We use cookies to understand how visitors use our site, including
        anonymised session recordings (form fields are always masked). Without
        your consent we only count anonymous visits, with no cookies.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => choose(true)}
          className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-paper transition-colors hover:bg-teal-ink"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="rounded-full border border-ink/20 px-5 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
        >
          Decline
        </button>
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

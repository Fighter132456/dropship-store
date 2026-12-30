"use client";

import { resetConsent } from "@/components/CookieConsent";

/** The visible way to withdraw or change the cookie choice (on the cookie policy, linked from every footer). */
export function CookieSettingsButton({ polish }: { polish: boolean }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-10">
      <button
        type="button"
        onClick={resetConsent}
        className="min-h-11 rounded-lg border border-slate-400 px-4 py-2 text-sm font-medium hover:underline"
      >
        {polish ? "Zmień wybór cookies" : "Change cookie choice"}
      </button>
    </div>
  );
}

"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const CONSENT_COOKIE = "cookie-consent";

type CookieConsentProps = {
  primaryColor?: string;
  polish?: boolean;
};

function readConsent(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]!) : null;
}

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener("cookie-consent-update", callback);
  return () => window.removeEventListener("cookie-consent-update", callback);
}

function setConsent(value: "essential" | "analytics") {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  window.dispatchEvent(new Event("cookie-consent-update"));
}

export function CookieConsent({ primaryColor = "#2563eb", polish = false }: CookieConsentProps) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    () => readConsent(),
    () => null,
  );

  const barRef = useRef<HTMLDivElement>(null);
  const visible = consent === null;

  // Reserve the bar's height at the bottom of the page while it is shown.
  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;
    const body = document.body;
    const previous = body.style.paddingBottom;
    const apply = () => {
      // On a phone the bar sits in the page flow (pushes content down), so no padding is needed.
      const fixed = getComputedStyle(bar).position === "fixed";
      body.style.paddingBottom = fixed ? `${bar.getBoundingClientRect().height}px` : previous;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      body.style.paddingBottom = previous;
    };
  }, [visible]);

  if (!visible) {
    return null;
  }

  return (
    <div
      ref={barRef}
      role="dialog"
      aria-label={polish ? "Zgoda na pliki cookies" : "Cookie consent"}
      className="relative z-50 border-b border-slate-200 bg-white px-3 py-2 sm:fixed sm:inset-x-0 sm:bottom-0 sm:border-b-0 sm:border-t sm:px-6 sm:py-3 sm:shadow-lg"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p className="max-h-16 overflow-y-auto text-xs leading-snug text-slate-700 sm:max-h-none sm:text-sm">
          {polish ? (
            <>
              Używamy niezbędnych plików cookie (koszyk, rozpoznanie sklepu). Anonimowa analityka
              stron (Umami, bez cookies reklamowych) może działać przy każdej wizycie. Szczegóły:{" "}
              <a href="/cookie-policy" className="-my-3 inline-block py-3 underline" style={{ color: primaryColor }}>
                polityka cookies
              </a>{" "}
              i{" "}
              <a href="/privacy-policy" className="-my-3 inline-block py-3 underline" style={{ color: primaryColor }}>
                polityka prywatności
              </a>
              .
            </>
          ) : (
            <>
              We use essential cookies for the cart and checkout. Anonymous page analytics
              (Umami, cookieless, no personal data sold) runs on every visit. See our{" "}
              <a href="/cookie-policy" className="-my-3 inline-block py-3 underline" style={{ color: primaryColor }}>
                Cookie Policy
              </a>{" "}
              and{" "}
              <a href="/privacy-policy" className="-my-3 inline-block py-3 underline" style={{ color: primaryColor }}>
                Privacy Policy
              </a>
              .
            </>
          )}
        </p>
        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => setConsent("essential")}
            className="min-h-11 rounded-lg border border-slate-300 px-3 py-2 text-sm sm:px-4 font-medium text-slate-700 hover:bg-slate-50"
          >
            {polish ? "Tylko niezbędne" : "Essential only"}
          </button>
          <button
            type="button"
            onClick={() => setConsent("analytics")}
            className="min-h-11 rounded-lg px-3 py-2 text-sm font-medium text-white sm:px-4"
            style={{ backgroundColor: primaryColor }}
          >
            {polish ? "Akceptuj analitykę" : "Accept analytics"}
          </button>
        </div>
      </div>
    </div>
  );
}

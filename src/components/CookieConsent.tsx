"use client";

import { useEffect, useRef, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

const CONSENT_COOKIE = "cookie-consent";

export type ConsentProps = {
  primaryColor?: string;
  polish?: boolean;
};

type ConsentValue = "essential" | "analytics";

function readConsent(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=([^;]*)`));
  return match ? decodeURIComponent(match[1]!) : null;
}

function subscribeConsent(callback: () => void): () => void {
  window.addEventListener("cookie-consent-update", callback);
  return () => window.removeEventListener("cookie-consent-update", callback);
}

function setConsent(value: ConsentValue) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `${CONSENT_COOKIE}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;
  window.dispatchEvent(new Event("cookie-consent-update"));
}

/** State and action of the consent choice, for a store that draws its own banner (src/stores/<slug>/Consent.tsx, registered in chrome.ts). */
export function useCookieConsent(): { visible: boolean; choose: (value: ConsentValue) => void } {
  const consent = useSyncExternalStore(subscribeConsent, readConsent, () => null);
  return { visible: consent === null, choose: setConsent };
}

/** True only after the visitor accepted analytics; false on the server and before the choice. */
export function useAnalyticsConsent(): boolean {
  return useSyncExternalStore(subscribeConsent, readConsent, () => null) === "analytics";
}

/** Footer control that takes the choice back and shows the banner again. */
export function ConsentReset({ polish, className, style }: { polish: boolean; className?: string; style?: CSSProperties }) {
  const reset = () => {
    const tracking = readConsent() === "analytics";
    document.cookie = `${CONSENT_COOKIE}=; path=/; max-age=0; SameSite=Lax`;
    if (tracking) {
      // a script already on the page cannot be unloaded: start the page again without it, at the top where some stores have the banner
      window.history.scrollRestoration = "manual";
      window.location.reload();
      return;
    }
    window.dispatchEvent(new Event("cookie-consent-update"));
    requestAnimationFrame(() => document.querySelector('[role="dialog"]')?.scrollIntoView({ block: "nearest" }));
  };
  // a link, so that every store's footer styles it like its neighbours
  return (
    <a
      href="/cookie-policy"
      role="button"
      className={className}
      style={style}
      onClick={(event) => {
        event.preventDefault();
        reset();
      }}
      onKeyDown={(event) => {
        if (event.key !== " ") return;
        event.preventDefault();
        reset();
      }}
    >
      {polish ? "Zmień zgodę" : "Change consent"}
    </a>
  );
}

/** The legal text and the labels of the banner: shared, so a store's own banner cannot drift from what the cookie policy says. */
export function consentCopy(polish: boolean, linkClass: string, linkStyle?: CSSProperties) {
  const link = (href: string, label: string): ReactNode => (
    <a href={href} className={linkClass} style={linkStyle}>
      {label}
    </a>
  );
  return polish
    ? {
        label: "Zgoda na pliki cookies",
        text: (
          <>
            Niezbędne cookies: koszyk i rozpoznanie sklepu. Anonimowa analityka Umami (bez cookies reklamowych) działa
            tylko po Twojej akceptacji. {link("/cookie-policy", "Polityka cookies")}
            {" · "}
            {link("/privacy-policy", "prywatność")}
          </>
        ),
        essential: "Tylko niezbędne",
        analytics: "Akceptuj analitykę",
      }
    : {
        label: "Cookie consent",
        text: (
          <>
            Essential cookies: cart and checkout. Anonymous Umami analytics (cookieless, no data sold) runs only if
            you accept it. {link("/cookie-policy", "Cookie Policy")}
            {" · "}
            {link("/privacy-policy", "Privacy")}
          </>
        ),
        essential: "Essential only",
        analytics: "Accept analytics",
      };
}

/** The default banner: a full-width bar on a phone, a small card in the corner from sm up (it no longer covers the bottom of the first screen). */
export function CookieConsent({ primaryColor = "#2563eb", polish = false }: ConsentProps) {
  const { visible, choose } = useCookieConsent();
  const barRef = useRef<HTMLDivElement>(null);

  // On a phone, reserve the bar's height at the bottom of the page while it is shown; the corner card needs no room.
  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;
    const body = document.body;
    const previous = body.style.paddingBottom;
    const query = window.matchMedia("(min-width: 640px)");
    const apply = () => {
      body.style.paddingBottom = query.matches ? previous : `${bar.getBoundingClientRect().height}px`;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    query.addEventListener("change", apply);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", apply);
      body.style.paddingBottom = previous;
    };
  }, [visible]);

  if (!visible) return null;

  const copy = consentCopy(polish, "-my-3 inline-block py-3 underline", { color: primaryColor });
  return (
    <div
      ref={barRef}
      role="dialog"
      aria-label={copy.label}
      className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white px-3 py-1.5 shadow-lg sm:inset-x-auto sm:bottom-4 sm:right-4 sm:w-80 sm:rounded-xl sm:border sm:p-4"
    >
      <div className="flex flex-col gap-1.5 sm:gap-3">
        <p className="text-xs leading-snug text-slate-700 sm:text-sm">{copy.text}</p>
        <div className="grid shrink-0 grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="min-h-11 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            {copy.essential}
          </button>
          <button
            type="button"
            onClick={() => choose("analytics")}
            className="min-h-11 rounded-lg px-3 py-2 text-sm font-medium text-white"
            style={{ backgroundColor: primaryColor }}
          >
            {copy.analytics}
          </button>
        </div>
      </div>
    </div>
  );
}

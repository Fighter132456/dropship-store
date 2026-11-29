"use client";

import Script from "next/script";

type SentryLoaderProps = {
  dsn?: string;
  environment?: string;
};

type SentryGlobal = { init?: (options: Record<string, unknown>) => void };

/**
 * Optional Sentry browser SDK (CDN) — no npm dependency.
 * Set NEXT_PUBLIC_SENTRY_DSN in Vercel; free tier only.
 * Init runs only in the CDN script's onLoad, so `Sentry` exists by then.
 */
export function SentryLoader({ dsn, environment = "production" }: SentryLoaderProps) {
  if (!dsn) {
    return null;
  }

  return (
    <Script
      src="https://browser.sentry-cdn.com/8.55.0/bundle.min.js"
      crossOrigin="anonymous"
      strategy="afterInteractive"
      onLoad={() => {
        const sentry = (window as unknown as { Sentry?: SentryGlobal }).Sentry;
        if (!sentry || typeof sentry.init !== "function") return;
        sentry.init({
          dsn,
          environment,
          tracesSampleRate: 0.1,
          replaysSessionSampleRate: 0,
          replaysOnErrorSampleRate: 0,
        });
      }}
    />
  );
}

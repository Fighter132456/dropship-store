"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useAnalyticsConsent } from "@/components/CookieConsent";

type AnalyticsLoaderProps = {
  websiteId?: string;
  baseUrl?: string;
};

/** Umami (cookieless) loads only after the visitor accepts analytics. */
export function AnalyticsLoader({
  websiteId,
  baseUrl = "https://analytics.fighter132456.pl",
}: AnalyticsLoaderProps) {
  // only the page whose address carries the buyer's key; campaign tags elsewhere stay
  const path = usePathname();
  const secretInAddress = path?.startsWith("/checkout/success") || path?.startsWith("/newsletter"); // the newsletter link carries the subscriber's token
  const accepted = useAnalyticsConsent();
  if (!websiteId || !accepted) {
    return null;
  }

  return (
    <Script
      defer
      src={`${baseUrl}/script.js`}
      data-website-id={websiteId}
      data-exclude-search={secretInAddress ? "true" : undefined}
      strategy="afterInteractive"
    />
  );
}

import type { TenantTheme } from "@/types/store";
import { deliveryRange, returnDays } from "@/themes/facts";

/**
 * Tala (store4) look: "Dzień na biurku" (owner-approved): a calm, light Scandinavian home office.
 * Contrast: text/background 12.6:1, white on primary 6.9:1, muted (= primary) on background 5.6:1. Accent (sand) is a fill, never text.
 * Delivery time and return window come from the tenant's data; no prices or counts typed here.
 */
export function store4Theme(base: TenantTheme): Partial<TenantTheme> {
  const display: unknown = base.shipping?.display_pl;
  const range = deliveryRange(base.shipping);
  const delivery = range ?? (typeof display === "string" ? display.replace(/\.$/, "") : null);
  return {
    logo: "/stores/store4/logo.svg",
    favicon: "/stores/store4/favicon.svg",
    colors: {
      background: "#F5F2EC",
      surface: "#ffffff",
      text: "#2B2B2B",
      muted: "#4F6350",
      primary: "#4F6350",
      secondary: "#6B7F6A",
      accent: "#C9A27E",
    },
    typography: { heading: "Fraunces", body: "Manrope" },
    radius: 14,
    layout: { hero: "split", cards: "framed" },
    copy: {
      // home <title> and meta description (SEO); the product pages take their own from product data
      meta_home_title: "Klipsy i podstawki na biurko",
      meta_home_description:
        "Klipsy na kable, składana podstawka pod laptop i tablet oraz pierścień-podstawka na telefon. Porządek na biurku w domu.",
      hero: {
        eyebrow: "",
        headline: "Klipsy, podstawki i uchwyty na biurko",
        subheadline: "Drobiazgi, które porządkują stanowisko pracy w domu, w spokojnych kolorach.",
        cta_primary: "Zobacz produkty",
      },
    },
    trust_strip: [
      ...(delivery ? [{ id: "delivery", label: "Dostawa", detail: delivery }] : []),
      { id: "returns", label: "Zwroty", detail: `${returnDays(base.returns_days)} dni na zwrot` },
      { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
      { id: "contact", label: "Kontakt", detail: "Dane kontaktowe w stopce strony" },
    ],
  };
}

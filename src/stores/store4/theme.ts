import type { TenantTheme } from "@/types/store";
import { deliveryRange, returnDays } from "@/themes/facts";

/**
 * Tala (store4) look: "Plan biurka" (owner-approved): the shop is a drawing sheet of a desk seen from above; products are points on the plan.
 * Shared pages (cart, legal, FAQ, cookies) stay light: dark text on the linen background, white on primary.
 * Contrast: text/background ~12:1, muted/background ~5.6:1, white on primary ~8.9:1. Accent (#B07F55) only draws lines, never text.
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
      background: "#F3EFE6",
      surface: "#ffffff",
      text: "#24302A",
      muted: "#5C665F",
      primary: "#3F5443",
      secondary: "#5C665F",
      accent: "#B07F55",
    },
    typography: { heading: "Bricolage Grotesque", body: "IBM Plex Sans" },
    radius: 6,
    layout: { hero: "center", cards: "framed" },
    copy: {
      // home <title> and meta description (SEO); the product pages take their own from product data
      meta_home_title: "Spokojne akcesoria na domowe biurko",
      meta_home_description:
        "Klipsy na kable, składana podstawka pod laptop i tablet oraz pierścień-podstawka na telefon. Każda rzecz ma swoje miejsce na planie biurka.",
      hero: {
        eyebrow: "Arkusz 01 · plan biurka · widok z góry",
        headline: "Spokojne akcesoria na domowe biurko",
        subheadline: "Każda rzecz ma swoje miejsce na planie. Wybierz punkt i zobacz ją z bliska.",
        cta_primary: "Zobacz rzecz",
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

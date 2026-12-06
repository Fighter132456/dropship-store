import type { TenantTheme } from "@/types/store";
import { deliveryRange, returnDays } from "@/themes/facts";

/**
 * Glina (store5): the photographs are the shop. Each product keeps the colour of its own picture (night blue, bottle green, stone grey);
 * ink frames them. Shared pages (cart, legal, FAQ, cookies) stay light: ink text on a cool pale ground, white on the deep clay primary.
 * Contrast: text/background ~15:1, muted/background ~6:1, white on primary ~7:1. Delivery time and return window come from the tenant's data.
 */
export function store5Theme(base: TenantTheme): Partial<TenantTheme> {
  const display: unknown = base.shipping?.display_pl;
  const range = deliveryRange(base.shipping);
  const delivery = range ?? (typeof display === "string" ? display.replace(/\.$/, "") : null);
  return {
    logo: "/stores/store5/logo.svg",
    favicon: "/stores/store5/favicon.svg",
    colors: {
      background: "#EEEDEB",
      surface: "#ffffff",
      text: "#16191F",
      muted: "#555A63",
      primary: "#8A4A28",
      secondary: "#555A63",
      accent: "#D98B5F",
    },
    typography: { heading: "Familjen Grotesk", body: "Figtree" },
    radius: 2,
    layout: { hero: "photo", cards: "plain" },
    copy: {
      meta_home_title: "Glina: ceramika do porannej kawy",
      meta_home_description: "Ceramiczne kubki i filiżanki do kawy. Cena i czas dostawy przy każdym produkcie.",
      hero: {
        headline: "Ceramika do porannej kawy",
        subheadline: "Kubki i filiżanki do kawy. Cena i czas dostawy przy każdym.",
        cta_primary: "Zobacz kubki",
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

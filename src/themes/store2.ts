import type { TenantTheme } from "@/types/store";
import { deliveryRange, returnDays } from "@/themes/facts";

/**
 * Store 2 (PawNest) look: "Spokojna lawenda", after the first-screen / grid / trust-strip layout of Wild One
 * (idea only, no brand, text or photo). Merged over theme_json by getTenant(); shared components only read tokens.
 * Contrast: text/background 14.0:1, muted/background 5.7:1, white on primary 9.3:1. Accent is for badges, never text.
 * Delivery time and return window come from the tenant's data; no prices or counts typed here.
 */
export function store2Theme(base: TenantTheme): Partial<TenantTheme> {
  const delivery = deliveryRange(base.shipping);
  const returns = `${returnDays(base.returns_days)} dni na zwrot`;
  return {
    // Text name in the heading font: the old logo file is forest green and would clash with the palette.
    logo: undefined,
    colors: {
      background: "#f4f1fa",
      surface: "#ffffff",
      text: "#241f33",
      muted: "#5f5873",
      primary: "#5b3a8c",
      secondary: "#472b70",
      accent: "#f2b441",
    },
    typography: { heading: "Sora", body: "Nunito Sans" },
    radius: 16,
    layout: { hero: "photo", cards: "plain" },
    copy: {
      hero: {
        eyebrow: "",
        headline: "Akcesoria dla psów i kotów, które wyglądają tak dobrze, jak się sprawdzają",
        subheadline: "Obroże, legowiska, miski i szelki wybrane na spokojne spacery i wygodne drzemki.",
        cta_primary: "Zobacz produkty",
      },
    },
    trust_strip: [
      ...(delivery ? [{ id: "delivery", label: "Dostawa", detail: delivery }] : []),
      { id: "returns", label: "Zwroty", detail: returns },
      { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
      { id: "contact", label: "Kontakt", detail: "Pomoc po polsku w dni robocze" },
    ],
  };
}

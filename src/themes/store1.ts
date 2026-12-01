import type { TenantTheme } from "@/types/store";

/**
 * Store 1 look: "Ciepły dom" (owner-approved direction).
 * Merged over theme_json from the database by getTenant(); shared components only read tokens.
 * Contrast: text/background 13.2:1, muted/background 5.4:1, white on primary 7.5:1, accent on white 5.7:1.
 * Hero subline states only facts that do not change (delivery time, return window): no prices or counts.
 */
export const store1Theme: Partial<TenantTheme> = {
  colors: {
    background: "#f7f1e8",
    surface: "#ffffff",
    text: "#1f2a26",
    muted: "#5d655f",
    primary: "#2f5d50",
    secondary: "#244a40",
    accent: "#a84a25",
  },
  typography: { heading: "Fraunces", body: "Nunito Sans" },
  radius: 16,
  copy: {
    hero: {
      headline: "Akcesoria dla psów i kotów: zabawa, pielęgnacja, karmienie",
      subheadline: "Dostawa w 4–15 dni roboczych i 14 dni na zwrot.",
      cta_primary: "Zobacz produkty",
    },
  },
  trust_strip: [
    { id: "delivery", label: "Dostawa", detail: "4–15 dni roboczych" },
    { id: "returns", label: "Zwroty", detail: "14 dni na zwrot" },
    { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
    { id: "contact", label: "Kontakt", detail: "Odpowiadamy w dni robocze" },
  ],
};

import type { TenantTheme } from "@/types/store";
import { deliveryRange, returnDays } from "@/themes/facts";

/**
 * Store 1 look: "Ciepły dom" (owner-approved direction).
 * Merged over theme_json from the database by getTenant(); shared components only read tokens.
 * Contrast: text/background 13.2:1, muted/background 5.4:1, white on primary 7.5:1, accent on white 5.7:1.
 * Delivery time and return window come from the tenant's data, never typed here: no prices or counts either.
 */
export function store1Theme(base: TenantTheme): Partial<TenantTheme> {
  const delivery = deliveryRange(base.shipping);
  const returns = `${returnDays(base.returns_days)} dni na zwrot`;
  return {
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
        subheadline: delivery ? `Dostawa w ${delivery} i ${returns}.` : `Masz ${returns}.`,
        cta_primary: "Zobacz produkty",
      },
    },
    trust_strip: [
      ...(delivery ? [{ id: "delivery", label: "Dostawa", detail: delivery }] : []),
      { id: "returns", label: "Zwroty", detail: returns },
      { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
      { id: "contact", label: "Kontakt", detail: "Odpowiadamy w dni robocze" },
    ],
  };
}

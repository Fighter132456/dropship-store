import type { TenantTheme } from "@/types/store";
import { deliveryRange, statedReturnDays } from "@/themes/facts";

/**
 * Store 1 (Kudlo) look: "Makatka" (owner-approved direction D): a cross-stitched kitchen hanging, white linen, red and cobalt thread.
 * Merged over theme_json by getTenant(); the store's own views are in this folder, cart and legal pages take these tokens.
 * Contrast: text/background 15.7:1, muted/background 8.2:1, white on primary 10.6:1, accent on white 6.3:1.
 * Delivery time and return window come from the tenant's data, never typed here: no prices or counts either.
 */
export function store1Theme(base: TenantTheme): Partial<TenantTheme> {
  const delivery = deliveryRange(base.shipping);
  const days = statedReturnDays(base.returns_days);
  const returns = days ? `${days} dni na zwrot` : "zasady w polityce zwrotów";
  return {
    logo: "/stores/store1/logo.svg",
    favicon: "/stores/store1/favicon.svg",
    colors: {
      background: "#ffffff",
      surface: "#ffffff",
      text: "#13204a",
      muted: "#47517a",
      primary: "#163a8a",
      secondary: "#102b68",
      accent: "#c1121f",
    },
    typography: { heading: "Alegreya Sans", body: "Alegreya Sans" },
    radius: 6,
    copy: {
      hero: {
        headline: "Dom pełen łap.",
        subheadline: `Akcesoria dla psów i kotów: zabawa, pielęgnacja, karmienie. ${delivery ? `Dostawa w ${delivery}.` : days ? `Masz ${returns}.` : ""}`,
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

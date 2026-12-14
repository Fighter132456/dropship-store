import type { TenantTheme } from "@/types/store";
import { deliveryRange, statedReturnDays } from "@/themes/facts";

/**
 * Store 2 (PawNest) look: "Mapa wybiegu" (owner-approved direction C): flat colour lobes like a park map, products as places.
 * Merged over theme_json by getTenant(); the store's own views are in this folder, cart and legal pages take these tokens.
 * Contrast: text/background 14.7:1, muted/background 7.2:1, white on primary 15.8:1. Accent (yellow) is a fill under ink, never text.
 * Delivery time and return window come from the tenant's data; no prices or counts typed here.
 */
export function store2Theme(base: TenantTheme): Partial<TenantTheme> {
  // no single "dni roboczych" range to extract: show the tenant's own sentence as written
  const display: unknown = base.shipping?.display_pl;
  const range = deliveryRange(base.shipping);
  const delivery = range ?? (typeof display === "string" ? display : null);
  // the hero says only what the tenant data says
  const shipped = range ? ` Wysyłka z Chin w ${range}.` : delivery ? ` Dostawa: ${delivery.replace(/\.$/, "")}.` : "";
  const days = statedReturnDays(base.returns_days);
  const returns = days ? `${days} dni na zwrot` : "zasady w polityce zwrotów";
  return {
    logo: "/stores/store2/logo.svg",
    favicon: "/stores/store2/favicon.svg",
    colors: {
      background: "#eef9ff",
      surface: "#ffffff",
      text: "#15271a",
      muted: "#41584a",
      primary: "#15271a",
      secondary: "#1f3a27",
      accent: "#f9df2c",
    },
    typography: { heading: "Bricolage Grotesque", body: "Bricolage Grotesque" },
    radius: 28,
    copy: {
      hero: {
        eyebrow: "",
        headline: "Mapa psich przyjemności.",
        subheadline: `Legowiska, mata do lizania i szelki dla psa.${shipped}`,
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

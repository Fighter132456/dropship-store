import type { TenantTheme } from "@/types/store";

/**
 * Tala (store4) look: "Wrzos i len" (owner-approved): heather-lilac ground, a plum band for the list and the footer, tall photo frames.
 * Shared pages (cart, legal, FAQ, cookies) stay light: dark text on the lilac background, white on plum.
 * Contrast: text/background ~11:1, muted/background ~5.4:1, white on primary ~11:1; caramel is used for prices on plum only (bold 22 px).
 * Delivery time and return window come from the tenant's data (productFacts); no prices or counts typed here.
 */
export function store4Theme(base: TenantTheme): Partial<TenantTheme> {
  void base;
  return {
    logo: "/stores/store4/logo.svg",
    favicon: "/stores/store4/favicon.svg",
    colors: {
      background: "#E7E0E3",
      surface: "#F4F0F1",
      text: "#2B2B2B",
      muted: "#5E5560",
      primary: "#5A2F52",
      secondary: "#5E5560",
      accent: "#C9A27E",
    },
    typography: { heading: "Familjen Grotesk", body: "Manrope" },
    radius: 20,
    layout: { hero: "center", cards: "plain" },
    copy: {
      meta_home_title: "Rzeczy do biurka w domu, bez zbędnego bałaganu",
      meta_home_description:
        "Magnetyczny klips na kable, składana podstawka pod laptop i tablet oraz złoty pierścień-podstawka na telefon: spokojne akcesoria na domowe biurko.",
      hero: {
        eyebrow: "",
        headline: "Rzeczy do biurka w domu, bez zbędnego bałaganu.",
        subheadline: "Klips na kable, podstawka pod laptop i pierścień na telefon.",
        cta_primary: "Zobacz produkty",
      },
    },
  };
}

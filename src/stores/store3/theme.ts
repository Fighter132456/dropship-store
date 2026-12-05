import type { TenantTheme } from "@/types/store";

/**
 * Rytm (store3) look: "Nocny zeszyt" (owner-approved, with corrections): dark ink-green desk, cream notebook pages.
 * Contrast: cream on ink 12.5:1, muted sand on ink 9.6:1, ink on cream 12.5:1. Copper is a rule/fill, never small text.
 * The store sells downloadable files: no delivery or shipping copy, and no 14-day return promise in the trust strip
 * (a delivered file cannot be withdrawn; the product page and FAQ say so).
 */
export function store3Theme(base: TenantTheme): Partial<TenantTheme> {
  return {
    logo: "/stores/store3/logo.svg",
    favicon: "/stores/store3/favicon.svg",
    colors: {
      background: "#1E2B2F",
      surface: "#F6F1E7",
      text: "#F6F1E7",
      muted: "#D9CFBF",
      primary: "#F6F1E7",
      secondary: "#3E6B5A",
      accent: "#C97B4A",
    },
    typography: { heading: "Fraunces", body: "Source Sans 3" },
    // files only: turns off delivery, goods-return and supplier clauses in the legal pages and shared texts
    legal_flags: { ...base.legal_flags, digital_products: true, digital_only: true },
    radius: 6,
    layout: { hero: "center", cards: "plain" },
    copy: {
      meta_home_title: "Planery i dzienniki do druku dla opiekuna szczeniaka",
      meta_home_description:
        "Pliki PDF do druku w domu: planer dnia i dziennik czystości i spacerów dla opiekuna szczeniaka.",
      hero: {
        eyebrow: "",
        headline: "Planery i dzienniki do druku dla nowego opiekuna psa",
        subheadline: "Drukujesz przed przyjazdem szczeniaka i prowadzisz zapisy dzień po dniu.",
        cta_primary: "Zobacz pliki",
      },
    },
    trust_strip: [
      { id: "file", label: "Plik PDF", detail: "do pobrania po zakupie" },
      { id: "print", label: "Do druku", detail: "w domu" },
      { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
      { id: "returns", label: "Reklamacje", detail: "szczegóły w stopce" },
    ],
  };
}

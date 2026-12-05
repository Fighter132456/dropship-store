import type { TenantTheme } from "@/types/store";

/**
 * Kreska (store3) look: "Arkusz porównania" (owner-approved). The whole shop is one printed table sheet:
 * thick and thin table rules, a grey column of row labels, a highlighter stroke under the price, a drawing-style footer.
 * The shop sells downloadable files only: no delivery, shipping or return-window copy here.
 * Contrast: ink on paper about 14:1, muted on label ground about 7:1, white on primary about 7:1. Copper is a rule and a highlighter, never text.
 */
export function store3Theme(base: TenantTheme): Partial<TenantTheme> {
  return {
    logo: "/stores/store3/logo.svg",
    favicon: "/stores/store3/favicon.svg",
    colors: {
      background: "#FBF8F2",
      surface: "#F6F1E7",
      text: "#1F2A33",
      muted: "#4A545D",
      primary: "#2F5D50",
      secondary: "#1F2A33",
      accent: "#C8793B",
    },
    typography: { heading: "Bitter", body: "Source Sans 3" },
    // files only: turns off delivery, goods-return and supplier clauses in the legal pages and shared texts
    legal_flags: { ...base.legal_flags, digital_products: true, digital_only: true },
    radius: 2,
    layout: { hero: "center", cards: "plain" },
    copy: {
      meta_home_title: "Koszty i odbiory remontu w tabelach do druku",
      meta_home_description: "Pliki PDF A4 do druku: budżet remontu pokój po pokoju i karty odbioru prac do odhaczenia na miejscu.",
      hero: {
        eyebrow: "",
        headline: "Koszty i odbiory remontu w tabelach do druku",
        subheadline: "Porównaj pliki w arkuszu, wydrukuj wybrany i wypełniaj go pokój po pokoju.",
        cta_primary: "Zobacz pliki",
      },
    },
    trust_strip: [
      { id: "file", label: "Plik PDF", detail: "do pobrania po zakupie" },
      { id: "print", label: "Format A4", detail: "do druku w domu" },
      { id: "payment", label: "Bezpieczna płatność", detail: "Stripe Checkout" },
    ],
  };
}

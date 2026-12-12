import type { TenantTheme } from "@/types/store";

/**
 * Opora (store9), "Karta sprzętu": warm sand ground, light plates under the photos, dark data panels, one rust colour for buttons (store9.module.css).
 * The shared pages (cart, legal, FAQ, cookies) are light: text on background ~16:1, muted ~5.6:1, white on primary ~6.5:1, primary on background ~5.6:1.
 * Delivery and returns are read from the tenant's data, never typed here.
 */
export const store9Theme: Partial<TenantTheme> = {
  logo: "/stores/store9/logo.svg",
  favicon: "/stores/store9/favicon.svg",
  colors: {
    background: "#FFF6E8",
    surface: "#FFFFFF",
    text: "#1F1A17",
    muted: "#6B5E55",
    primary: "#B23A16",
    secondary: "#6B5E55",
    accent: "#F2B634",
  },
  typography: { heading: "Unbounded", body: "Manrope" },
  radius: 28,
  layout: { hero: "center", cards: "plain" },
  copy: {
    meta_home_title: "Opora: gumy i klocek do ćwiczeń w mieszkaniu",
    meta_home_description: "Gumy oporowe i klocek do jogi do ćwiczeń w domu. Cena, dostawa i zwroty przy każdym produkcie.",
    hero: {
      headline: "Gumy i klocek do ćwiczeń w mieszkaniu",
      subheadline: "Prosty sprzęt, który czeka w domu na wieczorny trening. Bez dojazdu i bez karnetu.",
    },
  },
};

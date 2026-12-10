import type { TenantTheme } from "@/types/store";

/**
 * Tafla (store8), "Poranny blat": stone background, white photo frames, slate-blue buttons (store8.module.css).
 * Shared pages (cart, legal, FAQ, cookies) are light: text/background ~12:1, muted ~5:1, white on primary ~7:1.
 * Delivery and returns are read from the tenant's data, never typed here.
 */
export const store8Theme: Partial<TenantTheme> = {
  logo: "/stores/store8/logo.svg",
  favicon: "/stores/store8/favicon.svg",
  colors: {
    background: "#E8E5DF",
    surface: "#FFFFFF",
    text: "#1F2624",
    muted: "#59625E",
    primary: "#3E5C76",
    secondary: "#59625E",
    accent: "#B08D57",
  },
  typography: { heading: "Epilogue", body: "Figtree" },
  radius: 4,
  layout: { hero: "photo", cards: "plain" },
  copy: {
    meta_home_title: "Tafla: rzeczy do kawy przelewowej",
    meta_home_description: "Szklany dzbanek z filtrem, pojemnik z akacji i bambusowy kubek do domowego parzenia kawy. Cena, dostawa i zwroty przy każdym produkcie.",
    hero: {
      headline: "Rzeczy do kawy przelewowej, które trzymają blat w porządku.",
      subheadline: "Szklany dzbanek z filtrem, pojemnik z akacji na mieloną kawę i bambusowy kubek do domowego parzenia.",
    },
  },
};

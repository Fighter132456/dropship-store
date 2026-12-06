import type { TenantTheme } from "@/types/store";

/**
 * Glina (store5), "Szałwiowy stół": cups on a pale sage cloth, laid out like a magazine spread. The page is light, so the shared pages (cart,
 * legal, FAQ, cookies) read well: text/background ~11.6:1, muted/background ~4.9:1, white on primary ~14:1. Accent is for rules and focus only.
 * Delivery time and return window are never typed here: the views read them from the tenant's data.
 */
export const store5Theme: Partial<TenantTheme> = {
  logo: "/stores/store5/logo.svg",
  favicon: "/stores/store5/favicon.svg",
  colors: {
    background: "#E3E5D8",
    surface: "#F6F3EC",
    text: "#2E2620",
    muted: "#5D6354",
    primary: "#3B2A20",
    secondary: "#5D6354",
    accent: "#7A8B6F",
  },
  typography: { heading: "Newsreader", body: "DM Sans" },
  radius: 0,
  layout: { hero: "center", cards: "framed" },
  copy: {
    meta_home_title: "Glina: kubki i filiżanki z ceramiki",
    meta_home_description: "Kubki i filiżanki z ceramiki do porannej kawy i popołudniowej herbaty. Cena i czas dostawy przy każdym produkcie.",
    hero: {
      headline: "Kawa rano, herbata po południu.",
      subheadline: "Kubki i filiżanki z ceramiki do domowego stołu i na biurko.",
    },
  },
};

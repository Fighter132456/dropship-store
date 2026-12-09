import type { TenantTheme } from "@/types/store";

/**
 * Kalmo (store7), "Żółta kartka": a yellow note-pad page, one red accent. The page is light, so the shared pages (cart, legal, FAQ, cookies) read well:
 * text/background ~12:1, muted/background ~5.6:1, white on primary ~8:1. Delivery time and return window are never typed here: views read them from the tenant's data.
 */
export const store7Theme: Partial<TenantTheme> = {
  logo: "/stores/store7/logo.svg",
  favicon: "/stores/store7/favicon.svg",
  colors: {
    background: "#EFE3B8",
    surface: "#FBF6E6",
    text: "#26231C",
    muted: "#5E5743",
    primary: "#9B2335",
    secondary: "#5E5743",
    accent: "#E7CF84",
  },
  typography: { heading: "Young Serif", body: "Source Sans 3" },
  radius: 20,
  layout: { hero: "split", cards: "plain" },
  copy: {
    meta_home_title: "Kalmo: porządek na biurku",
    meta_home_description: "Organizery na długopisy i pudełko na biurko dla pracy zdalnej. Cena i czas dostawy przy każdym produkcie.",
    hero: {
      headline: "Porządek na biurku, zapisany na żółtej kartce.",
      subheadline: "Organizery na długopisy i pudełko na wszystko, co leży luzem.",
    },
  },
};

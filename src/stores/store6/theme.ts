import type { TenantTheme } from "@/types/store";

/**
 * Ład (store6), "Blat": a cream kitchen counter, one rust accent. The page is light, so the shared pages (cart, legal, FAQ, cookies) read well:
 * text/background ~13:1, white on primary ~6.5:1, muted/background ~5:1. Delivery time and return window are never typed here: views read them from the tenant's data.
 */
export const store6Theme: Partial<TenantTheme> = {
  logo: "/stores/store6/logo.svg",
  favicon: "/stores/store6/favicon.svg",
  colors: {
    background: "#F6F2EC",
    surface: "#FFFFFF",
    text: "#2F3B36",
    muted: "#4E6F5C",
    primary: "#9A4429",
    secondary: "#4E6F5C",
    accent: "#C9B79C",
  },
  typography: { heading: "DM Serif Display", body: "Inter" },
  radius: 4,
  layout: { hero: "photo", cards: "plain" },
  copy: {
    meta_home_title: "Ład: porządek w małej kuchni",
    meta_home_description: "Organizery na zlew, uchwyty na butelki i pojemniki ścienne do małej kuchni w bloku i na wynajmie. Cena i czas dostawy przy każdym produkcie.",
    hero: {
      headline: "Porządek w małej kuchni.",
      subheadline: "Organizery na zlew, butelki i środki czystości do kuchni w bloku i na wynajmie.",
    },
  },
};

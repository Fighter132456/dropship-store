import type { TenantTheme } from "@/types/store";

/**
 * Ranek (store8), "Spis rzeczy": sage ground, wood fields, a side rail (store8.module.css). The shared pages (cart, legal, FAQ, cookies) are light:
 * text on background ~13:1, muted ~6.4:1, white on primary ~7:1. Delivery and returns are read from the tenant's data, never typed here.
 */
export const store8Theme: Partial<TenantTheme> = {
  logo: "/stores/store8/logo.svg",
  favicon: "/stores/store8/favicon.svg",
  colors: {
    background: "#EEF1EE",
    surface: "#FFFFFF",
    text: "#1F2624",
    muted: "#4E5954",
    primary: "#3E5C76",
    secondary: "#4E5954",
    accent: "#B08D57",
  },
  typography: { heading: "Epilogue", body: "Figtree" },
  radius: 0,
  layout: { hero: "split", cards: "framed" },
  copy: {
    meta_home_title: "Ranek: dzbanek i kubki do porannej kawy",
    meta_home_description: "Szklany dzbanek z filtrem do kawy przelewowej oraz kubki ceramiczne i kamionkowe. Cena, dostawa i zwroty przy każdym produkcie.",
    hero: {
      headline: "Dzbanek i kubki do porannej kawy",
      subheadline: "Szklany dzbanek z filtrem do kawy przelewowej i kubki: wybierasz, zamawiasz, parzysz.",
    },
  },
};

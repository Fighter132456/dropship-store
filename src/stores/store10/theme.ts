import type { TenantTheme } from "@/types/store";

/**
 * Tork (store10), "Rozpiska": yellow fields, black type, a spec sheet per tool (store10.module.css). The shared pages (cart, legal, FAQ, cookies) are light:
 * #171717 on white ~17:1, muted #4B4636 on white ~9:1, white on primary ~17:1. Delivery and returns are read from the tenant's data, never typed here.
 */
export const store10Theme: Partial<TenantTheme> = {
  logo: "/stores/store10/logo.svg",
  favicon: "/stores/store10/favicon.svg",
  colors: {
    background: "#FFFFFF",
    surface: "#FFFFFF",
    text: "#171717",
    muted: "#4B4636",
    primary: "#171717",
    secondary: "#4B4636",
    accent: "#6B1F2A",
  },
  typography: { heading: "Big Shoulders", body: "Work Sans" },
  radius: 0,
  layout: { hero: "split", cards: "plain" },
  copy: {
    meta_home_title: "Tork: małe wkrętaki i końcówki do drobnych napraw",
    meta_home_description: "Zestaw 115 końcówek, mały wkrętak elektryczny i końcówki trójkątne. Cena, dostawa i zwroty przy każdym narzędziu.",
    hero: {
      headline: "Małe wkrętaki i końcówki do drobnych napraw",
      subheadline: "Przy każdym narzędziu piszemy, co dokładnie dostajesz.",
    },
  },
};

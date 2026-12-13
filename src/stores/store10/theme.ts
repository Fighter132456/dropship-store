import type { TenantTheme } from "@/types/store";

/**
 * Tork (store10), "Przegląd": a deep burgundy field with large white panels, browsed sideways (store10.module.css).
 * The shared pages (cart, legal, FAQ, cookies) are light: text #171717 on white ~17:1, white on primary #6B1F2A ~11:1.
 * Accent yellow only as a fill: text on it is always #171717. Delivery and returns come from the tenant's data.
 */
export const store10Theme: Partial<TenantTheme> = {
  logo: "/stores/store10/logo.svg",
  favicon: "/stores/store10/favicon.svg",
  colors: {
    background: "#FFFFFF",
    surface: "#F4F2EF",
    text: "#171717",
    muted: "#4D4D4D",
    primary: "#6B1F2A",
    secondary: "#4D4D4D",
    accent: "#F5D547",
  },
  typography: { heading: "Anton", body: "Work Sans" },
  radius: 0,
  layout: { hero: "split", cards: "plain" },
  copy: {
    meta_home_title: "Tork: wkrętaki i mata robocza do małych napraw",
    meta_home_description: "Magnetyczny zestaw wkrętaków, mały wkrętak elektryczny i magnetyczna mata robocza. Cena, dostawa i zwroty przy każdym produkcie.",
    hero: {
      headline: "Wkrętaki do małych śrub i magnetyczna mata robocza",
      subheadline: "Widzisz, co dostajesz, zanim cokolwiek zamówisz.",
    },
  },
};

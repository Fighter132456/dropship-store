import type { TenantTheme } from "@/types/store";

/**
 * Tabula (store11), "Półka z plikami": brick-red field, files standing on a yellow shelf (store11.module.css).
 * The shared pages (cart, legal, FAQ, cookies) are light: #12302B on #F3EEDF ~11:1, muted #3F5A54 ~6:1, white on primary #2438A6 ~9.6:1.
 */
export const store11Theme: Partial<TenantTheme> = {
  logo: "/stores/store11/logo.svg",
  favicon: "/stores/store11/favicon.svg",
  colors: {
    background: "#F3EEDF",
    surface: "#FFFFFF",
    text: "#3A1A10",
    muted: "#6E200E",
    primary: "#9C2F16",
    secondary: "#6E200E",
    accent: "#F2C230",
  },
  typography: { heading: "Sora", body: "Source Serif 4" },
  radius: 4,
  layout: { hero: "photo", cards: "plain" },
  copy: {
    meta_home_title: "Tabula: pliki do pobrania i wypełnienia, AI w pracy",
    meta_home_description: "Planer wdrożenia AI, dziennik testowania promptów i szkielety poleceń. Płacisz online, plik pobierasz po zakupie.",
    hero: {
      headline: "Pliki do pobrania i wypełnienia: AI w Twojej pracy",
      subheadline: "Wybierasz plik, płacisz online, pobierasz go i wypełniasz po swojemu.",
    },
  },
};

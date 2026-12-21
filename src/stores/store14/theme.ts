import type { TenantTheme } from "@/types/store";

/**
 * Kubik (store14), "Walizka z góry": lime field, aubergine suitcase shell with white and lime compartments (store14.module.css).
 * The shared pages (cart, legal, FAQ, cookies) are light: #14110F on lime #D9F24F, muted #4E3A4B ~9:1, white on primary #3B1236 ~15:1.
 */
export const store14Theme: Partial<TenantTheme> = {
  logo: "/stores/store14/logo.svg",
  favicon: "/stores/store14/favicon.svg",
  colors: {
    background: "#D9F24F",
    surface: "#FFFFFF",
    text: "#14110F",
    muted: "#4E3A4B",
    primary: "#3B1236",
    secondary: "#14110F",
    accent: "#FF5A4E",
  },
  typography: { heading: "Archivo", body: "Figtree" },
  radius: 18,
  layout: { hero: "photo", cards: "framed" },
  copy: {
    meta_home_title: "Kubik: organizery i torby na wyjazd",
    meta_home_description: "Organizery do walizki, kosmetyczka wisząca, torba na kable i torba na buty. Każda rzecz we własnej przegródce.",
    hero: {
      headline: "Organizery i torby na wyjazd",
      subheadline: "Każda rzecz we własnej przegródce: ubrania, kable, kosmetyki i buty osobno.",
    },
  },
};

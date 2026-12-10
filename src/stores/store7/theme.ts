import type { TenantTheme } from "@/types/store";

/**
 * Kalmo (store7), "Lampa": the store's own views are graphite with ochre light (store7.module.css). The shared pages (cart, legal, FAQ, cookies)
 * stay light: text/background ~15:1, muted ~6:1, white on primary ~5.6:1. Delivery and returns are read from the tenant's data, never typed here.
 */
export const store7Theme: Partial<TenantTheme> = {
  logo: "/stores/store7/logo.svg",
  favicon: "/stores/store7/favicon.svg",
  colors: {
    background: "#F2EFE8",
    surface: "#FFFFFF",
    text: "#191B1E",
    muted: "#55595E",
    primary: "#8A5F12",
    secondary: "#55595E",
    accent: "#E2B24C",
  },
  typography: { heading: "Schibsted Grotesk", body: "Source Sans 3" },
  radius: 0,
  layout: { hero: "center", cards: "plain" },
  copy: {
    meta_home_title: "Kalmo: białe organizery na biurko",
    meta_home_description: "Organizery na długopisy i drobiazgi na biurko do pracy w domu. Cena, dostawa i zwroty przy każdym produkcie.",
    hero: {
      headline: "Białe rzeczy na biurko. Nic ponad to.",
      subheadline: "Organizery, które trzymają długopisy i drobiazgi w jednym miejscu.",
    },
  },
};

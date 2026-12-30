import type { TenantTheme } from "@/types/store";

/**
 * Puco (store13), "Wieszak": navy masthead, violet panels on lavender, one lime badge (store13.module.css).
 * The shared pages (cart, legal, FAQ, cookies) are light: #1B1840 on #DAD6F5 ~13:1, muted #4A4478 ~6:1, white on primary #3A2FA0 ~10:1.
 */
export const store13Theme: Partial<TenantTheme> = {
  logo: "/stores/store13/logo.svg",
  favicon: "/stores/store13/favicon.svg",
  og_image: "/stores/store13/og.png",
  colors: {
    background: "#DAD6F5",
    surface: "#FFFFFF",
    text: "#1B1840",
    muted: "#4A4478",
    primary: "#3A2FA0",
    secondary: "#1B1840",
    accent: "#D7F34A",
  },
  typography: { heading: "Anybody", body: "Figtree" },
  radius: 28,
  layout: { hero: "photo", cards: "plain" },
  copy: {
    meta_home_title: "Puco: przybory do butów i ubrań",
    meta_home_description: "Kulki do butów, gąbki nano, szczotka i rolka żelowa do ubrań. Proste rzeczy do pielęgnacji tego, co już masz w szafie.",
    hero: {
      headline: "Buty i ubrania w porządku",
      subheadline: "Proste rzeczy do pielęgnacji tego, co już masz w szafie.",
    },
  },
};

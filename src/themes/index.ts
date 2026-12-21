import type { TenantTheme } from "@/types/store";
import { store1Theme } from "@/stores/store1/theme";
import { store2Theme } from "@/stores/store2/theme";
import { store3Theme } from "@/stores/store3/theme";
import { store4Theme } from "@/stores/store4/theme";
import { store5Theme } from "@/stores/store5/theme";
import { store6Theme } from "@/stores/store6/theme";
import { store7Theme } from "@/stores/store7/theme";
import { store8Theme } from "@/stores/store8/theme";
import { store9Theme } from "@/stores/store9/theme";
import { store10Theme } from "@/stores/store10/theme";
import { store11Theme } from "@/stores/store11/theme";
import { store13Theme } from "@/stores/store13/theme";
import { store14Theme } from "@/stores/store14/theme";

/** A theme is fixed tokens, or a function of the tenant's data when its copy states facts from that data. */
type ThemeFile = Partial<TenantTheme> | ((base: TenantTheme) => Partial<TenantTheme>);

const THEMES: Record<string, ThemeFile> = {
  store1: store1Theme,
  store2: store2Theme,
  store3: store3Theme,
  store4: store4Theme,
  store5: store5Theme,
  store6: store6Theme,
  store7: store7Theme,
  store8: store8Theme,
  store9: store9Theme,
  store10: store10Theme,
  store11: store11Theme,
  store13: store13Theme,
  store14: store14Theme,
};

/** Merge a tenant's code theme (src/stores/<slug>/theme.ts) over its theme_json; nested objects merge one level deep. */
export function applyTenantTheme(slug: string, base: TenantTheme): TenantTheme {
  const file = THEMES[slug];
  if (!file) return base;
  // only the owner's data may open live payments (lib/sales.ts): a theme file, written per store, never sets it
  const launched = base.launched;
  const override = typeof file === "function" ? file(base) : file;
  return {
    ...base,
    ...override,
    launched,
    colors: { ...base.colors, ...override.colors },
    typography: { ...base.typography, ...override.typography },
    layout: { ...base.layout, ...override.layout },
    copy: {
      ...base.copy,
      ...override.copy,
      hero: { ...base.copy?.hero, ...override.copy?.hero },
    },
  };
}

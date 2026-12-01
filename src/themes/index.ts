import type { TenantTheme } from "@/types/store";
import { store1Theme } from "@/themes/store1";

/** A theme is fixed tokens, or a function of the tenant's data when its copy states facts from that data. */
type ThemeFile = Partial<TenantTheme> | ((base: TenantTheme) => Partial<TenantTheme>);

const THEMES: Record<string, ThemeFile> = {
  store1: store1Theme,
};

/** Merge a tenant's code theme (src/themes/<slug>.ts) over its theme_json; nested objects merge one level deep. */
export function applyTenantTheme(slug: string, base: TenantTheme): TenantTheme {
  const file = THEMES[slug];
  if (!file) return base;
  const override = typeof file === "function" ? file(base) : file;
  return {
    ...base,
    ...override,
    colors: { ...base.colors, ...override.colors },
    typography: { ...base.typography, ...override.typography },
    copy: {
      ...base.copy,
      ...override.copy,
      hero: { ...base.copy?.hero, ...override.copy?.hero },
    },
  };
}

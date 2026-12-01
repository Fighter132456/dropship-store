import type { TenantTheme } from "@/types/store";
import { store1Theme } from "@/themes/store1";

const THEMES: Record<string, Partial<TenantTheme>> = {
  store1: store1Theme,
};

/** Merge a tenant's code theme (src/themes/<slug>.ts) over its theme_json; nested objects merge one level deep. */
export function applyTenantTheme(slug: string, base: TenantTheme): TenantTheme {
  const override = THEMES[slug];
  if (!override) return base;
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

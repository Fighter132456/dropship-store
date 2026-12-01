import type { TenantTheme } from "@/types/store";

/**
 * "4–15 dni roboczych" from the tenant's shipping data (display_pl first, like the product page). Null unless the data names exactly
 * one range: with two (handling and delivery, or two regions) any pick could promise less than the truth. The data is unchecked JSON.
 */
export function deliveryRange(shipping: TenantTheme["shipping"]): string | null {
  const text: unknown = shipping?.display_pl;
  if (text) {
    const ranges = typeof text === "string" ? [...text.matchAll(/(\d+)\s*(?:[-–—]|do)\s*(\d+)\s*dni\s+roboczych/g)] : [];
    return ranges.length === 1 ? `${ranges[0][1]}–${ranges[0][2]} dni roboczych` : null;
  }
  const regions = Array.isArray(shipping?.regions) ? shipping.regions : [];
  const days = regions.flatMap((r) => [r?.days_min, r?.days_max]);
  if (days.length === 0 || !days.every((d) => Number.isInteger(d) && d > 0)) return null;
  return `${Math.min(...days)}–${Math.max(...days)} dni roboczych`;
}

/** The return window; never below the 14-day EU withdrawal right. */
export function returnDays(days: TenantTheme["returns_days"]): number {
  return typeof days === "number" && days >= 14 ? Math.floor(days) : 14;
}

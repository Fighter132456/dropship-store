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

/**
 * The shipping text the tenant data holds, without the supplier-card leftovers an older automaton wrote ("(dane dostawcy)", "według karty dostawcy").
 * Every page reads the text through this, so old data needs no repair. Null when nothing readable is left.
 */
export function shippingText(shipping: TenantTheme["shipping"]): string | null {
  const text: unknown = shipping?.display_pl;
  if (typeof text !== "string") return null;
  const clean = text
    .replace(/\s*[(\[][^)\]]*dostawc[^)\]]*[)\]]/giu, "")
    .replace(/[,;]?\s*(?:według|wg|z|na podstawie) kart[ayię] (?:dostawcy|cj|sprzedawcy)/giu, "")
    .replace(/[,;]?\s*dane (?:od )?dostawcy/giu, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;])/g, "$1")
    .trim();
  return clean || null;
}

/** A line the pages close with their own full stop: the data's trailing one would print two ("roboczych.."). */
export function bareLine(line: string): string {
  return line.replace(/[\s.,;]+$/, "");
}

/** The return window the tenant's data states, null when it states none: a page shows no number the store did not set
 *  (the legal pages state the 14-day EU withdrawal right on their own). */
export function statedReturnDays(days: TenantTheme["returns_days"]): number | null {
  return typeof days === "number" && days >= 14 ? Math.floor(days) : null;
}

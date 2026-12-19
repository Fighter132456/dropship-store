import { isDigital } from "@/lib/digital";
import { isPolishLegal } from "@/lib/legal-content";
import type { Product, Tenant } from "@/types/store";
import { bareLine, shippingText, statedReturnDays } from "@/themes/facts";

const lowerFirst = (t: string) => `${t.charAt(0).toLowerCase()}${t.slice(1)}`;

/** What every product page states from the tenant's data: delivery time, return window, GPSR contacts. */
export function productFacts(tenant: Tenant, product?: Product) {
  const polish = isPolishLegal(tenant);
  if (isDigital(product)) {
    // a file has no parcel, no return window once delivered with consent, and no GPSR contacts
    return {
      delivery: polish ? "plik do pobrania od razu po zapłacie" : "file to download right after payment",
      returns: polish ? "po pobraniu pliku bez prawa odstąpienia (za Twoją zgodą przed zapłatą)" : "no withdrawal once the file is delivered (with your consent before payment)",
      safety: [] as { label: string; value: string }[],
    };
  }
  const theme = tenant.theme_json;
  const regions = theme.shipping?.regions ?? [];
  const minDays = regions.length ? Math.min(...regions.map((r) => r.days_min)) : null;
  const maxDays = regions.length ? Math.max(...regions.map((r) => r.days_max)) : null;
  const time =
    shippingText(theme.shipping) ??
    (minDays !== null && maxDays !== null && Number.isFinite(minDays) && Number.isFinite(maxDays)
      ? polish
        ? `${minDays}–${maxDays} dni roboczych`
        : `${minDays}–${maxDays} business days`
      : null);
  // prices include delivery (the cart and checkout charge nothing more): the product page says so next to the buy button
  const included = polish ? "Dostawa w cenie produktu" : "Delivery included in the price";
  const delivery = bareLine(!time ? included : /w cenie|included/i.test(time) ? time : `${included}, ${lowerFirst(time.replace(/^dostawa\s+/i, ""))}`);
  const ps = theme.product_safety;
  const join = (a?: string, b?: string) => [a, b].filter(Boolean).join(", ");
  const safety = [
    {
      label: polish ? "Producent" : "Manufacturer",
      value: join(ps?.manufacturer?.trim(), ps?.manufacturer_address?.trim()),
    },
    {
      label: polish ? "Podmiot odpowiedzialny w UE" : "EU responsible person",
      value: join(ps?.eu_responsible_person?.trim(), ps?.eu_responsible_address?.trim()),
    },
  ].filter((row) => row.value);
  const days = statedReturnDays(theme.returns_days);
  const returns = days
    ? polish ? `${days} dni na zwrot` : `${days} days to return`
    : polish ? "zasady zwrotu w polityce zwrotów" : "return terms in the refund policy";
  return { delivery, returns, safety };
}

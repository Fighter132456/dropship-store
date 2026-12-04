import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { returnDays } from "@/themes/facts";

/** What every product page states from the tenant's data: delivery time, return window, GPSR contacts. */
export function productFacts(tenant: Tenant) {
  const polish = isPolishLegal(tenant);
  const theme = tenant.theme_json;
  const regions = theme.shipping?.regions ?? [];
  const minDays = regions.length ? Math.min(...regions.map((r) => r.days_min)) : null;
  const maxDays = regions.length ? Math.max(...regions.map((r) => r.days_max)) : null;
  const delivery =
    theme.shipping?.display_pl ??
    (minDays !== null && maxDays !== null && Number.isFinite(minDays) && Number.isFinite(maxDays)
      ? polish
        ? `${minDays}–${maxDays} dni roboczych`
        : `${minDays}–${maxDays} business days`
      : null);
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
  return { delivery, returnsDays: returnDays(theme.returns_days), safety };
}

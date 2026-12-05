import type { Product, Tenant } from "@/types/store";

export function isE2eMockTenant(): boolean {
  return process.env.E2E_MOCK_TENANT === "1";
}

export const E2E_MOCK_TENANT: Tenant = {
  id: "00000000-0000-4000-8000-000000000001",
  slug: "store1",
  domain: "localhost",
  name: "E2E Store",
  theme_json: {
    colors: { primary: "#2563eb" },
    copy: { tagline: "E2E smoke", footer: "E2E" },
  },
  status: "active",
};

/** Products of the mock store, only for a browser that sends this cookie: the smoke tests keep their empty catalogue. */
export const E2E_CATALOG_COOKIE = "e2e-catalog";

export const E2E_MOCK_PRODUCTS: Product[] = [
  {
    id: "00000000-0000-4000-8000-00000000000a",
    tenant_id: E2E_MOCK_TENANT.id,
    sku: "E2E-A",
    title: "E2E Product",
    description: "A product of the end-to-end tests.",
    price_cents: 1250,
    cj_product_id: null,
    images_json: [],
    active: true,
  },
];

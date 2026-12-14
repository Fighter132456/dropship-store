// Which tenant a request is for. No imports: the middleware and `node --test` both load it.

export type TenantLookup = { field: "slug" | "domain"; value: string };

function isVercelPreviewHost(hostname: string): boolean {
  return (
    hostname.endsWith(".vercel.app") || process.env.VERCEL_ENV === "preview"
  );
}

/** Default tenant on Vercel preview URLs (F4 store2 / PawNest). Override via env. */
function previewDefaultTenantSlug(): string {
  const fromEnv = process.env.PREVIEW_DEFAULT_TENANT_SLUG?.trim().toLowerCase();
  return fromEnv || "store2";
}

export function resolveTenantLookup(
  host: string,
  tenantParam: string | null,
  cookieSlug: string | null = null,
): TenantLookup | null {
  const hostname = host.split(":")[0]?.toLowerCase() ?? "";
  const onVercelPreview = isVercelPreviewHost(hostname);

  const allowQueryTenant =
    process.env.NODE_ENV !== "production" ||
    process.env.ALLOW_TENANT_QUERY === "1" ||
    onVercelPreview;

  if (tenantParam && allowQueryTenant) {
    return { field: "slug", value: tenantParam.toLowerCase() };
  }

  if (hostname.endsWith(".localhost")) {
    const slug = hostname.replace(".localhost", "");
    if (slug) return { field: "slug", value: slug };
  }

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return { field: "slug", value: "store1" };
  }

  if (onVercelPreview) {
    // API calls carry no ?tenant=: keep the store the visitor opened, or checkout refuses its products ("Invalid cart item")
    const kept = cookieSlug && /^[a-z0-9-]{1,40}$/.test(cookieSlug) ? cookieSlug : null;
    return { field: "slug", value: kept ?? previewDefaultTenantSlug() };
  }

  return { field: "domain", value: hostname };
}

import type { Metadata } from "next";
import { StoreShell } from "@/components/StoreShell";
import { downloadsForSession } from "@/lib/downloads";
import { isPolishLegal } from "@/lib/legal-content";
import { noIndexMetadata } from "@/lib/seo-meta";
import { getTenant } from "@/lib/tenant";
import { notFound } from "next/navigation";
import { PurchaseSuccess } from "./PurchaseSuccess";

export async function generateMetadata(): Promise<Metadata> {
  const tenant = await getTenant();
  const title =
    tenant && isPolishLegal(tenant) ? "Zamówienie potwierdzone" : "Order confirmed";
  // the address is the buyer's key to the files: never hand it on to another site
  return { ...noIndexMetadata(title), referrer: "no-referrer" };
}

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const tenant = await getTenant();
  if (!tenant) notFound();

  const params = await searchParams;
  const primary = tenant.theme_json.colors?.primary ?? "#2563eb";

  // files bought in this session; a failure here must not hide that the payment went through
  const downloads = params.session_id
    ? await downloadsForSession(params.session_id, tenant.id).catch((err) => {
        console.error("[success]", err instanceof Error ? err.message : err);
        return null;
      })
    : null;

  return (
    <StoreShell tenant={tenant}>
      <PurchaseSuccess sessionId={params.session_id} primaryColor={primary} polish={isPolishLegal(tenant)} downloads={downloads} />
    </StoreShell>
  );
}

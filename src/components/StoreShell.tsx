import type { ReactNode } from "react";
import type { Tenant } from "@/types/store";
import { NewsletterForm } from "@/components/NewsletterForm";
import { newsletterOpen } from "@/lib/newsletter";
import { storeChrome } from "@/stores/chrome";

type StoreShellProps = {
  tenant: Tenant;
  children: ReactNode;
  signup?: boolean;
};

export function StoreShell({ tenant, children, signup = true }: StoreShellProps) {
  const { Header, Footer } = storeChrome(tenant.slug);
  return (
    <>
      <Header tenant={tenant} />
      {children}
      {signup && newsletterOpen(tenant) ? <NewsletterForm tenant={tenant} /> : null}
      <Footer tenant={tenant} />
    </>
  );
}

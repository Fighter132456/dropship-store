import type { ReactNode } from "react";
import type { Tenant } from "@/types/store";
import { storeChrome } from "@/stores/chrome";

type StoreShellProps = {
  tenant: Tenant;
  children: ReactNode;
};

export function StoreShell({ tenant, children }: StoreShellProps) {
  const { Header, Footer } = storeChrome(tenant.slug);
  return (
    <>
      <Header tenant={tenant} />
      {children}
      <Footer tenant={tenant} />
    </>
  );
}

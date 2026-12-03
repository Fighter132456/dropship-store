import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import styles from "./store.module.css";

export function Store1Header({ tenant }: { tenant: Tenant }) {
  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store1/logo.svg" alt="Kudlo" width={250} height={51} />
        </Link>
        <CartCountLink primaryColor={tenant.theme_json.colors?.primary ?? "#163a8a"} polish={isPolishLegal(tenant)} />
      </header>
      <div className={styles.edge} aria-hidden="true" />
    </>
  );
}

import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store4Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store4/logo.svg" alt={tenant.name} width={104} height={49} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#products">Produkty</Link>
          <Link href="/#faq">FAQ</Link>
          <CartCountLink primaryColor="#4F6350" polish={isPolishLegal(tenant)} />
        </nav>
      </header>
    </div>
  );
}

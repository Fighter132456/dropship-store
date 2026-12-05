import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store4Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <div className={styles.w}>
        <header className={styles.header}>
          <Link href="/" className={styles.logo}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stores/store4/logo.svg" alt={tenant.name} width={120} height={56} />
          </Link>
          <nav className={styles.nav} aria-label="Menu">
            <Link href="/#legenda">Legenda</Link>
            <Link href="/#faq">Pomoc</Link>
            <CartCountLink primaryColor="#3F5443" polish={isPolishLegal(tenant)} />
          </nav>
        </header>
      </div>
    </div>
  );
}

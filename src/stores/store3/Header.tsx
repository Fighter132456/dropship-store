import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store3Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <div className={styles.w}>
        <header className={styles.header}>
          <Link href="/" className={styles.logo} aria-label={tenant.name}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stores/store3/logo.svg" alt={tenant.name} width={113} height={48} />
          </Link>
          <nav className={styles.nav} aria-label="Menu">
            <Link href="/#arkusz">Pliki</Link>
            <Link href="/#faq">Pomoc</Link>
            <CartCountLink primaryColor="#2F5D50" polish={isPolishLegal(tenant)} />
          </nav>
        </header>
      </div>
    </div>
  );
}

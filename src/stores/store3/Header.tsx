import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store3Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <span className={styles.chip}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/stores/store3/logo.svg" alt={tenant.name} width={68} height={40} />
          </span>
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#products">Pliki</Link>
          <Link href="/#faq">FAQ</Link>
          <CartCountLink primaryColor="#F6F1E7" polish={isPolishLegal(tenant)} />
        </nav>
      </header>
    </div>
  );
}

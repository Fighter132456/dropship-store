import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** Masthead: the mark centred, the menu under it, the cart as a plum pill. Same on every page of the store. */
export function Store4Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.mastWrap}`}>
      <header className={styles.mast}>
        <Link href="/" className={styles.logo} aria-label={tenant.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store4/logo.svg" alt={tenant.name} width={320} height={150} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#lista">Produkty</Link>
          <Link href="/#faq">Pytania</Link>
          <a href={`mailto:${getTenantSupportEmail(tenant)}`}>Kontakt</a>
          <CartCountLink primaryColor="#5A2F52" polish={isPolishLegal(tenant)} />
        </nav>
      </header>
    </div>
  );
}

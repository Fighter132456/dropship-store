import Link from "next/link";
import { getTenantSupportEmail } from "@/lib/faq-content";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** Rail: a fixed side column on desktop (the page makes room for it), a centred block on a phone. Shared pages get the same room. */
export function Store5Header({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <style>{`@media (min-width:1000px){body{padding-left:230px}}`}</style>
      <header className={styles.rail}>
        <Link href="/" className={styles.logo} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store5/logo.svg" alt="" width={130} height={58} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#produkty">Produkty</Link>
          <Link href="/#faq">Pytania</Link>
          <a href={`mailto:${email}`}>Kontakt</a>
          <CartLink className={styles.cart} />
        </nav>
      </header>
    </div>
  );
}

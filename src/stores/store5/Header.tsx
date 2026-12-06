import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store5Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <header className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label={tenant.name}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store5/logo.svg" alt={tenant.name} width={90} height={40} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#sklep">Sklep</Link>
          <Link href="/#faq">Pomoc</Link>
          <CartCountLink primaryColor={tenant.theme_json.colors?.primary ?? "#8A4A28"} polish={isPolishLegal(tenant)} />
        </nav>
      </header>
    </div>
  );
}

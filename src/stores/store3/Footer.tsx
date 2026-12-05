import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** The footer is a drawing-style title block: shop, what, help, documents. */
export function Store3Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer className={styles.w}>
        <div className={styles.tb}>
          <div>
            <small>Sklep</small>
            <strong>{tenant.name}</strong>
          </div>
          <div>
            <small>Co</small>
            Pliki do remontu do druku
          </div>
          <nav aria-label="Pomoc">
            <small>Pomoc</small>
            <Link href="/#faq">Pytania</Link>
            <a href={`mailto:${email}`}>Kontakt</a>
          </nav>
          <nav aria-label="Dokumenty">
            <small>Dokumenty</small>
            {footerLegalLinks(tenant).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p className={styles.line}>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

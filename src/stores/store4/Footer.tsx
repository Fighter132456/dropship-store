import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** The footer is the title block of the sheet: shop, help, documents. */
export function Store4Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer className={`${styles.w} ${styles.footer}`}>
        <div className={styles.tb}>
          <div>
            <span className={styles.mono}>Sklep</span>
            <b>{tenant.name}</b>
            <span className={styles.mono}>akcesoria na domowe biurko</span>
          </div>
          <nav aria-label="Pomoc">
            <span className={styles.mono}>Pomoc</span>
            <Link href="/#faq">Najczęstsze pytania</Link>
            <a href={`mailto:${email}`}>{email}</a>
          </nav>
          <nav aria-label="Dokumenty">
            <span className={styles.mono}>Dokumenty</span>
            {footerLegalLinks(tenant).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <p>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

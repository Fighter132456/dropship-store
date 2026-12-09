import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store7.module.css";

export function Store7Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer id="kontakt" className={styles.foot}>
        <p className={styles.footName}>{tenant.name}</p>
        <nav aria-label="Informacje" className={styles.footNav}>
          <Link href="/#pytania">Pytania</Link>
          <a href={`mailto:${email}`}>{email}</a>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p className={styles.footLine}>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

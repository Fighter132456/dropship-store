import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store6.module.css";

export function Store6Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer className={styles.foot}>
        <p className={styles.footName}>{tenant.name}</p>
        <nav aria-label="Informacje" className={styles.footNav}>
          <a href={`mailto:${email}`}>{email}</a>
          <Link href="/#pytania">Pytania</Link>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <ConsentReset polish={isPolishLegal(tenant)} />
        </nav>
        <p className={styles.footLine}>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store9.module.css";

export function Store9Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer id="kontakt" className={styles.foot}>
        <div className={styles.footIn}>
          <strong>{tenant.name}</strong>
          <nav aria-label="Informacje" className={styles.footNav}>
            <a href={`mailto:${email}`}>Kontakt: {email}</a>
            {footerLegalLinks(tenant).map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <ConsentReset polish={isPolishLegal(tenant)} />
          </nav>
          <p className={styles.footLine}>{footerLine(tenant)}</p>
        </div>
      </footer>
    </div>
  );
}

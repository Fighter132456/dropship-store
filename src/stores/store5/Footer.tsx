import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store5Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer className={styles.foot}>
        <nav aria-label="Informacje" className={styles.footNav}>
          <a href={`mailto:${email}`}>{email}</a>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <p>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

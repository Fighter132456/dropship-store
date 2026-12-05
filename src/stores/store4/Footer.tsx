import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

export function Store4Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer className={styles.footer}>
        <nav aria-label="Stopka">
          <Link href="/#faq">FAQ</Link>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a href={`mailto:${email}`}>{email}</a>
        </nav>
        <p>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

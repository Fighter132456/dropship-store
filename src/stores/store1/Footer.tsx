import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import styles from "./store.module.css";

export function Store1Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <footer className={styles.footer}>
      <nav>
        <Link href="/#faq">FAQ</Link>
        {footerLegalLinks(tenant).map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
        <ConsentReset polish={isPolishLegal(tenant)} />
        <a href={`mailto:${email}`}>{email}</a>
      </nav>
      <p>{footerLine(tenant)}</p>
    </footer>
  );
}

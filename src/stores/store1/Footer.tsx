import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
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
        <a href={`mailto:${email}`}>{email}</a>
      </nav>
      <p>{footerLine(tenant)}</p>
    </footer>
  );
}

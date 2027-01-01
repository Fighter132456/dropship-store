import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store14.module.css";

export function Store14Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root} ${styles.footWrap}`}>
      <footer id="kontakt" className={styles.foot}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stores/store14/logo.svg" alt="" width={120} height={35} />
        <nav aria-label="Informacje" className={styles.footNav}>
          <Link href="/#pytania">Pytania</Link>
          <a href={`mailto:${email}`}>Kontakt: {email}</a>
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

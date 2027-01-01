import Link from "next/link";
import { ConsentReset } from "@/components/CookieConsent";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks, isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store.module.css";

/** Plum footer, centred: help, contact and the legal pages shared by every store. */
export function Store4Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  return (
    <div className={`${fontVars} ${styles.root} ${styles.footWrap}`}>
      <footer className={styles.footer}>
        <nav aria-label="Stopka">
          <Link href="/#faq">Pytania</Link>
          <a href={`mailto:${email}`}>Kontakt</a>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <ConsentReset polish={isPolishLegal(tenant)} />
        </nav>
        <p>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

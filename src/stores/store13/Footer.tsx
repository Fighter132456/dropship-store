import Link from "next/link";
import { footerLine } from "@/components/Footer";
import { getTenantSupportEmail } from "@/lib/faq-content";
import { footerLegalLinks } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import { fontVars } from "./fonts";
import styles from "./store13.module.css";

export function Store13Footer({ tenant }: { tenant: Tenant }) {
  const email = getTenantSupportEmail(tenant);
  const seller = tenant.theme_json.legal_entity;
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <footer id="kontakt" className={styles.foot}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stores/store13/logo-light.svg" alt="" width={120} height={40} />
        <nav aria-label="Informacje" className={styles.footNav}>
          <Link href="/#pytania">Pytania</Link>
          <a href={`mailto:${email}`}>Kontakt: {email}</a>
          {footerLegalLinks(tenant).map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        {seller?.business_name && seller.address ? (
          <p className={styles.footLine}>
            Sprzedawca: {[seller.business_name, seller.address, seller.nip ? `NIP ${seller.nip}` : ""].filter(Boolean).join(", ")}
          </p>
        ) : null}
        <p className={styles.footLine}>{footerLine(tenant)}</p>
      </footer>
    </div>
  );
}

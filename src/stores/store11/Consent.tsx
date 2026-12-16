"use client";

import { consentCopy, useCookieConsent } from "@/components/CookieConsent";
import { fontVars } from "./fonts";
import styles from "./store11.module.css";

/** Tabula's cookie notice: dark brown strip, yellow button. Texts and choices come from the shared consentCopy / useCookieConsent. */
export function Store11Consent({ polish = true }: { primaryColor?: string; polish?: boolean }) {
  const { visible, choose } = useCookieConsent();
  if (!visible) return null;
  const copy = consentCopy(polish, styles.consentLink!);
  return (
    <div role="dialog" aria-label={copy.label} className={`${fontVars} ${styles.consent}`}>
      <p className={styles.consentText}>{copy.text}</p>
      <div className={styles.consentActions}>
        <button type="button" onClick={() => choose("essential")} className={`${styles.cbtn} ${styles.ghost}`}>
          {copy.essential}
        </button>
        <button type="button" onClick={() => choose("analytics")} className={`${styles.cbtn} ${styles.solid}`}>
          {copy.analytics}
        </button>
      </div>
    </div>
  );
}

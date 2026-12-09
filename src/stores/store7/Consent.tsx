"use client";

import { consentCopy, useCookieConsent } from "@/components/CookieConsent";
import { fontVars } from "./fonts";
import styles from "./consent.module.css";

/** Kalmo's cookie card: surface colour, primary button. Texts, links and choices come from the shared consentCopy / useCookieConsent. */
export function Store7Consent({ polish = true }: { primaryColor?: string; polish?: boolean }) {
  const { visible, choose } = useCookieConsent();
  if (!visible) return null;
  const copy = consentCopy(polish, styles.link!);
  return (
    <div role="dialog" aria-label={copy.label} className={`${fontVars} ${styles.card}`}>
      <p className={styles.text}>{copy.text}</p>
      <div className={styles.actions}>
        <button type="button" onClick={() => choose("essential")} className={`${styles.btn} ${styles.ghost}`}>
          {copy.essential}
        </button>
        <button type="button" onClick={() => choose("analytics")} className={`${styles.btn} ${styles.solid}`}>
          {copy.analytics}
        </button>
      </div>
    </div>
  );
}

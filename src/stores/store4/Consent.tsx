"use client";

import { useEffect, useRef } from "react";
import { consentCopy, useCookieConsent } from "@/components/CookieConsent";
import { fontVars } from "./fonts";
import styles from "./consent.module.css";

/** Tala's own consent banner: texts, links and the two choices come from the shared consentCopy / useCookieConsent. */
export function Store4Consent({ polish = true }: { primaryColor?: string; polish?: boolean }) {
  const { visible, choose } = useCookieConsent();
  const barRef = useRef<HTMLDivElement>(null);

  // On a phone the bar is fixed: reserve its height at the page bottom. From 900 px it is in the flow and needs no room.
  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;
    const body = document.body;
    const previous = body.style.paddingBottom;
    const query = window.matchMedia("(min-width: 900px)");
    const apply = () => {
      body.style.paddingBottom = query.matches ? previous : `${bar.getBoundingClientRect().height}px`;
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(bar);
    query.addEventListener("change", apply);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", apply);
      body.style.paddingBottom = previous;
    };
  }, [visible]);

  if (!visible) return null;

  const copy = consentCopy(polish, styles.link!);
  return (
    <div ref={barRef} role="dialog" aria-label={copy.label} className={`${fontVars} ${styles.bar}`}>
      <div className={styles.in}>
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
    </div>
  );
}

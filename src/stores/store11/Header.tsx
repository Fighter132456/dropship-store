import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store11.module.css";

/** "in-hero": no bar. Logo, menu and cart stand on the red field, directly above the first screen. */
export function Store11Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.topWrap}`}>
      <header className={styles.top}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store11/logo-light.svg" alt="" width={156} height={30} />
        </Link>
        <details className={styles.menu}>
          <summary aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span className={styles.lbl}>Menu</span>
          </summary>
          <nav aria-label="Menu">
            <Link href="/#pliki">Pliki</Link>
            <Link href="/#jak">Jak to działa</Link>
            <Link href="/#pytania">Pytania</Link>
          </nav>
        </details>
        <CartLink />
      </header>
    </div>
  );
}

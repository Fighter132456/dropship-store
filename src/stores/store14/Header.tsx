import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store14.module.css";

/** "in-hero": no bar; the mark and the cart are the first lime compartment of the suitcase, the handle above it. */
export function Store14Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.hdrWrap}`}>
      <div className={styles.wrap}>
        <header className={`${styles.shell} ${styles.hdrShell}`}>
          <div className={`${styles.k} ${styles.g} ${styles.top}`}>
            <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/stores/store14/logo.svg" alt="" width={150} height={44} />
            </Link>
            <CartLink />
          </div>
        </header>
      </div>
    </div>
  );
}

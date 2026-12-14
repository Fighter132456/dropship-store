import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store10.module.css";

/** "in-hero": no bar. The logo and the cart stand on the yellow field, in the same row, directly above the first screen. */
export function Store10Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.topWrap}`}>
      <header className={styles.top}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store10/logo.svg" alt="" width={156} height={40} />
        </Link>
        <CartLink />
      </header>
    </div>
  );
}

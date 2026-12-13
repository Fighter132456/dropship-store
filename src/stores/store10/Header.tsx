import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store10.module.css";

/** In-hero: no bar of its own. Logo and cart sit on the same burgundy as the first screen, in its first column. */
export function Store10Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.headWrap}`}>
      <header className={styles.head}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store10/logo-light.svg" alt="" width={128} height={33} />
        </Link>
        <CartLink />
      </header>
    </div>
  );
}

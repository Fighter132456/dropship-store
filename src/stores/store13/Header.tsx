import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store13.module.css";

/** "masthead": the mark centred on navy, the menu under it, the cart in the corner. */
export function Store13Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root} ${styles.mhWrap}`}>
      <header className={styles.mh}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store13/logo-light.svg" alt="" width={162} height={54} />
        </Link>
        <div className={styles.cartPos}>
          <CartLink />
        </div>
        <nav aria-label="Menu" className={styles.menu}>
          <Link href="/#rzeczy">Rzeczy</Link>
          <Link href="/#dostawa">Dostawa</Link>
          <Link href="/#pytania">Pytania</Link>
        </nav>
      </header>
    </div>
  );
}

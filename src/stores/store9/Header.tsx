import Link from "next/link";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store9.module.css";

/** Masthead: the wide mark centred, the menu between two heavy rules under it. No bar with a logo left and a button right. */
export function Store9Header({ tenant }: { tenant: Tenant }) {
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <header className={styles.mast}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store9/logo.svg" alt="" width={495} height={108} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#sprzet">Sprzęt</Link>
          <Link href="/#kroki">Jak zamówić</Link>
          <Link href="/#pytania">Pytania</Link>
          <CartLink />
        </nav>
      </header>
    </div>
  );
}

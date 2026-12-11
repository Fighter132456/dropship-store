import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { getProductsForCurrentTenant } from "@/lib/products";
import type { Tenant } from "@/types/store";
import { CartLink } from "./CartLink";
import { fontVars } from "./fonts";
import styles from "./store8.module.css";

/** Rail: a fixed column on a desktop (logo, menu, index of products, cart); on a phone a logo row and a row of links. */
export async function Store8Header({ tenant }: { tenant: Tenant }) {
  const products = await getProductsForCurrentTenant();
  return (
    <div className={`${fontVars} ${styles.root}`}>
      <style>{`@media (min-width:960px){body{padding-left:300px}}`}</style>
      <header className={styles.rail}>
        <Link href="/" className={styles.brand} aria-label={`${tenant.name}, strona główna`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/stores/store8/logo.svg" alt="" width={133} height={40} />
        </Link>
        <nav className={styles.nav} aria-label="Menu">
          <Link href="/#spis">Produkty</Link>
          <Link href="/#jak">Jak zamówić</Link>
          <Link href="/#dostawa">Dostawa</Link>
          <Link href="#kontakt">Kontakt</Link>
        </nav>
        {products.length > 0 ? (
          <ul className={styles.idx} aria-label="Spis produktów">
            {products.map((p) => (
              <li key={p.id}>
                <Link href={`/products/${p.id}`}>
                  {p.title}
                  <span>{formatPrice(p.price_cents)}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <CartLink />
      </header>
    </div>
  );
}

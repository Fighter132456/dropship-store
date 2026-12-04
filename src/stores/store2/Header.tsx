import Link from "next/link";
import { CartCountLink } from "@/components/CartCountLink";
import { isPolishLegal } from "@/lib/legal-content";
import type { Tenant } from "@/types/store";
import styles from "./store.module.css";

export function Store2Header({ tenant }: { tenant: Tenant }) {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/stores/store2/logo.svg" alt={tenant.name} width={205} height={55} />
      </Link>
      <CartCountLink primaryColor={tenant.theme_json.colors?.primary ?? "#15271a"} polish={isPolishLegal(tenant)} />
    </header>
  );
}

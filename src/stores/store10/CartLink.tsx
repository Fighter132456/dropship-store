"use client";

import { CartButton } from "@/components/CartButton";
import styles from "./store10.module.css";

export function CartLink() {
  return <CartButton polish className={styles.cart} />;
}

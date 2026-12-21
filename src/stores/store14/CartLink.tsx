"use client";

import { CartButton } from "@/components/CartButton";
import styles from "./store14.module.css";

export function CartLink() {
  return <CartButton polish className={styles.cart} />;
}

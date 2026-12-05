import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Store1Footer } from "@/stores/store1/Footer";
import { Store1Header } from "@/stores/store1/Header";
import { Store2Footer } from "@/stores/store2/Footer";
import { Store2Header } from "@/stores/store2/Header";
import { Store3Footer } from "@/stores/store3/Footer";
import { Store3Header } from "@/stores/store3/Header";
import { Store4Footer } from "@/stores/store4/Footer";
import { Store4Header } from "@/stores/store4/Header";
import type { StoreChrome } from "@/stores/types";

/** Header and footer a store draws itself, by tenant slug. Separate from index.ts: every page view imports the shell. */
const CHROME: Record<string, Partial<StoreChrome>> = {
  store1: { Header: Store1Header, Footer: Store1Footer },
  store2: { Header: Store2Header, Footer: Store2Footer },
  store3: { Header: Store3Header, Footer: Store3Footer },
  store4: { Header: Store4Header, Footer: Store4Footer },
};

export function storeChrome(slug: string): StoreChrome {
  return { Header, Footer, ...CHROME[slug] };
}

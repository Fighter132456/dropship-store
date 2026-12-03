import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import type { StoreChrome } from "@/stores/types";

/** Header and footer a store draws itself, by tenant slug. Separate from index.ts: every page view imports the shell. */
const CHROME: Record<string, Partial<StoreChrome>> = {};

export function storeChrome(slug: string): StoreChrome {
  return { Header, Footer, ...CHROME[slug] };
}

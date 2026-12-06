import type { ComponentType } from "react";
import type { Product, Tenant } from "@/types/store";

export type HomeViewProps = { tenant: Tenant; products: Product[] };
export type ProductViewProps = { tenant: Tenant; product: Product };

/**
 * What a store may draw itself (src/stores/<slug>/); anything it leaves out comes from src/stores/default.
 * Cart, checkout, consent and legal pages are shared: they only take the store's header and footer.
 */
export type StoreViews = {
  Home: ComponentType<HomeViewProps>;
  Product: ComponentType<ProductViewProps>;
};

export type StoreChrome = {
  Header: ComponentType<{ tenant: Tenant }>;
  Footer: ComponentType<{ tenant: Tenant }>;
  /** The store's own fonts, for every page of the store, the shared ones included (src/stores/<slug>/fonts.ts). */
  fonts?: StoreFonts;
  /** The store's own consent banner (a client component built on useCookieConsent and consentCopy); the default banner when absent. */
  Consent?: ComponentType<{ primaryColor?: string; polish?: boolean }>;
};

export type StoreFonts = {
  /** next/font class names that define the variables used below. */
  className: string;
  /** CSS font-family values, such as "var(--t4-display)". */
  heading: string;
  body: string;
};

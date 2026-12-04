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
};

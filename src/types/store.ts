export type TenantStatus = "active" | "inactive" | "suspended";

export type TenantCategoryTheme = {
  slug: string;
  nav_pl: string;
  hero_title: string;
  hero_teaser: string;
  image_alt: string;
  placeholder_url: string;
};

export type TenantTrustItem = {
  id: string;
  label: string;
  detail: string;
};

export type TenantShippingRegion = {
  code: string;
  label: string;
  days_min: number;
  days_max: number;
  note_pl: string;
};

export type TenantTheme = {
  logo?: string;
  /** Raster picture (1200×630) for link previews; absent = a raster logo, else none. */
  og_image?: string;
  /** SVG shown in the browser tab; absent = the shared favicon.ico. */
  favicon?: string;
  /** A free-licence stock film for the home page (the runner's store_mood_media); never a product picture. */
  mood_video?: { url: string; poster?: string; credit?: string; source_url?: string };
  colors?: {
    primary?: string;
    secondary?: string;
    background?: string;
    text?: string;
    accent?: string;
    muted?: string;
    surface?: string;
  };
  /** Corner radius in px for cards and buttons. */
  radius?: number;
  typography?: {
    heading?: string;
    body?: string;
  };
  /** Layout variants; unset = split hero + framed cards (the look of the original shared home). */
  layout?: {
    hero?: "split" | "photo" | "center";
    cards?: "framed" | "plain";
  };
  copy?: {
    tagline?: string;
    footer?: string;
    locale?: string;
    meta_home_title?: string;
    meta_home_description?: string;
    about_short?: string;
    contact_intro?: string;
    hero?: {
      eyebrow?: string;
      headline?: string;
      subheadline?: string;
      cta_primary?: string;
      cta_secondary?: string;
    };
  };
  categories?: TenantCategoryTheme[];
  trust_strip?: TenantTrustItem[];
  shipping?: {
    regions?: TenantShippingRegion[];
    free_shipping_threshold_cents?: number | null;
    display_pl?: string;
  };
  /** Set by the owner's "Uruchom sprzedaż" in the panel; without it a live Stripe key takes no payment here. */
  launched?: boolean;
  /** A store still being built: its own domain shows only "Wkrótce" (lib/coming-soon.ts). The runner sets and clears it. */
  coming_soon?: boolean;
  /** Returns window in days; defaults to the 14-day EU withdrawal right stated in the refund policy. */
  returns_days?: number;
  /** GPSR product safety info (shown on the product page only when filled in). */
  product_safety?: {
    manufacturer?: string;
    manufacturer_address?: string;
    eu_responsible_person?: string;
    eu_responsible_address?: string;
  };
  umami_website_id?: string;
  support_email?: string;
  /** The store's own e-mails (lib/emails.ts); absent = the plain ones n8n writes. */
  emails?: { order?: { subject: string; html: string }; signup?: { subject: string; html: string } };
  /** Pre-launch seller identification — replace placeholders before go-live. */
  legal_entity?: {
    business_name?: string;
    address?: string;
    nip?: string;
    regon?: string;
    email?: string;
    phone?: string;
    /** Where consumers send withdrawals / complained goods; may differ from the seller address. */
    returns_address?: string;
  };
  /** Switches for optional legal clauses. */
  legal_flags?: {
    /** Show the pet-products clause in the terms and the pet offer line in the seller info. */
    pet_products?: boolean;
    /** The store sells files to download: adds the digital-content clauses (draft for a lawyer). */
    digital_products?: boolean;
    /** The store sells files only: no parcel delivery, goods return or supplier clauses. */
    digital_only?: boolean;
  };
};

export type Tenant = {
  id: string;
  slug: string;
  domain: string;
  name: string;
  theme_json: TenantTheme;
  status: TenantStatus;
};

export type ProductImage = {
  url: string;
  alt?: string;
  /** Absent = a photo (every entry written before videos). */
  type?: "video";
  /** Still frame of a video, shown before it plays. */
  poster?: string;
};

export type Product = {
  id: string;
  tenant_id: string;
  sku: string;
  title: string;
  description: string | null;
  price_cents: number;
  cj_product_id: string | null;
  images_json: ProductImage[];
  active: boolean;
  /** Absent = physical. A digital product is a file the buyer downloads after paying. */
  kind?: "physical" | "digital";
};

export type CartItem = {
  productId: string;
  qty: number;
};

export type CheckoutItem = {
  productId: string;
  qty: number;
};

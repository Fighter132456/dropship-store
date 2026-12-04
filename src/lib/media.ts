import type { Product, ProductImage } from "@/types/store";

/** Entries of images_json that can be shown; the column is unchecked JSON. */
export function gallery(media: Product["images_json"] | null | undefined): ProductImage[] {
  return Array.isArray(media) ? media.filter((m) => typeof m?.url === "string" && m.url !== "") : [];
}

/** Photos only: what cards, search engines and link previews show. A video is never a product's picture. */
export function photos(product: Pick<Product, "images_json">): ProductImage[] {
  return gallery(product.images_json).filter((m) => m.type !== "video");
}

export function mainPhoto(product: Pick<Product, "images_json">): ProductImage | undefined {
  return photos(product)[0];
}

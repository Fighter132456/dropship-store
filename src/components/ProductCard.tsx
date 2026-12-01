import Link from "next/link";
import type { Product } from "@/types/store";
import { formatPrice } from "@/lib/format";

type ProductCardProps = {
  product: Product;
  primaryColor?: string;
  polish?: boolean;
};

export function ProductCard({ product, primaryColor = "#2563eb", polish = false }: ProductCardProps) {
  const image = product.images_json[0];

  return (
    <Link
      href={`/products/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-[var(--radius,12px)] border border-[var(--card-border,#e2e8f0)] bg-[var(--surface,#fff)] shadow-sm transition hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <div className="aspect-square overflow-hidden bg-slate-100">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image.url}
            alt={image.alt ?? `${product.title} — zdjęcie produktu`}
            loading="lazy"
            className="h-full w-full object-cover transition group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-400">{polish ? "Brak zdjęcia" : "No image"}</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="line-clamp-2 font-semibold text-slate-900">{product.title}</h2>
        <p className="mt-auto text-xl font-bold" style={{ color: primaryColor }}>
          {formatPrice(product.price_cents)}
        </p>
      </div>
    </Link>
  );
}

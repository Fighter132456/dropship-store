import Link from "next/link";
import type { Product, Tenant } from "@/types/store";

type StoreHeroProps = {
  tenant: Tenant;
  heroProduct?: Product;
  homeH1: string;
  primary: string;
};

/** First screen: headline, one true line, one button, a real product photo. Reads only theme tokens. */
export function StoreHero({ tenant, heroProduct, homeH1, primary }: StoreHeroProps) {
  const hero = tenant.theme_json.copy?.hero;
  const image = heroProduct?.images_json[0];
  const accent = tenant.theme_json.colors?.accent;

  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16">
      <div>
        {hero?.eyebrow ? (
          <p
            className="mb-3 text-sm font-bold uppercase tracking-widest"
            style={{ color: accent ?? primary }}
          >
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 className="text-balance text-4xl font-semibold leading-tight sm:text-5xl">
          {hero?.headline ?? homeH1}
        </h1>
        {hero?.subheadline ? (
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-[var(--muted,#475569)]">
            {hero.subheadline}
          </p>
        ) : null}
        <Link
          href="#products"
          className="mt-8 inline-flex min-h-12 items-center rounded-[var(--radius,8px)] px-8 text-base font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ backgroundColor: primary }}
        >
          {hero?.cta_primary ?? "Zobacz produkty"}
        </Link>
      </div>
      {image ? (
        <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius,12px)] bg-[var(--surface,#fff)] md:aspect-square">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.url}
            alt={image.alt ?? heroProduct?.title ?? tenant.name}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
    </section>
  );
}

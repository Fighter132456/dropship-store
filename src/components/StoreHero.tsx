import Link from "next/link";
import { mainPhoto } from "@/lib/media";
import type { Product, Tenant } from "@/types/store";

type StoreHeroProps = {
  tenant: Tenant;
  heroProduct?: Product;
  homeH1: string;
  primary: string;
  /** Products for the "center" variant (row of photos). */
  products?: Product[];
};

/** First screen: headline, one true line, one button, a real product photo. Reads only theme tokens. */
export function StoreHero({ tenant, heroProduct, homeH1, primary, products }: StoreHeroProps) {
  const hero = tenant.theme_json.copy?.hero;
  const image = heroProduct && mainPhoto(heroProduct);
  const accent = tenant.theme_json.colors?.accent;
  const variant = tenant.theme_json.layout?.hero;

  if (variant === "photo" || variant === "center") {
    const headline = hero?.headline ?? homeH1;
    const text = (centered: boolean) => (
      <>
        {hero?.eyebrow ? (
          <p className="mb-3 text-sm font-bold uppercase tracking-widest" style={{ color: accent ?? primary }}>
            {hero.eyebrow}
          </p>
        ) : null}
        <h1 className="text-balance text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl">{headline}</h1>
        {hero?.subheadline ? (
          <p
            className={`mt-4 text-base leading-relaxed text-[var(--muted,#475569)] sm:text-lg ${centered ? "mx-auto max-w-2xl" : ""}`}
          >
            {hero.subheadline}
          </p>
        ) : null}
        <Link
          href="#products"
          className="mt-6 inline-flex min-h-12 items-center rounded-[var(--radius,8px)] px-8 text-base font-semibold text-white transition hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2"
          style={{ backgroundColor: primary }}
        >
          {hero?.cta_primary ?? "Zobacz produkty"}
        </Link>
      </>
    );

    if (variant === "photo") {
      return (
        <section className="relative mx-auto w-full max-w-[1600px] overflow-hidden">
          {image ? (
            <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--surface,#fff)] md:absolute md:inset-0 md:aspect-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.url}
                alt={image.alt ?? heroProduct?.title ?? tenant.name}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <div className="relative mx-auto flex w-full max-w-6xl px-4 pb-6 md:min-h-[34rem] md:items-center md:py-16">
            <div
              className={`w-full rounded-[var(--radius,12px)] bg-[var(--surface,#fff)] p-6 shadow-sm md:max-w-lg md:p-10 ${image ? "-mt-8 md:mt-0" : "mt-6"}`}
            >
              {text(false)}
            </div>
          </div>
        </section>
      );
    }

    const row = (products?.length ? products : heroProduct ? [heroProduct] : [])
      .filter((p) => mainPhoto(p))
      .slice(0, 3);
    return (
      <section className="mx-auto w-full max-w-6xl px-4 py-10 text-center md:py-16">
        <div className="mx-auto max-w-3xl">{text(true)}</div>
        {row.length ? (
          <ul className="mt-10 grid grid-cols-3 gap-3 md:gap-6">
            {row.map((p) => (
              <li
                key={p.id}
                className="aspect-square overflow-hidden rounded-[var(--radius,12px)] bg-[var(--surface,#fff)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mainPhoto(p)!.url}
                  alt={mainPhoto(p)!.alt ?? p.title}
                  className="h-full w-full object-cover"
                />
              </li>
            ))}
          </ul>
        ) : null}
      </section>
    );
  }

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

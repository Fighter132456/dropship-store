"use client";

import { useRef, useState, type SyntheticEvent } from "react";
import { gallery } from "@/lib/media";
import type { ProductImage } from "@/types/store";

type ProductGalleryProps = {
  media: ProductImage[];
  title: string;
  polish?: boolean;
  /** Classes of one slide: the store decides the shape of its photos. */
  slideClassName?: string;
};

/** All of a product's photos and videos: swiped on a phone (CSS scroll snap, works without JavaScript), thumbnails below. */
export function ProductGallery({
  media,
  title,
  polish = false,
  slideClassName = "aspect-[4/3] md:aspect-square rounded-[var(--radius,12px)] bg-[var(--surface,#f1f5f9)]",
}: ProductGalleryProps) {
  const items = gallery(media);
  const strip = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [ratios, setRatios] = useState<Record<string, number>>({});

  /** The frame takes the proportions of its photo: no empty bars at the sides, nothing cropped. */
  function measure(url: string, img: HTMLImageElement | null) {
    if (!img?.complete || !img.naturalWidth || !img.naturalHeight) return;
    const ratio = Math.round((img.naturalWidth / img.naturalHeight) * 1000) / 1000;
    setRatios((prev) => (prev[url] === ratio ? prev : { ...prev, [url]: ratio }));
  }

  function onScroll() {
    const el = strip.current;
    if (!el?.clientWidth) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index === active) return;
    setActive(index);
    el.querySelectorAll("video").forEach((video) => video.pause());
  }

  function show(index: number) {
    const el = strip.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: index * el.clientWidth, behavior: still ? "auto" : "smooth" });
  }

  const label = (index: number) => {
    const kind = items[index].type === "video" ? "Film" : polish ? "Zdjęcie" : "Photo";
    return `${kind} ${index + 1} ${polish ? "z" : "of"} ${items.length}`;
  };

  if (items.length === 0) return <div className={slideClassName} />;

  return (
    <div className="flex min-w-0 flex-col gap-3 max-md:mb-3">
      <div
        ref={strip}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div key={item.url} className="flex w-full shrink-0 snap-center justify-center">
            <div
              className={`overflow-hidden ${slideClassName}`}
              style={
                ratios[item.url] && item.type !== "video"
                  ? { aspectRatio: ratios[item.url], width: "auto", maxWidth: "100%" }
                  : undefined
              }
            >
            {item.type === "video" ? (
              <video
                src={item.url}
                poster={item.poster}
                controls
                playsInline
                preload={item.poster ? "none" : "metadata"}
                aria-label={item.alt ?? `${title}: ${label(index)}`}
                className="h-full w-full object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.url}
                alt={item.alt ?? `${title} — ${label(index).toLowerCase()}`}
                loading={index === 0 ? "eager" : "lazy"}
                ref={(img) => measure(item.url, img)}
                onLoad={(e: SyntheticEvent<HTMLImageElement>) => measure(item.url, e.currentTarget)}
                className="h-full w-full object-contain"
              />
            )}
            </div>
          </div>
        ))}
      </div>
      {items.length > 1 ? (
        <ul className="flex gap-2 overflow-x-auto p-1">
          {items.map((item, index) => {
            const still = item.type === "video" ? item.poster : item.url;
            return (
              <li key={item.url} className="shrink-0">
                <button
                  type="button"
                  onClick={() => show(index)}
                  aria-label={label(index)}
                  aria-current={index === active || undefined}
                  className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-[var(--radius,8px)] bg-[var(--surface,#f1f5f9)] opacity-60 outline-offset-2 transition-opacity aria-[current]:opacity-100 aria-[current]:outline-2 aria-[current]:outline-current"
                >
                  {still ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={still} alt="" loading="lazy" className="h-full w-full object-cover" />
                  ) : null}
                  {item.type === "video" ? (
                    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" className="absolute">
                      <circle cx="12" cy="12" r="11" fill="#000000b3" />
                      <path d="M9.5 7.5v9l7-4.5z" fill="#fff" />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import type { TenantTheme } from "@/types/store";

/**
 * A free-licence stock film that sets a mood on a home page (theme_json.mood_video, written by the runner after the owner's pick). Never a product
 * picture. Without JavaScript or with reduced motion it stays on its first frame, with controls.
 */
export function MoodVideo({ video, polish }: { video: TenantTheme["mood_video"]; polish: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  // plays only while on screen, so a visitor who never scrolls to it downloads nothing
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // a film the visitor paused stays paused when it comes back on screen
    let onScreen = false;
    let pausedByVisitor = false;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          onScreen = true;
          if (!pausedByVisitor) v.play().catch(() => undefined);
        } else if (onScreen) {
          onScreen = false;
          pausedByVisitor = v.paused;
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  // theme data is unchecked JSON: only https addresses are played or linked
  const https = (v: unknown) => (typeof v === "string" && v.startsWith("https://") ? v : undefined);
  const src = https(video?.url);
  if (!src) return null;
  const source = https(video?.source_url);
  const credit = `${polish ? "Ujęcie nastrojowe" : "Mood footage"}: ${String(video?.credit ?? "")}`;
  return (
    <figure className="mx-auto w-full max-w-5xl px-4 py-10">
      <video ref={ref} src={src} poster={https(video?.poster)} muted loop playsInline controls preload={https(video?.poster) ? "none" : "metadata"} className="aspect-video w-full rounded-2xl object-cover" />
      <figcaption className="mt-2 text-sm opacity-80">
        {source ? (
          <a href={source} rel="nofollow noopener" target="_blank" className="underline">
            {credit}
          </a>
        ) : (
          credit
        )}
      </figcaption>
    </figure>
  );
}

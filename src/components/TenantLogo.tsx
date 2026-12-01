"use client";

import { useEffect, useRef, useState } from "react";

type TenantLogoProps = {
  src?: string;
  name: string;
  color: string;
};

/** Tenant logo from theme_json; falls back to the store name as text if missing or broken. */
export function TenantLogo({ src, name, color }: TenantLogoProps) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // The error event can fire before hydration attaches onError.
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, [src]);

  if (!src || failed) {
    return (
      <span
        className="text-2xl font-bold"
        style={{ color, fontFamily: "var(--font-heading, inherit)" }}
      >
        {name}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={name.trim() || "Store logo"}
      height={48}
      className="h-10 w-auto max-w-[min(200px,70vw)]"
      onError={() => setFailed(true)}
    />
  );
}

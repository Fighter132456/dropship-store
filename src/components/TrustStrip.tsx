import type { ReactNode } from "react";
import type { TenantTrustItem } from "@/types/store";

type TrustStripProps = {
  items: TenantTrustItem[];
  primary: string;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** 24px line icons, keyed by trust item id. */
const ICONS: Record<string, ReactNode> = {
  delivery: (
    <>
      <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" {...stroke} />
      <circle cx="7" cy="17.5" r="1.8" {...stroke} />
      <circle cx="17" cy="17.5" r="1.8" {...stroke} />
    </>
  ),
  returns: <path d="M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4" {...stroke} />,
  payment: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="2" {...stroke} />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" {...stroke} />
    </>
  ),
  contact: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" {...stroke} />
      <path d="m3.5 7.5 8.5 6 8.5-6" {...stroke} />
    </>
  ),
};

export function TrustStrip({ items, primary }: TrustStripProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-label="Zakupy w sklepie"
      className="border-y border-black/5 bg-[var(--surface,#fff)]"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-5 lg:grid-cols-4">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <svg
              viewBox="0 0 24 24"
              width="24"
              height="24"
              aria-hidden="true"
              className="shrink-0"
              style={{ color: primary }}
            >
              {ICONS[item.id] ?? ICONS.delivery}
            </svg>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-tight">{item.label}</p>
              <p className="text-sm leading-tight text-[var(--muted,#475569)]">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

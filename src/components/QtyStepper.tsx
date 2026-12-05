"use client";

import { MAX_QTY } from "@/lib/cart-store";

type QtyStepperProps = {
  value: number;
  onChange: (qty: number) => void;
  polish?: boolean;
  /** What is counted, for screen readers (the product's name in the cart). */
  label?: string;
};

const BUTTON = "h-11 w-11 text-xl leading-none aria-disabled:opacity-35";

/** Minus, number, plus. Draws with the text colour around it, so it sits in any store's look. */
export function QtyStepper({ value, onChange, polish = false, label }: QtyStepperProps) {
  const what = label ? `: ${label}` : "";
  return (
    <div role="group" aria-label={`${polish ? "Liczba sztuk" : "Quantity"}${what}`} className="inline-flex items-center rounded-[var(--radius,8px)] border border-current/30">
      <button type="button" className={BUTTON} aria-disabled={value <= 1} onClick={() => value > 1 && onChange(value - 1)} aria-label={`${polish ? "Mniej" : "Fewer"}${what}`}>
        −
      </button>
      <output className="min-w-8 text-center font-semibold tabular-nums">{value}</output>
      <button type="button" className={BUTTON} aria-disabled={value >= MAX_QTY} onClick={() => value < MAX_QTY && onChange(value + 1)} aria-label={`${polish ? "Więcej" : "More"}${what}`}>
        +
      </button>
    </div>
  );
}

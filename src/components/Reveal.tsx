"use client";

import { animate, inView } from "motion";
import { useEffect, useRef, type ReactNode } from "react";

type RevealProps = { children: ReactNode; className?: string; delay?: number };

/**
 * Fades a block up when it is scrolled to. The server sends it visible: it is hidden only by this script, only below the
 * first screen, and never when the visitor asked for reduced motion. Without JavaScript nothing is ever hidden.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.style.opacity = "0";
    const stop = inView(el, () => {
      animate(el, { opacity: [0, 1], y: [24, 0] }, { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] });
    });
    return () => {
      stop();
      el.style.opacity = "";
    };
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

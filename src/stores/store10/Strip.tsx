"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./store10.module.css";

/** The sideways strip of panels with visible previous / next buttons (they disable at the ends). */
export function Strip({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 });
  }, []);

  useEffect(() => {
    measure();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [measure]);

  const go = (dir: 1 | -1) => {
    const el = ref.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (first.offsetWidth + 12), behavior: reduce ? "auto" : "smooth" });
  };

  const single = edge.start && edge.end;
  return (
    <div className={styles.stripWrap}>
      <div ref={ref} className={styles.strip} onScroll={measure} role="region" aria-label="Narzędzia" tabIndex={0}>
        {children}
      </div>
      {single ? null : (
        <div className={styles.arrows}>
          <button type="button" className={styles.arrow} onClick={() => go(-1)} disabled={edge.start} aria-label="Poprzednie narzędzie">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
              <path d="M12 4L6 10l6 6" />
            </svg>
          </button>
          <button type="button" className={styles.arrow} onClick={() => go(1)} disabled={edge.end} aria-label="Następne narzędzie">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
              <path d="M8 4l6 6-6 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}

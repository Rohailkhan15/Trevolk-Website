"use client";

import { useEffect, useRef } from "react";
import { animate, inView } from "motion";

/*
 * Counts up to `value` once the number scrolls into view.
 * The server renders the final value, so it reads correctly without JS,
 * for search engines, and with reduced motion. An invisible copy of the
 * final value holds the width, so the count never nudges the layout.
 */
export default function StatCounter({ value, prefix = "", suffix = "", duration = 0.5 }) {
  const numRef = useRef(null);

  useEffect(() => {
    const el = numRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen when the page loads (say, a reload halfway down): leave the final value alone.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;

    el.textContent = "0";
    let controls;
    const stop = inView(
      el,
      () => {
        controls = animate(0, value, {
          duration,
          ease: [0.2, 0.7, 0.2, 1],
          onUpdate: (v) => {
            el.textContent = String(Math.round(v));
          },
        });
        stop();
      },
      { amount: 0.6 }
    );

    return () => {
      stop();
      controls?.stop();
      el.textContent = String(value);
    };
  }, [value, duration]);

  return (
    <span className="tabular-nums">
      {prefix}
      <span className="inline-grid">
        <span className="invisible col-start-1 row-start-1" aria-hidden="true">{value}</span>
        <span ref={numRef} className="col-start-1 row-start-1 text-right">{value}</span>
      </span>
      {suffix}
    </span>
  );
}

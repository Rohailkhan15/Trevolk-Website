"use client";

import { useEffect } from "react";

/*
 * Pointer light for cards. One listener on the document finds the card under
 * the pointer and writes the pointer position into --mx / --my, which the
 * card's CSS uses for its wash, dot pattern or glow (.card-lift, .card-navy).
 * Fine pointers only, batched to one write per frame.
 */
const SELECTOR = ".card-lift, .card-navy";

export default function Spotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let last = null;

    const onMove = (e) => {
      last = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const card = last.target instanceof Element ? last.target.closest(SELECTOR) : null;
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${last.clientX - r.left}px`);
        card.style.setProperty("--my", `${last.clientY - r.top}px`);
      });
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}

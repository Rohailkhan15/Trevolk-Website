"use client";

import { useEffect, useRef } from "react";
import { animate, inView, stagger } from "motion";

/*
 * Fades and lifts its direct children as they scroll into view.
 * Children that arrive in the same moment (a row on desktop) stagger
 * one after the other; a single card arriving alone (a phone, one
 * column) comes in straight away instead of waiting its turn.
 *
 * Opacity and transform only, so nothing reflows. Children are only
 * hidden while scripts run (see .stagger-in in globals.css), and the
 * whole thing is skipped for people who prefer reduced motion.
 */
export default function StaggerIn({
  as: Tag = "div",
  items = ":scope > *",
  step = 0.08,
  distance = 24,
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const els = Array.from(root.querySelectorAll(items));
    // Hand each card back to CSS once it is in, so its own hover lift keeps working.
    const show = (list) =>
      list.forEach((el) => {
        el.classList.add("is-in");
        el.style.removeProperty("opacity");
        el.style.removeProperty("transform");
      });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show(els);
      return;
    }

    // Collect everything that enters in one frame, then play it as one staggered batch in DOM order.
    let batch = [];
    let frame = 0;
    const flush = () => {
      frame = 0;
      const list = batch.sort((a, b) => els.indexOf(a) - els.indexOf(b));
      batch = [];
      animate(
        list,
        { opacity: [0, 1], transform: [`translateY(${distance}px)`, "translateY(0px)"] },
        { duration: 0.5, ease: [0.2, 0.7, 0.2, 1], delay: stagger(step) }
      ).then(() => show(list));
    };

    const stop = inView(
      els,
      (el) => {
        batch.push(el);
        if (!frame) frame = requestAnimationFrame(flush);
      },
      { margin: "0px 0px -10% 0px" }
    );

    return () => {
      stop();
      cancelAnimationFrame(frame);
    };
  }, [items, step, distance]);

  return (
    <Tag ref={ref} className={`stagger-in ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

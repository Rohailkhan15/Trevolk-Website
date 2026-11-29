"use client";

import { useEffect, useState } from "react";

/* Tracks which family band is on screen, for the active state. */
function useActiveFamily(ids) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
        // Back above the first band (a fling or tap to the top): light the first link again.
        else if (els[0].getBoundingClientRect().top > 160) setActive(els[0].id);
      },
      { rootMargin: "-160px 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);

  return active;
}

/* One slim row of three links that sticks under the header while you scroll. */
export default function FamilyBar({ families }) {
  const active = useActiveFamily(families.map((f) => f.id));

  return (
    <nav aria-label="Service families" className="family-bar sticky top-20 z-30">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <ul className="family-bar-track">
          {families.map((f) => {
            const on = active === f.id;
            return (
              <li key={f.id} className="flex-1">
                <a href={`#${f.id}`} aria-current={on ? "true" : undefined} className={`family-bar-link ${on ? "is-on" : ""}`}>
                  <span className="family-bar-dot" aria-hidden="true" />
                  <span className="hidden sm:inline">{f.short}</span>
                  <span className="sm:hidden">{f.tiny}</span>
                  <span className="family-bar-count">{f.services.length}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}

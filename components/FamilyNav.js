"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";
import ServiceVisual from "@/components/ServiceVisual";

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
      },
      { rootMargin: "-160px 0px -55% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);

  return active;
}

/* Option A: one slim row of three links that sticks under the header while you scroll. */
export function FamilyBar({ families }) {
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

/* Option B: an index of three tiles under the page title, each with its family's diagram and services. */
export function FamilyTiles({ families }) {
  return (
    <nav aria-label="Service families" className={`grid gap-4 sm:gap-6 ${families.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {families.map((f) => (
        <a key={f.id} href={`#${f.id}`} className="family-tile card card-lift group">
          <span className="card-dots" aria-hidden="true" />
          <div className="family-tile-visual">
            <ServiceVisual name={f.services[0]?.name} />
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-lg text-navy group-hover:text-cobalt transition-colors">{f.title}</h2>
            <span className="card-arrow ml-auto shrink-0" aria-hidden="true">
              <ArrowDown size={18} strokeWidth={2} />
            </span>
          </div>
          <p className="mt-2 text-sm text-slate leading-relaxed">{f.services.map((s) => s.name).join(" · ")}</p>
        </a>
      ))}
    </nav>
  );
}

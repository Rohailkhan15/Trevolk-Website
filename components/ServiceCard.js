"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ServiceVisual from "@/components/ServiceVisual";
import { X, ArrowRight } from "lucide-react";

export default function ServiceCard({ service }) {
  const [isOpen, setIsOpen] = useState(false);

  const keywords = (service.keywords || []).filter(Boolean);

  // Lock body scroll + close on Escape while the modal is open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Card: diagram, name with arrow, three-line description, keywords. Grows with its row so nothing is squeezed. */}
      <div
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsOpen(true);
          }
        }}
        className="card card-lift p-8 group flex flex-col w-full h-full overflow-hidden cursor-pointer [&>*]:shrink-0"
      >
        <span className="card-dots" aria-hidden="true" />

        <div className="mb-6">
          <ServiceVisual name={service.name} />
        </div>
        <div className="mb-3 flex items-start gap-4">
          <h3 className="text-[22px] group-hover:text-cobalt transition-colors line-clamp-3">
            {service.name}
          </h3>
          <span className="card-arrow ml-auto shrink-0" aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2} />
          </span>
        </div>

        {/* Description, three lines on the card; the full text is in the modal */}
        <p className="text-slate leading-relaxed mb-6 line-clamp-3">
          {service.description}
        </p>

        {/* Keywords (niches / examples) — fixed area, extras are clipped */}
        {keywords.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto max-h-16 overflow-hidden">
            {keywords.map((keyword, j) => (
              <span key={j} className="chip">
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Details modal */}
      {/* Rendered on <body> so a transformed card wrapper (scroll reveal) cannot pull it off centre */}
      {isOpen &&
        createPortal(
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={service.name}
          onClick={() => setIsOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-navy/50 animate-fade-in" />

          {/* Modal content */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="card relative z-10 w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 sm:p-10 animate-modal-in"
          >
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close service details"
              className="absolute top-5 right-5 text-slate hover:text-navy transition-colors p-1 rounded-button hover:bg-cloud"
            >
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>

            {/* Header */}
            <span className="eyebrow text-xs">
              SERVICE {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-2xl sm:text-[32px] mt-2 mb-6 pr-8">
              {service.name}
            </h3>

            {/* Full description */}
            <p className="text-slate leading-relaxed whitespace-pre-line mb-8">
              {service.description}
            </p>

            {/* Keywords */}
            {keywords.length > 0 && (
              <div>
                <h4 className="eyebrow mb-3">
                  What&apos;s Included
                </h4>
                <div className="flex flex-wrap gap-2">
                  {keywords.map((keyword, j) => (
                    <span key={j} className="chip">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>,
          document.body
        )}
    </>
  );
}

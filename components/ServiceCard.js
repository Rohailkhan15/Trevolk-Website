"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ArrowRight, Workflow, MessagesSquare, MonitorSmartphone, BarChart3 } from "lucide-react";

// Pick a Lucide icon from the service name, so new Sanity services get one without a code change.
function ServiceIcon({ name = "" }) {
  const props = { size: 22, strokeWidth: 2, "aria-hidden": true };
  if (/chat|support|bot|assistant/i.test(name)) return <MessagesSquare {...props} />;
  if (/web|site|store|shop|landing/i.test(name)) return <MonitorSmartphone {...props} />;
  if (/data|report|analytic/i.test(name)) return <BarChart3 {...props} />;
  return <Workflow {...props} />;
}

export default function ServiceCard({ service, index, tall = false }) {
  const [isOpen, setIsOpen] = useState(false);

  const keywords = (service.keywords || []).filter(Boolean);
  const number = String(index + 1).padStart(2, "0");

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
      {/* Card — fixed height, content clamped so long text never resizes it */}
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
        className={`card card-lift p-8 group flex flex-col w-full overflow-hidden cursor-pointer ${
          tall ? "h-[25.2rem]" : "h-[24rem]"
        }`}
      >
        {/* Pointer-lit dot pattern and a large outlined number behind the content */}
        <span className="card-dots" aria-hidden="true" />
        <span className="ghost-numeral" aria-hidden="true">{number}</span>

        {/* Icon, service number and arrow */}
        <div className="flex items-center gap-4 mb-6">
          <span className="icon-tile icon-tile-ring">
            <ServiceIcon name={service.name} />
          </span>
          <span className="eyebrow text-xs">
            SERVICE {number}
          </span>
          <span className="card-arrow ml-auto" aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2} />
          </span>
        </div>

        {/* Name */}
        <h3 className="text-[22px] mb-3 group-hover:text-cobalt transition-colors line-clamp-2">
          {service.name}
        </h3>

        {/* Description — clamped to keep the card size constant */}
        <p className="text-slate leading-relaxed mb-6 line-clamp-4">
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

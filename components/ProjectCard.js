"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink, ArrowRight } from "lucide-react";

/* Hostname for the preview's address bar: the live site, else a slug of the title. */
function previewUrl(project) {
  if (project.liveLink) {
    try {
      return new URL(project.liveLink).hostname.replace(/^www\./, "");
    } catch {}
  }
  return (project.title || "project").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + ".app";
}

/* A small drawn browser window. The screen inside is abstract, picked from the
   project title: a chat for bots and support, bars for data and reports, and
   a landing page for everything else. Nothing in it claims a real result. */
function BrowserPreview({ project }) {
  const title = project.title || "";
  const kind = /chat|bot|support|agent/i.test(title) ? "chat" : /data|analytic|report|dashboard/i.test(title) ? "chart" : "site";

  return (
    <div className="bp mb-6" aria-hidden="true">
      <div className="bp-bar">
        <span className="bp-dot" />
        <span className="bp-dot" />
        <span className="bp-dot" />
        <span className="bp-url">{previewUrl(project)}</span>
      </div>
      <div className="bp-screen">
        {kind === "chat" && (
          <div className="flex h-full flex-col justify-end gap-2">
            <div className="bp-bubble w-[55%]" />
            <div className="bp-bubble bp-bubble--out w-[48%]" />
            <div className="bp-typing self-start">
              {[0, 1, 2].map((i) => <span key={i} style={{ "--i": i }} />)}
            </div>
          </div>
        )}
        {kind === "chart" && (
          <>
            <div className="bp-line bp-line--strong mb-4 w-24" />
            <div className="bp-bars w-[55%]">
              {[38, 56, 44, 70, 92, 64].map((h, i) => <span key={i} style={{ "--h": `${h}%`, "--i": i }} />)}
            </div>
            <div className="bp-float">
              <div className="bp-line mb-2 w-3/4" />
              <div className="bp-line w-1/2" />
            </div>
          </>
        )}
        {kind === "site" && (
          <>
            <div className="bp-line bp-line--strong mb-3 w-[46%]" />
            <div className="bp-line mb-2 w-[40%]" />
            <div className="bp-line mb-4 w-[30%]" />
            <div className="bp-pill" />
            <div className="bp-float">
              <div className="mb-2 h-6 rounded bg-blue-tint" />
              <div className="bp-line w-2/3" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index, tall = false }) {
  const [isOpen, setIsOpen] = useState(false);

  const techStack = (project.techStack || []).filter(Boolean);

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
      {/* Card: same minimum height for all, grows with its row so nothing is squeezed or clipped. Tech stack lives in the modal. */}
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
        className={`card card-lift p-8 group flex flex-col w-full h-full overflow-hidden cursor-pointer [&>*]:shrink-0 ${
          tall ? "min-h-[32rem]" : "min-h-[31rem]"
        }`}
      >
        <span className="card-dots" aria-hidden="true" />

        <BrowserPreview project={project} />

        {/* Project number badge */}
        <div className="flex items-center gap-3 mb-5">
          <span className="eyebrow text-xs">
            PROJECT {String(index + 1).padStart(2, "0")}
          </span>
          <span className="card-arrow ml-auto" aria-hidden="true">
            <ArrowRight size={18} strokeWidth={2} />
          </span>
        </div>

        {/* Title */}
        <h3 className="text-[22px] mb-3 group-hover:text-cobalt transition-colors line-clamp-3">
          {project.title}
        </h3>

        {/* Description — clamped to keep the card size constant */}
        <p className="text-slate leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        {/* Action button */}
        {project.liveLink && (
          <div className="flex gap-3 mt-auto pt-2">
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-primary flex-1 justify-center inline-flex items-center gap-2 whitespace-nowrap px-4 py-3"
            >
              <ExternalLink size={20} strokeWidth={2} aria-hidden="true" />
              Live Site
            </a>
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
          aria-label={project.title}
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
              aria-label="Close project details"
              className="absolute top-5 right-5 text-slate hover:text-navy transition-colors p-1 rounded-button hover:bg-cloud"
            >
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>

            {/* Header */}
            <span className="eyebrow text-xs">
              PROJECT {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-2xl sm:text-[32px] mt-2 mb-6 pr-8">
              {project.title}
            </h3>

            {/* Full description */}
            <p className="text-slate leading-relaxed whitespace-pre-line mb-8">
              {project.description}
            </p>

            {/* Tech stack */}
            {techStack.length > 0 && (
              <div className="mb-8">
                <h4 className="eyebrow mb-3">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((tech, j) => (
                    <span key={j} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Link */}
            {project.liveLink && (
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3"
                >
                  <ExternalLink size={20} strokeWidth={2} aria-hidden="true" />
                  Live Site
                </a>
              </div>
            )}
          </div>
        </div>,
          document.body
        )}
    </>
  );
}

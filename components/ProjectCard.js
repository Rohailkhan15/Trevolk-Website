"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, ExternalLink, ArrowRight } from "lucide-react";

function GitHubIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

/* Hostname for the preview's address bar: the live site, else the repo, else a slug of the title. */
function previewUrl(project) {
  for (const link of [project.liveLink, project.githubLink]) {
    if (!link) continue;
    try {
      const u = new URL(link);
      return (u.hostname + (u.hostname === "github.com" ? u.pathname : "")).replace(/^www\./, "").replace(/\/$/, "");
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
          tall ? "h-[32rem]" : "h-[31rem]"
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
        <h3 className="text-[22px] mb-3 group-hover:text-cobalt transition-colors line-clamp-2">
          {project.title}
        </h3>

        {/* Description — clamped to keep the card size constant */}
        <p className="text-slate leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack tags — fixed area, extras are clipped */}
        {techStack.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6 max-h-16 overflow-hidden">
            {techStack.map((tech, j) => (
              <span key={j} className="chip">
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3 mt-auto pt-2">
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-secondary flex-1 justify-center inline-flex items-center gap-2 px-5 py-3"
            >
              <GitHubIcon />
              GitHub
            </a>
          )}
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="btn-primary flex-1 justify-center inline-flex items-center gap-2 px-5 py-3"
            >
              <ExternalLink size={20} strokeWidth={2} aria-hidden="true" />
              Live Site
            </a>
          )}
        </div>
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

            {/* Links */}
            <div className="flex flex-wrap gap-3">
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
                >
                  <GitHubIcon />
                  GitHub
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3"
                >
                  <ExternalLink size={20} strokeWidth={2} aria-hidden="true" />
                  Live Site
                </a>
              )}
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}

import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { client, projectsQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";

// Re-fetch from Sanity at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

export const metadata = {
  title: "Projects — Trevolk",
  description:
    "Explore the projects built by Trevolk — from modern web applications to AI-powered automation systems.",
};

async function getAllProjects() {
  try {
    const projects = await client.fetch(projectsQuery);
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

/* ─── Empty State ─── */

function EmptyState() {
  return (
    <div className="card p-16 text-center max-w-lg mx-auto">
      <div className="flex justify-center mb-6">
        <span className="icon-tile"><FolderOpen size={24} strokeWidth={2} aria-hidden="true" /></span>
      </div>
      <h2 className="text-[22px] mb-3">No Projects Yet</h2>
      <p className="text-slate leading-relaxed mb-8">
        We&apos;re working on exciting projects behind the scenes. Check back soon!
      </p>
      <Link
        href="/"
        className="btn-primary inline-flex items-center gap-2 px-6 py-3"
      >
        <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
        Back to Home
      </Link>
    </div>
  );
}

/* ─── Projects Page ─── */

export default async function ProjectsPage() {
  const projects = await getAllProjects();

  return (
    <section className="relative min-h-screen bg-cream">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 pt-32 pb-24">
        {/* Back link */}
        <Link
          href="/"
          className="text-link text-sm mb-8 group"
        >
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        {/* Page header */}
        <div className="text-center mb-16">
          <span className="eyebrow">
            Our Work
          </span>
          <h1 className="text-[32px] sm:text-5xl mt-3 mb-4">
            All <span className="highlight">Projects</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Everything we&apos;ve built — from client solutions to internal tools. Each project reflects our commitment to quality and innovation.
          </p>
        </div>

        {/* Projects grid */}
        {projects.length > 0 ? (
          <>
            {/* Count badge */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-sm text-slate">
                Showing{" "}
                <span className="text-navy font-semibold">{projects.length}</span>{" "}
                {projects.length === 1 ? "project" : "projects"}
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <ProjectCard key={i} project={project} index={i} tall />
              ))}
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  );
}
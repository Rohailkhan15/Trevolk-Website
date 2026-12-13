import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/structuredData";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { client, projectsQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";

// Re-fetch from Sanity at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

const pageTitle = "Portfolio: AI Automations and Websites We Built — Trevolk";
const pageDescription =
  "Projects built by Trevolk: AI automations, AI agents, and websites, with links to the live versions.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/portfolio" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/portfolio",
    title: pageTitle,
    description: pageDescription,
    // A page-level openGraph replaces the root one, so point back at the shared card.
    images: ["/opengraph-image"],
  },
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
      <h2 className="text-[22px] mb-3">Nothing here yet</h2>
      <p className="text-slate leading-relaxed mb-8">
        New projects are on the way. Message us on WhatsApp and we&apos;ll show you a live demo in the meantime.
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

/* ─── Portfolio Page ─── */

export default async function PortfolioPage() {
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
            Our <span className="highlight">Portfolio</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Client work and our own tools. Open any project to see the stack and the links.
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, i) => (
                <ProjectCard key={i} project={project} index={i} tall />
              ))}
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </div>
      <JsonLd data={breadcrumb("Portfolio", "/portfolio")} />
    </section>
  );
}
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { client, featuredProjectsQuery, featuredServicesQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";

// Re-fetch featured Sanity content at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

async function getFeaturedProjects() {
  try {
    const projects = await client.fetch(featuredProjectsQuery);
    return projects;
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
}

async function getFeaturedServices() {
  try {
    const services = await client.fetch(featuredServicesQuery);
    return services;
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

/* ─── Hero Section ─── */

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream">
      {/* Node-and-line motif */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="node-line hidden sm:block top-[24%] left-[8%] w-32 rotate-[-24deg]" />
        <div className="node-line node-line--amber hidden sm:block top-[34%] right-[10%] w-40 rotate-[18deg]" />
        <div className="node-line hidden sm:block bottom-[22%] left-[14%] w-24 rotate-[20deg]" />
      </div>

      <div className="relative z-10 max-w-[1120px] mx-auto px-6 text-center mt-28">
        {/* Main headline */}
        <h1 className="animate-fade-in-up delay-100 text-[32px] sm:text-5xl tracking-tight mb-6" style={{ opacity: 0 }}>
          We build AI automations that take{" "}
          <span className="highlight">repetitive work</span> off your plate
        </h1>

        {/* Sub-line */}
        <p className="animate-fade-in-up delay-200 max-w-2xl mx-auto text-lg text-slate leading-relaxed mb-10" style={{ opacity: 0 }}>
          For businesses, creators, and solopreneurs worldwide. You tell us the task you keep doing by hand. We build the automation, and the website around it if you need one.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <Link
            href="/services"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            See our services
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-4"
          >
            <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
            Talk to us on WhatsApp
          </a>
        </div>

        {/* Proof points, no invented numbers (Brand Book v1.1). Swap in a real result once a client case study exists. */}
        <ul className="animate-fade-in-up delay-300 mt-16 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto" style={{ opacity: 0 }}>
          {[
            { title: "Working demos", label: "See it run before you commit." },
            { title: "A clear process", label: "You always know what happens next." },
            { title: "Plain answers", label: "Including what a bot can't do." },
          ].map((point) => (
            <li key={point.title} className="text-center">
              <div className="font-heading text-lg font-bold text-navy">{point.title}</div>
              <div className="text-sm text-slate mt-1">{point.label}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2" aria-hidden="true">
        <span className="text-xs text-slate tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-border" />
      </div>
    </section>
  );
}

/* ─── Services Section ─── */

function ServicesSection({ services }) {
  return (
    <section id="services" className="relative py-16 sm:py-24 px-6 bg-white">
      <div className="max-w-[1120px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="eyebrow">What We Do</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-4">
            Automations first, <span className="highlight">websites too</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate text-lg">
            We take the repetitive jobs off your team, so they can focus on the work only they can do.
          </p>
        </div>

        {/* Service cards */}
        {services.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {services.map((service, i) => (
              <ServiceCard key={i} service={service} index={i} />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center mb-12">
            <p className="text-slate text-lg">Our service list is being updated. Message us on WhatsApp and we&apos;ll walk you through it.</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/services"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            See all services
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Projects Section ─── */

function FeaturedProjectsSection({ projects }) {
  return (
    <section id="featured-projects" className="relative py-16 sm:py-24 px-6 bg-cream">
      <div className="max-w-[1120px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="eyebrow">What We Have Built</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-4">
            Proof over <span className="highlight">promises</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Things we&apos;ve built that you can open and try, not just read about.
          </p>
        </div>

        {/* Project cards */}
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {projects.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} tall />
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center mb-12">
            <p className="text-slate text-lg">New projects are on the way. Ask us for a live demo in the meantime.</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/projects"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            See all projects
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works Section ─── */

const steps = [
  {
    title: "Tell us the task",
    body: "A short call about the work that eats your week. No forms, no jargon.",
  },
  {
    title: "We build and test it",
    body: "Around your real workflow. You see a working demo before it goes live.",
  },
  {
    title: "It runs, we stay close",
    body: "We support you after launch, fix what needs fixing, and explain every change.",
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 px-6 bg-white">
      <div className="max-w-[1120px] mx-auto">
        <div className="text-center mb-16">
          <span className="eyebrow">How It Works</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-4">
            Three steps, <span className="highlight">no surprises</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Most projects go from first call to live in 1 to 2 weeks.
          </p>
        </div>

        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="card p-8">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-tint text-xs font-medium text-cobalt mb-5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-[22px] mb-2">{step.title}</h3>
              <p className="text-slate leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── CTA Section ─── */

function CTASection() {
  return (
    <section id="cta" className="relative py-16 sm:py-24 px-6 bg-navy">
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-[28px] sm:text-[32px] text-white mb-6">
          Got a task you&apos;re <span className="highlight-on-navy">tired of doing</span>?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
          Tell us about it. We&apos;ll tell you honestly whether an automation can take it off your plate, and how we&apos;d build it.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber inline-flex items-center gap-2 px-8 py-4"
          >
            <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
            Message us on WhatsApp
          </a>
          <a
            href="mailto:trevolk.official@gmail.com"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-4"
          >
            Email us
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */

export default async function Home() {
  const projects = await getFeaturedProjects();
  const services = await getFeaturedServices();

  return (
    <>
      <HeroSection />
      <ServicesSection services={services} />
      <FeaturedProjectsSection projects={projects} />
      <HowItWorksSection />
      <CTASection />
    </>
  );
}

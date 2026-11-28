import Image from "next/image";
import Link from "next/link";
import { client, featuredProjectsQuery, featuredServicesQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";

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

/* ─── Icon Components ─── */

function ArrowRightIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

/* ─── Hero Section ─── */

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-neon-blue/5 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-neon-purple/5 rounded-full blur-[120px] animate-float delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-magenta/3 rounded-full blur-[200px]" />

      {/* Circuit lines decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-0 w-32 h-px bg-gradient-to-r from-transparent via-neon-blue/20 to-transparent" />
        <div className="absolute top-[40%] right-0 w-48 h-px bg-gradient-to-l from-transparent via-neon-purple/20 to-transparent" />
        <div className="absolute bottom-[30%] left-0 w-64 h-px bg-gradient-to-r from-transparent via-neon-magenta/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-28">
        {/* Main headline */}
        <h1 className="animate-fade-in-up delay-100 text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight mb-6" style={{ opacity: 0 }}>
          We build AI automations that take{" "}
          <span className="gradient-text">repetitive work</span> off your plate
        </h1>

        {/* Sub-line */}
        <p className="animate-fade-in-up delay-200 max-w-2xl mx-auto text-lg sm:text-xl text-zinc-400 leading-relaxed mb-10" style={{ opacity: 0 }}>
          For businesses, creators, and solopreneurs worldwide. You tell us the task you keep doing by hand. We build the automation, and the website around it if you need one.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <Link
            href="/services"
            className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base"
          >
            See what we build
            <ArrowRightIcon />
          </Link>
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-full text-neon-blue font-semibold text-base"
          >
            <WhatsAppIcon />
            Talk to us on WhatsApp
          </a>
        </div>

        {/* Proof points, no invented numbers (Brand Book v1.1). Swap in a real result once a client case study exists. */}
        <ul className="animate-fade-in-up delay-500 mt-20 grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto" style={{ opacity: 0 }}>
          {[
            { title: "Working demos", label: "See it run before you commit." },
            { title: "A clear process", label: "You always know what happens next." },
            { title: "Plain answers", label: "Including what a bot can't do." },
          ].map((point) => (
            <li key={point.title} className="text-center">
              <div className="text-base sm:text-lg font-bold text-white">{point.title}</div>
              <div className="text-sm text-zinc-500 mt-1">{point.label}</div>
            </li>
          ))}
        </ul>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-glow-pulse">
        <span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-neon-blue/40 to-transparent" />
      </div>
    </section>
  );
}

/* ─── Services Section ─── */

function ServicesSection({ services }) {
  return (
    <section id="services" className="relative py-28 px-6 section-glow">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-neon-blue tracking-widest uppercase">What We Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Automations first, <span className="gradient-text">websites too</span>
          </h2>
          <p className="max-w-xl mx-auto text-zinc-400 text-lg">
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
          <div className="glass-card rounded-2xl p-12 text-center mb-12">
            <p className="text-zinc-400 text-lg">Our service list is being updated. Message us on WhatsApp and we&apos;ll walk you through it.</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/services"
            className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-full text-neon-blue font-semibold text-base"
          >
            See all services
            <ArrowRightIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Featured Projects Section ─── */

function FeaturedProjectsSection({ projects }) {
  return (
    <section id="featured-projects" className="relative py-28 px-6 section-glow">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-neon-blue tracking-widest uppercase">Our Work</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Proof over <span className="gradient-text">promises</span>
          </h2>
          <p className="max-w-xl mx-auto text-zinc-400 text-lg">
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
          <div className="glass-card rounded-2xl p-12 text-center mb-12">
            <p className="text-zinc-400 text-lg">New projects are on the way. Ask us for a live demo in the meantime.</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/projects"
            className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-full text-neon-blue font-semibold text-base"
          >
            See all projects
            <ArrowRightIcon />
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
    body: "We watch how it does, fix what needs fixing, and explain every change.",
  },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-28 px-6 section-glow">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-neon-blue tracking-widest uppercase">How It Works</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Three steps, <span className="gradient-text">no surprises</span>
          </h2>
          <p className="max-w-xl mx-auto text-zinc-400 text-lg">
            Here&apos;s how a project with us usually goes.
          </p>
        </div>

        <ol className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="glass-card rounded-2xl p-8">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-neon-blue/20 bg-neon-blue/5 text-[0.7rem] font-mono text-neon-blue/70 mb-5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{step.body}</p>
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
    <section id="cta" className="relative py-28 px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-neon-blue/5 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[300px] h-[300px] bg-neon-purple/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
          Got a task you&apos;re <span className="gradient-text">tired of doing</span>?
        </h2>
        <p className="text-zinc-400 text-lg mb-10 max-w-xl mx-auto">
          Tell us about it. We&apos;ll tell you honestly whether an automation can take it off your plate, and how we&apos;d build it.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold text-base"
          >
            <WhatsAppIcon />
            Message us on WhatsApp
          </a>
          <a
            href="mailto:trevolk.official@gmail.com"
            className="btn-outline inline-flex items-center gap-2 px-8 py-4 rounded-full text-neon-blue font-semibold text-base"
          >
            Email us
            <ArrowRightIcon />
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

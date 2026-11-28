import Link from "next/link";
import { ArrowRight, MessageCircle, Plus } from "lucide-react";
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
          We Build{" "}
          <span className="highlight">Digital Solutions</span>
          <br />
          That Drive Growth
        </h1>

        {/* Sub-line */}
        <p className="animate-fade-in-up delay-200 max-w-2xl mx-auto text-lg text-slate leading-relaxed mb-10" style={{ opacity: 0 }}>
          Trevolk is a tech startup specializing in modern web development and AI-powered automations. We transform ideas into powerful, scalable digital products.
        </p>

        {/* CTA buttons */}
        <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row items-center justify-center gap-4" style={{ opacity: 0 }}>
          <Link
            href="/services"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            View Our Services
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-4"
          >
            <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
            Let&apos;s Talk
          </a>
        </div>

        {/* Stats */}
        <div className="animate-fade-in-up delay-300 mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto" style={{ opacity: 0 }}>
          {[
            { number: "2+", label: "Projects" },
            { number: "3", label: "Team Members" },
            { number: "6", label: "Core Services" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-heading text-2xl sm:text-[32px] font-bold text-navy">{stat.number}</div>
              <div className="text-sm text-slate mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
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
            Our <span className="highlight">Services</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Expertly crafted to help businesses grow in the digital age.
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
            <p className="text-slate text-lg">Services coming soon. Stay tuned!</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/services"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            See All Services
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
          <span className="eyebrow">Our Work</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-4">
            Featured <span className="highlight">Projects</span>
          </h2>
          <p className="max-w-xl mx-auto text-slate text-lg">
            A glimpse at what we&apos;ve been building. Real projects, real impact.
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
            <p className="text-slate text-lg">Projects coming soon. Stay tuned!</p>
          </div>
        )}

        {/* See All CTA */}
        <div className="text-center">
          <Link
            href="/projects"
            className="btn-primary inline-flex items-center gap-2 px-8 py-4"
          >
            See All Projects
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Frequently Asked Questions Section */

const faqs = [
  {
    question: "What exactly is an AI customer support chatbot?",
    answer:
      "A smart assistant on your website or store that answers customer questions instantly - order status, shipping, FAQs - using your real business data, not guesses.",
  },
  {
    question: "Will it give customers wrong or made-up answers?",
    answer:
      "No. It only answers using your actual store data and policies. If it doesn't know something, it says so or hands off to a human - it never makes things up.",
  },
  {
    question: "Can it handle refunds or payments?",
    answer:
      "Not yet - v1 focuses on order status, shipping/returns info, and product questions. Sensitive actions like refunds stay with your team for safety.",
  },
  {
    question: "Will this replace me answering messages on Instagram/WhatsApp?",
    answer:
      "It won't replace you, it'll filter you. Repetitive questions get answered instantly, so you only step in for the ones that actually need you.",
  },
  {
    question: "Do I need a website to use your AI chatbot automation?",
    answer:
      "No. Many small sellers run their whole business through Instagram DMs with no website, and we build for them too. Our chatbot automation can work on your website, Instagram, or WhatsApp - wherever your customers already message you.",
  },
  {
    question: "Do you also build websites?",
    answer: "Yes. We build fast, modern websites for your business, store or brand.",
  },
  {
    question: "How long does it take and what's the process?",
    answer:
      "We start with a quick discovery call to understand your business, then build and customize a solution around your real workflow - no generic templates.",
  },
];

function FAQSection() {
  return (
    <section id="faqs" className="relative py-16 sm:py-24 px-6 bg-white">
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow">Questions</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-3">
            Frequently Asked <span className="highlight">Questions</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate text-base sm:text-lg">
            Clear answers about our AI chatbot automation, websites, and how we work with your real business workflow.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <details key={faq.question} className="faq-item card group">
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 rounded-card">
                <span className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-tint text-xs font-medium text-cobalt">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-left text-sm sm:text-base font-semibold leading-snug text-navy group-hover:text-cobalt transition-colors">
                  {faq.question}
                </span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-button text-cobalt transition-colors group-hover:bg-blue-tint">
                  <Plus className="faq-icon" size={20} strokeWidth={2} aria-hidden="true" />
                </span>
              </summary>
              <div className="faq-answer px-5 pb-5 sm:px-6 sm:pb-6 sm:pl-[4.5rem]">
                <p className="border-t border-border pt-4 text-sm sm:text-base text-slate leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
        </div>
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
          Ready to <span className="highlight-on-navy">Build Something</span> Amazing?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
          Whether you need a stunning website, a powerful web app, or an AI automation workflow — we&apos;re here to bring your vision to life.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/923158674564"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber inline-flex items-center gap-2 px-8 py-4"
          >
            <MessageCircle size={20} strokeWidth={2} aria-hidden="true" />
            Start a Conversation
          </a>
          <a
            href="mailto:trevolk.official@gmail.com"
            className="btn-secondary inline-flex items-center gap-2 px-8 py-4"
          >
            Email Us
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
      <FAQSection />
      <CTASection />
    </>
  );
}

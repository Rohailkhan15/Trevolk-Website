import Link from "next/link";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Gem,
  Puzzle,
  Sprout,
  MessageCircle,
  FlaskConical,
  Rocket,
} from "lucide-react";
import { client, featuredProjectsQuery, featuredServicesQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import HeroScene from "@/components/HeroScene";
import StatCounter from "@/components/StatCounter";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import StaggerIn from "@/components/StaggerIn";
import Marquee from "@/components/Marquee";
import { FAQList } from "@/components/FAQ";
import ContactSection from "@/components/ContactSection";
import { experts } from "@/lib/experts";

// Re-fetch featured Sanity content at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

async function safeFetch(query, fallback) {
  try {
    return (await client.fetch(query)) ?? fallback;
  } catch (error) {
    console.error("Sanity fetch failed:", error);
    return fallback;
  }
}

/* Shared left-aligned section intro: label row, heading, sub-line, optional link */
function SectionIntro({ label, title, sub, link }) {
  return (
    <div className="mb-12 sm:mb-16">
      <SectionLabel label={label} className="mb-8" />
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal className="max-w-2xl">
          <h2 className="text-[28px] sm:text-[40px] leading-tight mb-4">{title}</h2>
          {sub && <p className="text-slate text-lg">{sub}</p>}
        </Reveal>
        {link && (
          <Link href={link.href} className="text-link arrow-link shrink-0">
            {link.label}
            <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  );
}

/* ─── Hero ─── */

function HeroSection() {
  return (
    <section id="hero" className="framed bg-grain relative flex min-h-[100svh] items-center overflow-hidden bg-cream pt-20">
      {/* Two soft colour fields drift behind the scene, over a fine blueprint grid */}
      <div className="hero-field hero-field--cobalt" aria-hidden="true" />
      <div className="hero-field hero-field--amber" aria-hidden="true" />
      <div className="line-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1120px] items-center gap-8 px-6 py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-4 lg:py-0">
        <div className="text-center lg:text-left">
          <span className="badge animate-fade-in-up gap-2 border border-amber/30" style={{ opacity: 0 }}>
            <span className="live-dot" aria-hidden="true" />
            AI automations · Web development
          </span>

          <h1 className="animate-fade-in-up delay-100 mt-6 mb-6 text-[36px] tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.1]" style={{ opacity: 0 }}>
            We build AI automations that take <span className="highlight hero-highlight">repetitive work</span> off your plate
          </h1>

          <p className="animate-fade-in-up delay-200 mx-auto mb-10 max-w-xl text-lg leading-relaxed text-slate lg:mx-0" style={{ opacity: 0 }}>
            For businesses, creators, and solopreneurs worldwide. Replies, bookings, reports, data entry: if your team does it the same way every day, we can automate it.
          </p>

          <div className="animate-fade-in-up delay-300 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start" style={{ opacity: 0 }}>
            <a href="#contact" className="btn-primary arrow-link inline-flex items-center gap-2 px-8 py-4">
              Let&apos;s talk
              <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
            </a>
            <Link href="/services" className="btn-secondary inline-flex items-center gap-2 px-8 py-4">
              See Our Services
            </Link>
          </div>
        </div>

        <HeroScene />
      </div>

      {/* Scroll cue */}
      <a
        href="#stats"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate transition-colors hover:text-cobalt sm:flex"
        aria-label="Scroll to the next section"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <span className="relative block h-10 w-px overflow-hidden bg-border">
          <span className="scroll-cue-line absolute inset-0 bg-cobalt" />
        </span>
      </a>
    </section>
  );
}

/* ─── Stats band ─── */

function StatsSection() {
  // 80% time saved: figure requested by Rohail on 2026-11-28. Brand Book v1.1 asks for real numbers, so back it with a client result when one exists.
  const stats = [
    { value: 2, prefix: "1–", unit: "weeks", label: "From first call to launch" },
    { value: 100, suffix: "%", label: "Of projects you test before launch" },
    { value: 24, suffix: "/7", label: "Running while your team is offline" },
    { value: 80, suffix: "%", label: "Less time on the tasks we take over" },
  ];

  return (
    <section id="stats" className="on-navy framed bg-grain-dark relative overflow-hidden bg-navy px-6 py-16 sm:py-24">
      <div className="stats-glow" aria-hidden="true" />
      <div className="line-grid pointer-events-none absolute inset-0" style={{ "--grid-color": "rgba(255, 255, 255, 0.05)" }} aria-hidden="true" />
      <div className="relative mx-auto max-w-[1120px]">
        <SectionLabel label="Trevolk at a glance" className="mb-12" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 100} className="stat-cell border-white/12 lg:px-8 lg:[&:not(:first-child)]:border-l lg:first:pl-0">
              <div className="stat-number text-4xl text-white sm:text-[56px]">
                <StatCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                {s.unit && <span className="ml-2 font-sans text-base sm:text-lg font-medium text-amber">{s.unit}</span>}
              </div>
              <div className="stat-bar mt-3 h-0.5 w-8 rounded-full bg-amber" aria-hidden="true" />
              <p className="mt-4 max-w-[220px] text-sm leading-relaxed text-white/75">{s.label}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Services ─── */

function ServicesSection({ services }) {
  return (
    <section id="services" className="framed relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="What we do"
          title={<>Our <span className="highlight">Services</span></>}
          sub="Most of what we build is automation. When a business needs a home online to go with it, we build the website too."
          link={{ href: "/services", label: "See all services" }}
        />

        {services.length > 0 ? (
          /* TEMPORARY: three card visual options for Rohail to compare. Keep one. */
          <div className="space-y-12">
            {[
              ["diagram", "Option A: Blueprint diagram"],
              ["orbit", "Option B: Navy orbit"],
              ["window", "Option C: App window"],
            ].map(([visual, name]) => (
              <div key={visual}>
                <p className="mb-4 rounded-lg bg-amber-tint px-4 py-2 text-center text-sm font-semibold text-navy">{name}</p>
                <StaggerIn className="grid gap-8 md:grid-cols-2">
                  {services.map((service, i) => (
                    <div key={i} className="h-full">
                      <ServiceCard service={service} index={i} visual={visual} />
                    </div>
                  ))}
                </StaggerIn>
              </div>
            ))}
          </div>
        ) : (
          <div className="card p-12 text-center">
            <p className="text-lg text-slate">Our service list is being updated. Message us on WhatsApp and we&apos;ll walk you through it.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── Portfolio ─── */

function PortfolioSection({ projects }) {
  return (
    <section id="portfolio" className="framed bg-grain relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="What We Have Built"
          title={<>Our <span className="highlight">Portfolio</span></>}
          sub="Things we've shipped, with links to the live version or the code."
          link={{ href: "/portfolio", label: "See full portfolio" }}
        />

        {projects.length > 0 ? (
          <StaggerIn className="grid gap-8 md:grid-cols-2">
            {projects.map((project, i) => (
              <div key={i} className="h-full">
                <ProjectCard project={project} index={i} tall />
              </div>
            ))}
          </StaggerIn>
        ) : (
          <div className="card p-12 text-center">
            <p className="text-lg text-slate">New projects are on the way. Ask us for a live demo in the meantime.</p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── How it works ─── */

const steps = [
  { icon: MessageCircle, title: "Tell us the task", body: "A short call about the work that eats your week. No forms to fill in." },
  { icon: FlaskConical, title: "We build and test it", body: "We shape it around how your business already runs, then hand you a demo to try." },
  { icon: Rocket, title: "It goes live, we stay close", body: "Once it launches, we keep an eye on it. Something off? Message us and we sort it." },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="framed relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="Our process"
          title={<>How it <span className="highlight">works</span></>}
          sub="Three steps, no surprises. Usually 1 to 2 weeks from start to finish."
        />

        {/* Steps come in one after another, slower than the other grids, so the order reads as a sequence. */}
        <StaggerIn as="ol" items=":scope > li" step={0.16} className="relative grid gap-6 md:grid-cols-3 md:gap-8">
          {/* Node-and-line connector between the steps, behind the cards */}
          <span className="flow-line left-[16.66%] right-[16.66%] top-[56px] hidden md:block" aria-hidden="true" />
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="card-navy p-8 pb-12">
              <span className="step-numeral" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="icon-tile-amber mb-8">
                <Icon size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em] text-white/50">Step {i + 1}</p>
              <h3 className="mb-3 text-[22px]">{title}</h3>
              <p className="leading-relaxed">{body}</p>
              <span className="card-node" aria-hidden="true" />
            </li>
          ))}
        </StaggerIn>
      </div>
    </section>
  );
}

/* ─── Why choose us ─── */

// From Brand Book v1.1: "What makes us different" and the four values.
const reasons = [
  { title: "You try it before you trust it", body: "Nothing goes live until you've clicked through it yourself." },
  { title: "Honest about limits", body: "If an automation isn't the right fix for your problem, we'll say so upfront." },
  { title: "Built for your setup", body: "We work with the tools and channels you already use, so nothing changes for your customers." },
  { title: "Expert Team", body: "Specialists with deep expertise in their fields." },
];

const values = [
  { icon: ShieldCheck, title: "Trust", body: "We do what we say and never hype." },
  { icon: Gem, title: "Craft", body: "We care about the small details." },
  { icon: Puzzle, title: "Problem-solving", body: "We take on complex problems and bring creative, professional fixes." },
  { icon: Sprout, title: "Growth", body: "For our clients, and for our community of new talent." },
];

function WhyChooseUsSection() {
  return (
    <section id="why-us" className="framed bg-grain relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionLabel label="Why Trevolk" className="mb-12" />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mb-4 text-[28px] leading-tight sm:text-[40px]">
              Why <span className="highlight">Businesses Choose Us</span>
            </h2>
            <p className="mb-10 max-w-md text-lg text-slate">
              Plenty of agencies can build automations. Here&apos;s what working with us feels like.
            </p>

            <ul className="reason-rail space-y-6">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <span className="relative mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt text-white ring-4 ring-cream">
                    <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base">{r.title}</h3>
                    <p className="mt-1 text-slate">{r.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 100} className={`card value-card p-8 ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
                <Icon className="value-watermark" size={150} strokeWidth={1.25} aria-hidden="true" />
                <span className="icon-tile icon-tile-ring mb-6">
                  <Icon size={24} strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="mb-2 text-[22px]">{title}</h3>
                <p className="leading-relaxed text-slate">{body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Meet our experts ─── */

// First and last initial, shown until a photo is added.
const initials = (name) => {
  const words = name.trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
};

function ExpertsSection() {
  return (
    <section id="experts" className="framed relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="Our team"
          title={<>Meet our <span className="highlight">Experts</span></>}
          sub="The people who plan, build, and look after your automations."
          link={{ href: "/about", label: "More about us" }}
        />

        <StaggerIn as="ul" step={0.06} distance={16} className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
          {experts.slice(0, 6).map((person) => (
            <li key={person.name} className="card-navy px-4 py-8 text-center sm:p-8">
              <div className="relative mx-auto mb-6 h-20 w-20 sm:h-28 sm:w-28">
                {/* Amber ring: the one spark on each profile card */}
                <span className="absolute -inset-1.5 rounded-full border-2 border-amber" aria-hidden="true" />
                <span className="avatar-orbit" aria-hidden="true" />
                <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white/10">
                  {person.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={person.photo} alt={person.name} className="h-full w-full object-cover" />
                  ) : (
                    <span className="font-heading text-2xl text-white/80 sm:text-[32px]" aria-hidden="true">
                      {initials(person.name)}
                    </span>
                  )}
                </div>
              </div>
              <h3 className="text-base sm:text-[22px]">{person.name}</h3>
              <div className="mt-4 hidden flex-wrap justify-center gap-2 sm:flex">
                {person.skills.map((skill) => (
                  <span key={skill} className="chip-navy">{skill}</span>
                ))}
              </div>
              <p className="mt-2 text-xs text-white/60 sm:hidden">{person.skills.join(" · ")}</p>
            </li>
          ))}
        </StaggerIn>
      </div>
    </section>
  );
}

/* ─── FAQ ─── */

// Answers use only facts Rohail has confirmed (timeline, demo before launch, support after launch). Each one is worded differently from the rest of the page on purpose.
const faqs = [
  {
    question: "How long does a project take?",
    answer: "Usually 1 to 2 weeks. Bigger builds take longer, and you'll know the timeline before we start.",
  },
  {
    question: "Will I see it working before it goes live?",
    answer: "Yes. You get a demo to test with your own examples, and we adjust it based on what you find.",
  },
  {
    question: "Do you support it after launch?",
    answer: "Yes. If something breaks or your process changes, tell us and we'll update it.",
  },
  {
    question: "Who do you work with?",
    answer: "Businesses, content creators, and solopreneurs, anywhere in the world. We work with clients remotely, mostly over WhatsApp.",
  },
  {
    question: "Do I need to be technical?",
    answer: "Not at all. If you can describe the problem, that's enough. The setup is our job.",
  },
  {
    question: "Do you also build websites?",
    answer: "Yes, either on their own or as part of an automation project.",
  },
];

function FAQSection() {
  return (
    <section id="faqs" className="framed bg-grain relative overflow-hidden bg-cream px-6 py-16 sm:py-24">
      <span className="faq-glyph hidden lg:block" style={{ fontSize: 420, left: "max(8px, calc(50% - 600px))", bottom: -30 }} aria-hidden="true">?</span>
      <div className="relative mx-auto max-w-[1120px]">
        <SectionLabel label="Questions" className="mb-12" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 className="mb-4 text-[28px] leading-tight sm:text-[40px]">
              Frequently Asked <span className="highlight">Questions</span>
            </h2>
            <p className="max-w-sm text-lg text-slate">
              What people usually ask us on the first call. Asking about chatbots?{" "}
              <Link href="/services#faqs" className="text-link">See the chatbot FAQ</Link>
            </p>
          </Reveal>
          <FAQList faqs={faqs} />
        </div>
      </div>
    </section>
  );
}

/* ─── Page ─── */

export default async function Home() {
  const [projects, services] = await Promise.all([
    safeFetch(featuredProjectsQuery, []),
    safeFetch(featuredServicesQuery, []),
  ]);

  return (
    <>
      <HeroSection />
      <StatsSection />
      <Marquee />
      <ServicesSection services={services} />
      <PortfolioSection projects={projects} />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <ExpertsSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

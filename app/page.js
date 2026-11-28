import Link from "next/link";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Gem,
  Puzzle,
  Sprout,
} from "lucide-react";
import { client, featuredProjectsQuery, featuredServicesQuery } from "@/lib/sanity";
import ProjectCard from "@/components/ProjectCard";
import ServiceCard from "@/components/ServiceCard";
import HeroScene from "@/components/HeroScene";
import StatCounter from "@/components/StatCounter";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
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
function SectionIntro({ label, index, title, sub, link }) {
  return (
    <div className="mb-12 sm:mb-16">
      <SectionLabel label={label} index={index} className="mb-8" />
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
    <section id="hero" className="relative flex min-h-[100svh] items-center overflow-hidden bg-cream pt-20">
      <div className="dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1120px] items-center gap-8 px-6 py-12 lg:grid-cols-[1fr_1.05fr] lg:gap-4 lg:py-0">
        <div className="text-center lg:text-left">
          <span className="badge animate-fade-in-up" style={{ opacity: 0 }}>
            AI automations · Web development
          </span>

          <h1 className="animate-fade-in-up delay-100 mt-6 mb-6 text-[36px] tracking-tight sm:text-5xl lg:text-[56px] lg:leading-[1.1]" style={{ opacity: 0 }}>
            We build AI automations that take <span className="highlight">repetitive work</span> off your plate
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
              See our services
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
    <section id="stats" className="on-navy relative bg-navy px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionLabel label="Trevolk at a glance" className="mb-12" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal as="li" key={s.label} delay={i * 100} className="border-white/12 lg:px-8 lg:[&:not(:first-child)]:border-l lg:first:pl-0">
              <div className="stat-number text-4xl text-white sm:text-[56px]">
                <StatCounter value={s.value} prefix={s.prefix} suffix={s.suffix} />
                {s.unit && <span className="ml-2 font-sans text-base sm:text-lg font-medium text-amber">{s.unit}</span>}
              </div>
              <div className="mt-3 h-0.5 w-8 rounded-full bg-amber" aria-hidden="true" />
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
    <section id="services" className="relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="What we do"
          index="01"
          title={<>Our <span className="highlight">services</span></>}
          sub="Most of what we build is automation. When a business needs a home online to go with it, we build the website too."
          link={{ href: "/services", label: "See all services" }}
        />

        {services.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={i} delay={i * 100}>
                <ServiceCard service={service} index={i} />
              </Reveal>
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
    <section id="portfolio" className="relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="What We Have Built"
          index="02"
          title={<>Our <span className="highlight">portfolio</span></>}
          sub="A few things we've shipped, with links to the live version or the code."
          link={{ href: "/portfolio", label: "See full portfolio" }}
        />

        {projects.length > 0 ? (
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, i) => (
              <Reveal key={i} delay={i * 100}>
                <ProjectCard project={project} index={i} tall />
              </Reveal>
            ))}
          </div>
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
  { title: "Tell us the task", body: "A short call about the work that eats your week. No forms to fill in." },
  { title: "We build and test it", body: "We shape it around how your business already runs, then hand you a demo to try." },
  { title: "It goes live, we stay close", body: "Once it launches, we keep an eye on it. Something off? Message us and we sort it." },
];

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="Our process"
          index="03"
          title={<>How it <span className="highlight">works</span></>}
          sub="Three steps, no surprises. Usually 1 to 2 weeks from start to finish."
        />

        <ol className="relative grid gap-8 md:grid-cols-3">
          {/* Node-and-line connector between steps */}
          <span className="absolute left-[16.66%] right-[16.66%] top-[52px] hidden h-0.5 bg-[#c7d6f7] md:block" aria-hidden="true" />
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 120} className="card relative p-8">
              <span className="relative z-10 mb-6 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-cobalt bg-white text-sm font-medium text-cobalt">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 text-[22px]">{step.title}</h3>
              <p className="leading-relaxed text-slate">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─── Why choose us ─── */

// From Brand Book v1.1: "What makes us different" and the four values.
const reasons = [
  { title: "You try it before you trust it", body: "Nothing goes live until you've clicked through it yourself." },
  { title: "Honest about limits", body: "If a bot isn't the right fix for your problem, we'll say so upfront." },
  { title: "Built for your setup", body: "We work with the tools and channels you already use, so nothing changes for your customers." },
  { title: "A person on the other end", body: "Message us on WhatsApp and you get a founder, not a ticket number." },
];

const values = [
  { icon: ShieldCheck, title: "Trust", body: "We do what we say and never hype." },
  { icon: Gem, title: "Craft", body: "We care about the small details." },
  { icon: Puzzle, title: "Problem-solving", body: "We take on complex problems and bring creative, professional fixes." },
  { icon: Sprout, title: "Growth", body: "For our clients, and for our community of new talent." },
];

function WhyChooseUsSection() {
  return (
    <section id="why-us" className="relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionLabel label="Why Trevolk" index="04" className="mb-12" />

        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="mb-4 text-[28px] leading-tight sm:text-[40px]">
              Why <span className="highlight">choose us</span>
            </h2>
            <p className="mb-10 max-w-md text-lg text-slate">
              Plenty of agencies can build a bot. Here&apos;s what working with us feels like.
            </p>

            <ul className="space-y-6">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cobalt text-white">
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
              <Reveal key={title} delay={i * 100} className={`card p-8 ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
                <span className="icon-tile mb-6">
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

function ExpertsSection() {
  return (
    <section id="experts" className="relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionIntro
          label="Our team"
          index="05"
          title={<>Meet our <span className="highlight">experts</span></>}
          sub="The people who plan, build, and look after your automations."
          link={{ href: "/about", label: "More about us" }}
        />

        <ul className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-3">
          {experts.slice(0, 6).map((person, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 100} className="card card-lift p-6 text-center sm:p-8">
              {person.placeholder && (
                <span className="absolute right-4 top-4 hidden rounded-full border border-dashed border-[#c9d3e3] px-2 py-0.5 text-[11px] text-slate sm:inline-block">
                  Placeholder
                </span>
              )}
              <div className="mx-auto mb-6 h-20 w-20 overflow-hidden rounded-full bg-[#D9DEE7] ring-4 ring-cloud sm:h-28 sm:w-28">
                {person.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={person.photo} alt={person.name} className="h-full w-full object-cover" />
                )}
              </div>
              <h3 className="text-base sm:text-[22px]">{person.name}</h3>
              <p className="mt-1 text-sm text-slate">{person.role}</p>
              <div className="mt-4 hidden flex-wrap justify-center gap-2 sm:flex">
                {person.skills.map((skill, j) => (
                  <span key={j} className={`chip ${person.placeholder ? "border border-dashed border-[#c9d3e3] bg-white! text-slate!" : ""}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </ul>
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
    <section id="faqs" className="relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <SectionLabel label="Questions" index="06" className="mb-12" />
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h2 className="mb-4 text-[28px] leading-tight sm:text-[40px]">
              Frequently asked <span className="highlight">questions</span>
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
      <ServicesSection services={services} />
      <PortfolioSection projects={projects} />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <ExpertsSection />
      <FAQSection />
      <ContactSection index="07" />
    </>
  );
}

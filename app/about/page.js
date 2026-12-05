import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, Code, Workflow } from "lucide-react";
import ContactSection from "@/components/ContactSection";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import StaggerIn from "@/components/StaggerIn";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/structuredData";

const pageTitle = "About Trevolk — Who We Are and How We Work";
const pageDescription =
  "Trevolk is a small team that builds AI automations and websites for businesses, creators, and solopreneurs. Meet the founders and see what we stand for.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/about",
    title: pageTitle,
    description: pageDescription,
    // A page-level openGraph replaces the root one, so point back at the shared card.
    images: ["/opengraph-image"],
  },
};

/* ─── SVG Icons ─── */

/* Social Media Icons */

function YouTubeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

/* ─── Team Members ─── */

const teamMembers = [
  {
    name: "Ishmal Khalid",
    skills: ["Node.js", "Express", "REST APIs", "AI Automations", "Python"],
    github: "https://github.com/ishmal-codes",
    linkedin: "https://www.linkedin.com/in/ishmal-khalid-505424413/?isSelfProfile=true",
  },
  {
    name: "Muhammad Musa",
    skills: ["Node.js", "Express", "Python", "AI Automations"],
    github: " https://github.com/musa8868973-web",
    linkedin: "https://www.linkedin.com/in/muhammad-musa-b72007304?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Rohail Khan Shinwari",
    skills: ["Python", "Django", "AI Automations"],
    github: "https://github.com/Rohailkhan15",
    linkedin: "https://www.linkedin.com/in/rohail-khan-shinwari-968561316/",
  },
];

/* ─── Social Platform List ─── */

const socialLinks = [
  {
    name: "YouTube",
    icon: <YouTubeIcon />,
    description: "Tech news and our take on it, in plain words",
    url: "https://youtube.com/@trevolk-official?si=U8mOrgHAmhg15GJ_",
  },
  {
    name: "LinkedIn",
    icon: <LinkedInIcon />,
    description: "What we're building and what we're learning",
    url: "https://www.linkedin.com/in/trevolk-team-85759b423/?skipRedirect=true",
  },
  {
    name: "X (Twitter)",
    icon: <XIcon />,
    description: "Quick thoughts on tech and AI",
    url: "https://x.com/trevolkOfficial",
  },
  {
    name: "Facebook",
    icon: <FacebookIcon />,
    description: "Project updates and community news",
    url: "https://www.facebook.com/profile.php?id=61592346680742&sfnsn=wa",
  },
  {
    name: "Instagram",
    icon: <InstagramIcon />,
    description: "Behind the scenes and short demos",
    url: "https://www.instagram.com/trevolk_official?igsh=MWNwbXRmbjB2eXhyZA==",
  },
];

/* ─── Main Page ─── */

// First and last initial, shown until a photo is added.
const initials = (name) => {
  const words = name.trim().split(/\s+/);
  return (words[0][0] + (words.length > 1 ? words[words.length - 1][0] : "")).toUpperCase();
};

/* Shared section intro, matching the home page: label row, then the heading. */
function Intro({ label, children }) {
  return (
    <div className="mb-12">
      <SectionLabel label={label} className="mb-8" />
      <Reveal>
        <h2 className="text-[28px] sm:text-[40px] leading-tight">{children}</h2>
      </Reveal>
    </div>
  );
}

const work = [
  {
    icon: Code,
    title: "Client work",
    body: "Automations that take over routine work, and websites that give a business a proper home online.",
    points: ["AI automations and agents", "Websites built with Next.js, Django, and Node.js"],
  },
  {
    icon: Workflow,
    title: "Our own products",
    body: "We also build online products of our own, each one aimed at a specific, real problem.",
    points: ["One clear problem per product", "Earnings that fund our community work"],
  },
];

export default function AboutPage() {
  return (
    <>
    {/* ─── Header ─── */}
    <section className="framed bg-grain relative overflow-hidden bg-cream px-6 pt-32 pb-20 sm:pb-28">
      <div className="hero-field hero-field--cobalt" aria-hidden="true" />
      <div className="hero-field hero-field--amber" aria-hidden="true" />
      <div className="line-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Orbit rings behind the title, echoing the hub graphic on the home page */}
      <svg className="about-orbits" viewBox="0 0 600 600" aria-hidden="true">
        <circle cx="300" cy="300" r="290" className="hs-ring hs-ring--faint" />
        <circle cx="300" cy="300" r="220" className="hs-ring hs-ring--dash" />
        <circle cx="300" cy="300" r="150" className="hs-ring hs-ring--faint" />
        <g className="about-orbit-spin">
          <circle cx="300" cy="80" r="6" className="hs-pulse" />
          <circle cx="510" cy="300" r="4" className="hs-pulse" />
          <circle cx="90" cy="300" r="5" className="hs-pulse hs-pulse--amber" />
        </g>
      </svg>

      <div className="relative z-10 mx-auto max-w-[1120px]">
        <Link href="/" className="text-link arrow-back text-sm mb-12 group">
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="text-center">
          <span className="badge animate-fade-in-up gap-2 border border-amber/30" style={{ opacity: 0 }}>
            <span className="live-dot" aria-hidden="true" />
            Who we are
          </span>
          <h1 className="animate-fade-in-up delay-100 text-[36px] sm:text-6xl mt-6 mb-6 tracking-tight" style={{ opacity: 0 }}>
            About <span className="highlight hero-highlight">Trevolk</span>
          </h1>
          <p className="animate-fade-in-up delay-200 max-w-2xl mx-auto text-slate text-lg leading-relaxed" style={{ opacity: 0 }}>
            Trevolk started one year ago from a university classroom. Today we build AI automations and websites for clients worldwide, with one goal in mind: a leading AI agency, from Pakistan to the world.
          </p>
        </div>
      </div>
    </section>

    {/* ─── Mission: a navy panel with the blueprint grid ─── */}
    <section className="framed relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Reveal className="on-navy bg-grain-dark relative overflow-hidden rounded-card bg-navy p-8 sm:p-14 shadow-[0_24px_60px_rgba(11,27,58,0.22)]">
          <div className="stats-glow" aria-hidden="true" />
          <div className="line-grid pointer-events-none absolute inset-0" style={{ "--grid-color": "rgba(255, 255, 255, 0.05)" }} aria-hidden="true" />
          <span className="mission-quote hidden sm:block" aria-hidden="true">&ldquo;</span>
          <div className="relative flex flex-col sm:flex-row gap-6 sm:gap-10 items-start">
            <span className="icon-tile-amber">
              <Heart size={24} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <span className="badge">
                Why we exist
              </span>
              <h2 className="text-[28px] sm:text-[40px] text-white mt-4 mb-4">
                Our mission
              </h2>
              <p className="text-white/75 text-base sm:text-xl leading-relaxed max-w-3xl">
                Help businesses use AI to grow, with creative, reliable solutions to complex problems. Beyond client work, we give talented people access to modern tech education, project support, internships, and room to grow. Part of what we earn goes back into that.
              </p>
            </div>
          </div>
          <span className="card-node" aria-hidden="true" />
        </Reveal>
      </div>
    </section>

    {/* ─── Founders: navy profile cards, as on the home page ─── */}
    <section className="framed bg-grain relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Intro label="The team">
          Meet the <span className="highlight">Founders</span>
        </Intro>

        <StaggerIn as="ul" className="grid sm:grid-cols-3 gap-6 sm:gap-8">
          {teamMembers.map((member) => (
            <li key={member.name} className="card-navy p-8 text-center">
              <div className="relative mx-auto mb-6 h-24 w-24">
                <span className="absolute -inset-1.5 rounded-full border-2 border-amber" aria-hidden="true" />
                <span className="avatar-orbit" aria-hidden="true" />
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white/10">
                  <span className="font-heading text-[28px] text-white/80" aria-hidden="true">{initials(member.name)}</span>
                </div>
              </div>
              <h3 className="text-[22px] mb-5">{member.name}</h3>
              <span className="text-xs font-medium uppercase tracking-widest text-white/50 mb-3 block">Skills</span>
              <div className="flex flex-wrap justify-center gap-2">
                {member.skills.map((skill) => (
                  <span key={skill} className="chip-navy">{skill}</span>
                ))}
              </div>
              <span className="text-xs font-medium uppercase tracking-widest text-white/50 mt-6 mb-3 block">Connect on</span>
              <div className="flex justify-center gap-3">
                {[["GitHub", member.github], ["LinkedIn", member.linkedin]].map(([label, href]) => (
                  <a
                    key={label}
                    href={href.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="navy-link arrow-link"
                  >
                    {label}
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </StaggerIn>
      </div>
    </section>

    {/* ─── What we do ─── */}
    <section className="framed relative bg-white px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Intro label="Our work">
          What We <span className="highlight">Do</span>
        </Intro>

        <StaggerIn className="grid sm:grid-cols-2 gap-8">
          {work.map(({ icon: Icon, title, body, points }, i) => (
            <div key={title} className="card card-lift overflow-hidden p-8 sm:p-10">
              <span className="card-dots" aria-hidden="true" />
              <span className="ghost-numeral" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span className="icon-tile icon-tile-ring mb-6">
                <Icon size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] mb-3">{title}</h3>
              <p className="text-slate leading-relaxed mb-6">{body}</p>
              <ul className="space-y-3 text-sm text-navy">
                {points.map((point) => (
                  <li key={point} className="flex items-center gap-3">
                    <span className="node-bullet" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </StaggerIn>
      </div>
    </section>

    {/* ─── Social ─── */}
    <section className="framed bg-grain relative bg-cream px-6 py-16 sm:py-24">
      <div className="mx-auto max-w-[1120px]">
        <Intro label="Social">
          Follow <span className="highlight">Our Work</span>
        </Intro>

        <StaggerIn className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card card-lift overflow-hidden p-6 flex items-start gap-4"
            >
              <span className="card-dots" aria-hidden="true" />
              <div className="icon-tile icon-tile-ring">
                {social.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-base">{social.name}</h3>
                <p className="text-slate text-sm mt-1 leading-relaxed">{social.description}</p>
              </div>
              <span className="card-arrow shrink-0" aria-hidden="true">
                <ArrowRight size={18} strokeWidth={2} />
              </span>
            </a>
          ))}
        </StaggerIn>
      </div>
    </section>

    {/* ─── Team Section Placeholder (Commented out for future expansion) ─── */}

    <ContactSection source="about" className="bg-white" />
    <JsonLd data={breadcrumb("About", "/about")} />
    </>
  );
}

import Link from "next/link";
import { ArrowLeft, Heart, Code, Workflow, MessageCircle, Mail } from "lucide-react";

export const metadata = {
  title: "About Us — Trevolk",
  description:
    "Learn about Trevolk's mission to empower talent through technology, our services in web development and AI automations, and how to get in touch.",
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
    skills: ["Node.js", "Express", "REST APIs", "AI Automations"],
    github: "https://github.com/ishmal-codes",
    linkedin: "https://www.linkedin.com/in/ishmal-khalid-505424413/?isSelfProfile=true",
  },
  {
    name: "Muhammad Musa",
    skills: ["Node.js", "Express", "REST APIs", "AI Automations"],
    github: " https://github.com/musa8868973-web",
    linkedin: "https://www.linkedin.com/in/muhammad-musa-b72007304?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    name: "Rohail Khan Shinwari",
    skills: ["Python", "Django", "REST APIs", "AI Automations"],
    github: "https://github.com/Rohailkhan15",
    linkedin: "https://www.linkedin.com/in/rohail-khan-shinwari-968561316/",
  },
];

/* ─── Social Platform List ─── */

const socialLinks = [
  {
    name: "YouTube",
    icon: <YouTubeIcon />,
    description: "Tech news, opinions & general tech updates",
    url: "https://youtube.com/@trevolk-official?si=U8mOrgHAmhg15GJ_",
  },
  {
    name: "LinkedIn",
    icon: <LinkedInIcon />,
    description: "Professional updates & startup milestones",
    url: "https://www.linkedin.com/in/trevolk-team-85759b423/?skipRedirect=true",
  },
  {
    name: "X (Twitter)",
    icon: <XIcon />,
    description: "Real-time tech commentary & thoughts",
    url: "https://x.com/trevolkOfficial",
  },
  {
    name: "Facebook",
    icon: <FacebookIcon />,
    description: "Community updates & project highlights",
    url: "https://www.facebook.com/profile.php?id=61592346680742&sfnsn=wa",
  },
  {
    name: "Instagram",
    icon: <InstagramIcon />,
    description: "Behind the scenes & visual stories",
    url: "https://www.instagram.com/trevolk_official?igsh=MWNwbXRmbjB2eXhyZA==",
  },
];

/* ─── Main Page ─── */

export default function AboutPage() {
  return (
    <section className="relative min-h-screen bg-white">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 pt-32 pb-24">
        {/* Back Link */}
        <Link
          href="/"
          className="text-link text-sm mb-8 group"
        >
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        {/* Page Header */}
        <div className="text-center mb-20">
          <span className="eyebrow">
            Who We Are
          </span>
          <h1 className="text-[32px] sm:text-5xl mt-3 mb-6">
            About <span className="highlight">Trevolk</span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate text-lg leading-relaxed">
            A technology startup driven by passion, engineering excellence, and a purpose to empower talent and build impactful digital products.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="rounded-card border border-[#F3E4C2] bg-cream p-8 sm:p-12 mb-16">
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <span className="icon-tile bg-amber! text-navy!">
              <Heart size={24} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <span className="badge">
                Our Purpose
              </span>
              <h2 className="text-[28px] sm:text-[32px] mt-3 mb-4">
                Our Mission
              </h2>
              <p className="text-slate text-base sm:text-lg leading-relaxed">
                Empowering talented people by giving them access to modern tech education, project support, internships, and opportunities to grow. We believe technology should be a equalizer, not a privilege. Through our work in web development and AI, we build solutions that push boundaries and create real impact.
              </p>
            </div>
          </div>
        </div>

        {/* The Team */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="eyebrow">
              The Team
            </span>
            <h2 className="text-[28px] sm:text-[32px] mt-2">
              The <span className="highlight">Team</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {teamMembers.map((member, i) => (
              <div key={i} className="card p-8">
                <h3 className="text-[22px] mb-5">{member.name}</h3>
                <span className="text-xs font-medium uppercase tracking-widest text-slate mb-2 block">Skills</span>
                <div className="flex flex-wrap gap-2">
                  {member.skills.map((skill, j) => (
                    <span key={j} className="chip">{skill}</span>
                  ))}
                </div>
                <span className="text-xs font-medium uppercase tracking-widest text-slate mt-5 mb-2 block">Connect on</span>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={member.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-sm"
                  >
                    GitHub
                  </a>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-link text-sm"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="eyebrow">
              Our Capabilities
            </span>
            <h2 className="text-[28px] sm:text-[32px] mt-2">
              What We <span className="highlight">Do</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            <div className="card p-8">
              <span className="icon-tile mb-6">
                <Code size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] mb-3">1. Services</h3>
              <p className="text-slate leading-relaxed mb-4">
                We build high-performance modern websites and intelligent AI automations for clients looking to establish a strong digital presence.
              </p>
              <ul className="space-y-2 text-sm text-navy">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                  Web Development (Next.js, Django, Node.js)
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                  AI Automations & Agents
                </li>
              </ul>
            </div>

            <div className="card p-8">
              <span className="icon-tile mb-6">
                <Workflow size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="text-[22px] mb-3">2. Own Products</h3>
              <p className="text-slate leading-relaxed mb-4">
                We design and launch original online products that solve specific real-world problems.
              </p>
              <ul className="space-y-2 text-sm text-navy">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                  Solving Real-World Problems
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cobalt" />
                  Funding Our Social Impact Mission
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="rounded-card border border-[#F3E4C2] bg-cream p-8 sm:p-12 mb-20">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="eyebrow">
              Get In Touch
            </span>
            <h2 className="text-[28px] sm:text-[32px] mt-2 mb-3">
              Contact <span className="highlight">Details</span>
            </h2>
            <p className="text-slate text-sm sm:text-base">
              Have a project in mind or want to collaborate? Reach out to us directly through WhatsApp or email.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* WhatsApp */}
            <a
              href="https://wa.me/923158674564"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary p-6 flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-button bg-white/15 flex items-center justify-center shrink-0">
                <MessageCircle size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <div>
                <div className="text-xs uppercase tracking-wider text-white/85">WhatsApp</div>
                <div className="font-semibold text-base sm:text-lg">0315 8674564</div>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:trevolk.official@gmail.com"
              className="btn-secondary p-6 flex items-center gap-4 group"
            >
              <div className="icon-tile w-12! h-12!">
                <Mail size={24} strokeWidth={2} aria-hidden="true" />
              </div>
              <div className="overflow-hidden">
                <div className="text-xs uppercase tracking-wider text-slate">Email</div>
                <div className="font-semibold text-sm sm:text-base truncate">trevolk.official@gmail.com</div>
              </div>
            </a>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <span className="eyebrow">
              Connect With Us
            </span>
            <h2 className="text-[28px] sm:text-[32px] mt-2">
              Social <span className="highlight">Platforms</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialLinks.map((social, i) => (
              <a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card card-interactive p-6 flex items-start gap-4"
              >
                <div className="icon-tile">
                  {social.icon}
                </div>
                <div>
                  <h3 className="text-base">{social.name}</h3>
                  <p className="text-slate text-sm mt-1 leading-relaxed">{social.description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* ─── Team Section Placeholder (Commented out for future expansion) ─── */}
        {/*
        <div className="mb-20">
          <div className="text-center mb-12">
            <span className="eyebrow">Founders</span>
            <h2 className="text-[28px] sm:text-[32px] mt-2">Meet the <span className="highlight">Team</span></h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-neon-blue/10 border border-neon-blue/30 mx-auto mb-4 flex items-center justify-center font-bold text-xl text-neon-blue">RKS</div>
              <h3 className="text-lg font-bold text-white">Rohail Khan Shinwari</h3>
              <p className="text-xs text-neon-blue mb-2">Co-Founder & Backend Lead</p>
              <p className="text-xs text-zinc-400">Python, Django, REST API, AI Automations</p>
            </div>

            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-neon-purple/10 border border-neon-purple/30 mx-auto mb-4 flex items-center justify-center font-bold text-xl text-neon-purple">IK</div>
              <h3 className="text-lg font-bold text-white">Ishmal Khalid</h3>
              <p className="text-xs text-neon-purple mb-2">Co-Founder & Fullstack Developer</p>
              <p className="text-xs text-zinc-400">Node.js, Express, REST API, AI Automations</p>
            </div>

            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-20 h-20 rounded-full bg-neon-magenta/10 border border-neon-magenta/30 mx-auto mb-4 flex items-center justify-center font-bold text-xl text-neon-magenta">MM</div>
              <h3 className="text-lg font-bold text-white">Muhammad Musa</h3>
              <p className="text-xs text-neon-magenta mb-2">Co-Founder & Fullstack Developer</p>
              <p className="text-xs text-zinc-400">Node.js, Express, REST API, AI Automations</p>
            </div>
          </div>
        </div>
        */}

      </div>
    </section>
  );
}

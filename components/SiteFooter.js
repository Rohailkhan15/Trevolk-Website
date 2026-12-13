import Link from "next/link";
import Logo from "@/components/Logo";
import { socialLinks } from "@/components/socialLinks";
import { contact } from "@/lib/contact";

const columns = [
  {
    title: "Services",
    links: [
      { label: "AI automations", href: "/services" },
      { label: "Web development", href: "/services" },
      { label: "Customer support chatbots", href: "/services#faqs" },
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="framed framed-dark bg-grain-dark relative overflow-hidden bg-navy px-6 text-white/70">
      <div className="footer-glow" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1120px] pt-16 pb-8 sm:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center rounded-button">
              <Logo variant="dark" height={32} />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">
              We build AI automations for businesses, creators, and solopreneurs.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              {socialLinks.filter((social) => social.href).map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-button border border-white/15 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-amber hover:bg-amber hover:text-navy"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm text-white">{col.title}</h3>
                <ul className="mt-6 space-y-4 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="transition-colors hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-sm text-white">Call us</h3>
              <ul className="mt-6 space-y-4 text-sm">
                <li>
                  <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">
                    WhatsApp {contact.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contact.email}`} className="break-all transition-colors hover:text-white">
                    {contact.email}
                  </a>
                </li>
                <li className="leading-relaxed">{contact.location}</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-white/60">© {new Date().getFullYear()} Trevolk. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>

      {/* Oversized outlined wordmark, cropped by the bottom edge */}
      <p className="footer-word relative -mb-[0.12em] mt-4" aria-hidden="true">Trevolk</p>
    </footer>
  );
}

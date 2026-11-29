import { Mail, MapPin, MessageCircle } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import SectionLabel from "@/components/SectionLabel";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/contact";

const channels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: contact.whatsappDisplay,
    href: contact.whatsappUrl,
    external: true,
  },
  {
    icon: Mail,
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: MapPin,
    label: "Where we are",
    value: contact.location,
  },
];

/* "Ready to build something amazing?" contact block: details on the left, form on the right. */
const intros = {
  home: "Describe what's slowing you down. We'll reply with an honest take on whether automation fits, and what building it would involve.",
  about: "Want to work with us, or ask about our internships? Send a message and one of the founders will get back to you.",
};

export default function ContactSection({ index, source = "home", className = "bg-white" }) {
  return (
    <section id="contact" className={`framed relative scroll-mt-20 py-16 sm:py-24 px-6 ${className}`}>
      <div className="max-w-[1120px] mx-auto">
        {index && <SectionLabel label="Contact us" index={index} className="mb-12" />}

        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16 items-start">
          <Reveal>
            {!index && <span className="eyebrow">Get in touch</span>}
            <h2 className="text-[28px] sm:text-[40px] leading-tight mt-3 mb-4">
              Ready to build something amazing? Let&apos;s <span className="highlight">Get In Touch</span>
            </h2>
            <p className="text-slate text-lg max-w-md mb-10">
              {intros[source] ?? intros.home}
            </p>

            <ul className="space-y-6">
              {channels.map(({ icon: Icon, label, value, href, external }) => {
                const inner = (
                  <>
                    <span className="icon-tile transition-colors group-hover:bg-cobalt group-hover:text-white">
                      <Icon size={22} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block text-sm text-slate">{label}</span>
                      <span className="block font-medium text-navy break-all sm:break-normal group-hover:text-cobalt transition-colors">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group inline-flex items-center gap-4 rounded-button"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group inline-flex items-center gap-4">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={120} className="form-frame">
            <ContactForm source={source} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

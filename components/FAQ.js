import { Plus } from "lucide-react";

/* Accordion of questions. Used on Home (general) and Services (chatbots). */
export default function FAQ({ id = "faqs", eyebrow, title, subtitle, faqs, className = "bg-white" }) {
  return (
    <section id={id} className={`relative py-16 sm:py-24 px-6 ${className}`}>
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-3">{title}</h2>
          {subtitle && <p className="max-w-2xl mx-auto text-slate text-base sm:text-lg">{subtitle}</p>}
        </div>

        <FAQList faqs={faqs} />
      </div>
    </section>
  );
}

export function FAQList({ faqs }) {
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <details key={faq.question} className="faq-item card group">
          <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 rounded-card">
            <span className="hidden sm:inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-tint text-xs font-medium text-navy transition-colors duration-300 group-hover:bg-amber group-open:bg-amber">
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
            <p className="border-t border-border pt-4 text-sm sm:text-base text-slate leading-relaxed">{faq.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}

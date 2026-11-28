import { Plus } from "lucide-react";

/* Chatbot FAQ. Lives on the Services page, not Home: the home page stays broad (Brand Book v1.1, section 1). */

const faqs = [
  {
    question: "What is a customer support chatbot?",
    answer:
      "An assistant on your website, Instagram, or WhatsApp that answers the questions customers ask every day, like order status, shipping, and opening hours. It answers from your real business data, not guesses.",
  },
  {
    question: "Will it give customers wrong or made-up answers?",
    answer:
      "It answers only from your own data and policies. If it doesn't know something, it says so and hands the chat to a person on your team.",
  },
  {
    question: "Can it handle refunds or payments?",
    answer:
      "Not yet. The first version handles order status, shipping and returns info, and product questions. Refunds and payments stay with your team, on purpose.",
  },
  {
    question: "Will this replace me answering messages on Instagram/WhatsApp?",
    answer:
      "It won't replace you. It filters for you. Repeat questions get answered right away, so you only step in when a customer actually needs you.",
  },
  {
    question: "Do I need a website to use your AI chatbot automation?",
    answer:
      "No. Plenty of small sellers run everything through Instagram DMs, and we build for them too. The bot can live on your website, Instagram, or WhatsApp, wherever your customers already message you.",
  },
  {
    question: "Do you also build websites?",
    answer: "Yes. We build fast, clean websites for businesses, stores, and creators.",
  },
  {
    question: "How long does it take and what's the process?",
    answer:
      "It starts with a short call about your business. Then we build around your real workflow, not a generic template, and show you a working demo before launch. A typical project takes 1 to 2 weeks from that first call to going live, and we stay on for support after launch.",
  },
];

export default function ChatbotFAQ() {
  return (
    <section id="faqs" className="relative py-16 sm:py-24 px-6 bg-white">
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <span className="eyebrow">Before You Ask</span>
          <h2 className="text-[28px] sm:text-[32px] mt-3 mb-3">
            Questions about our <span className="highlight">chatbots</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate text-base sm:text-lg">
            Straight answers on what our support chatbots can do, and what they can&apos;t.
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

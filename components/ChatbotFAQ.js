import FAQ from "@/components/FAQ";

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
    <FAQ
      eyebrow="Before You Ask"
      title={<>Questions about our <span className="highlight">chatbots</span></>}
      subtitle="Straight answers on what our support chatbots can do, and what they can't."
      faqs={faqs}
    />
  );
}

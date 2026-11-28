import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { client, servicesQuery } from "@/lib/sanity";
import ServiceCard from "@/components/ServiceCard";
import ChatbotFAQ from "@/components/ChatbotFAQ";

// Re-fetch from Sanity at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

export const metadata = {
  title: "Services — Trevolk",
  description:
    "AI automations that take repetitive work off your team, plus websites built to match. See what Trevolk builds.",
};

async function getAllServices() {
  try {
    const services = await client.fetch(servicesQuery);
    return services;
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

/* ─── Empty State ─── */

function EmptyState() {
  return (
    <div className="card p-16 text-center max-w-lg mx-auto">
      <div className="flex justify-center mb-6">
        <span className="icon-tile"><Sparkles size={24} strokeWidth={2} aria-hidden="true" /></span>
      </div>
      <h2 className="text-[22px] mb-3">Nothing here yet</h2>
      <p className="text-slate leading-relaxed mb-8">
        Our service list is being updated. Message us on WhatsApp and we&apos;ll walk you through what we build.
      </p>
      <Link
        href="/"
        className="btn-primary inline-flex items-center gap-2 px-6 py-3"
      >
        <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
        Back to Home
      </Link>
    </div>
  );
}

/* ─── Services Page ─── */

export default async function ServicesPage() {
  const services = await getAllServices();

  return (
    <>
    <section className="relative min-h-screen bg-cream">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 pt-32 pb-24">
        {/* Back link */}
        <Link
          href="/"
          className="text-link text-sm mb-8 group"
        >
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        {/* Page header */}
        <div className="text-center mb-16">
          <span className="eyebrow">
            What We Do
          </span>
          <h1 className="text-[32px] sm:text-5xl mt-3 mb-4">
            Our <span className="highlight">Services</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Everything we build, plus straight answers to the questions people ask before they start.
          </p>
        </div>

        {/* Services grid */}
        {services.length > 0 ? (
          <>
            {/* Count badge */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-sm text-slate">
                Showing{" "}
                <span className="text-navy font-semibold">{services.length}</span>{" "}
                {services.length === 1 ? "service" : "services"}
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <ServiceCard key={i} service={service} index={i} tall />
              ))}
            </div>
          </>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>

    <ChatbotFAQ />
    </>
  );
}

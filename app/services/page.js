import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";
import { client, servicesQuery } from "@/lib/sanity";
import ServiceCard from "@/components/ServiceCard";
import ChatbotFAQ, { chatbotFaqs } from "@/components/ChatbotFAQ";
import JsonLd from "@/components/JsonLd";
import { breadcrumb, faqPage, serviceList } from "@/lib/structuredData";
import SectionLabel from "@/components/SectionLabel";
import StaggerIn from "@/components/StaggerIn";
import FamilyBar from "@/components/FamilyNav";
import { groupByFamily } from "@/lib/serviceFamilies";

// Re-fetch from Sanity at most once a minute so published edits go live without a redeploy.
export const revalidate = 60;

const pageTitle = "AI Automation and Web Development Services — Trevolk";
const pageDescription =
  "AI automation, model fine tuning and training, chatbots, websites, MVPs and business systems from Trevolk, with what each one includes.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/services",
    title: pageTitle,
    description: pageDescription,
    // A page-level openGraph replaces the root one, so point back at the shared card.
    images: ["/opengraph-image"],
  },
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

/* ─── One family band: heading, its line, and its service cards ─── */

function FamilyBand({ family, tone }) {
  const [before] = family.title.split(family.highlight);
  return (
    <section
      id={family.id}
      aria-labelledby={`${family.id}-title`}
      className={`family-band framed relative px-6 py-16 sm:py-20 ${tone === "cream" ? "bg-cream bg-grain" : "bg-white"}`}
    >
      <div className="relative z-10 mx-auto max-w-[1120px]">
        <SectionLabel label={`${family.services.length} ${family.services.length === 1 ? "service" : "services"}`} className="mb-6" />
        <h2 id={`${family.id}-title`} className="text-[28px] sm:text-[40px] mb-3">
          {before}<span className="highlight">{family.highlight}</span>
        </h2>
        <p className="max-w-2xl text-slate text-base sm:text-lg mb-10">{family.line}</p>

        <StaggerIn className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${family.services.length === 4 ? "" : "lg:grid-cols-3"}`}>
          {family.services.map((service) => (
            <div key={service.name} className="h-full">
              <ServiceCard service={service} eyebrow={family.title} />
            </div>
          ))}
        </StaggerIn>
      </div>
    </section>
  );
}

/* ─── Services Page ─── */

export default async function ServicesPage() {
  const services = await getAllServices();
  const groups = groupByFamily(services);
  // Bands alternate white and cream under the cream page header; the FAQ takes the tone after the last band.
  const toneAt = (i) => (i % 2 === 0 ? "white" : "cream");
  const faqTone = toneAt(groups.length);

  return (
    <>
    <section className="relative bg-cream bg-grain">
      <div className="relative z-10 max-w-[1120px] mx-auto px-6 pt-32 pb-14">
        {/* Back link */}
        <Link
          href="/"
          className="text-link text-sm mb-8 group"
        >
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        {/* Page header */}
        <div className="text-center">
          <span className="eyebrow">
            What We Do
          </span>
          <h1 className="text-[32px] sm:text-5xl mt-3 mb-4">
            Our <span className="highlight">Services</span>
          </h1>
          <p className="max-w-xl mx-auto text-slate text-lg">
            Each service in detail. Tap a card to see what it includes.
          </p>
        </div>

        {groups.length === 0 && <EmptyState />}
      </div>
    </section>

    {groups.length > 0 && (
      <div className="relative">
        <FamilyBar families={groups} />
        {groups.map((family, i) => (
          <FamilyBand key={family.id} family={family} tone={toneAt(i)} />
        ))}
      </div>
    )}

    <ChatbotFAQ className={faqTone === "cream" ? "bg-cream bg-grain" : "bg-white"} />
    <JsonLd
      data={[
        breadcrumb("Services", "/services"),
        faqPage(chatbotFaqs),
        ...(services.length > 0 ? [serviceList(services)] : []),
      ]}
    />
    </>
  );
}

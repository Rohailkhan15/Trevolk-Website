import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { breadcrumb } from "@/lib/structuredData";

/* Simple layout for the Privacy Policy and Terms of Service pages. */
export default function LegalPage({ title, path, updated, children }) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <Link href="/" className="text-link text-sm mb-8">
          <ArrowLeft size={20} strokeWidth={2} aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <h1 className="mt-4 text-[32px] sm:text-5xl">{title}</h1>
        <p className="mt-4 text-sm text-slate">Last updated {updated}</p>
        <div className="legal mt-12 space-y-8 text-slate leading-relaxed [&_h2]:text-[22px] [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_a]:text-cobalt [&_a]:underline">
          {children}
        </div>
      </div>
      <JsonLd data={breadcrumb(title, path)} />
    </section>
  );
}

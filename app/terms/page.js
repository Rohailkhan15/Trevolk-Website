import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/contact";

const pageTitle = "Terms of Service — Trevolk";
const pageDescription = "The terms for using the Trevolk website.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/terms" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/terms",
    title: pageTitle,
    description: pageDescription,
    // A page-level openGraph replaces the root one, so point back at the shared card.
    images: ["/opengraph-image"],
  },
};

// DRAFT for Rohail to review: covers use of the website only. Client projects are agreed separately. Not legal advice.
export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" path="/terms" updated="November 28, 2026">
      <p>These terms cover your use of the Trevolk website. By using the site, you agree to them.</p>
      <div>
        <h2>Our work with you</h2>
        <p>The scope, timeline, and price of any project are agreed with you directly before work starts. Those agreements take priority over anything on this website.</p>
      </div>
      <div>
        <h2>Content on this site</h2>
        <p>The text, design, and logo on this site belong to Trevolk. Please don&apos;t copy them without asking. Demos and screenshots use sample data, not real client data.</p>
      </div>
      <div>
        <h2>Links to other sites</h2>
        <p>We link to our social profiles and to projects we&apos;ve built. We aren&apos;t responsible for the content of sites we don&apos;t run.</p>
      </div>
      <div>
        <h2>No guarantees from the website itself</h2>
        <p>We work hard to keep this site accurate and online, but we can&apos;t promise it will always be error free or available.</p>
      </div>
      <div>
        <h2>Questions</h2>
        <p>
          Email <a href={`mailto:${contact.email}`}>{contact.email}</a> or message us on WhatsApp at {contact.whatsappDisplay}.
        </p>
      </div>
    </LegalPage>
  );
}

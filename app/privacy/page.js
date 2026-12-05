import LegalPage from "@/components/LegalPage";
import { contact } from "@/lib/contact";

const pageTitle = "Privacy Policy — Trevolk";
const pageDescription = "How Trevolk handles the details you share through this website.";

export const metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/privacy" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/privacy",
    title: pageTitle,
    description: pageDescription,
    // A page-level openGraph replaces the root one, so point back at the shared card.
    images: ["/opengraph-image"],
  },
};

// DRAFT for Rohail to review: plain-language summary of what this site actually does. Not legal advice.
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="November 28, 2026">
      <p>
        This page explains what happens to the details you share with Trevolk through this website. We keep it short because we collect very little.
      </p>
      <div>
        <h2>What we collect</h2>
        <p>When you use our contact form, we receive your name, email address, company (if you add it), and your message. If you message us on WhatsApp or by email, we receive what you send there.</p>
      </div>
      <div>
        <h2>How we use it</h2>
        <ul>
          <li>To reply to you and talk about your project.</li>
          <li>To keep a record of our conversation while we work together.</li>
        </ul>
        <p className="mt-3">We don&apos;t sell your details, and we don&apos;t add you to a mailing list without asking.</p>
      </div>
      <div>
        <h2>Services that help us run the site</h2>
        <p>The site is hosted on Vercel. Contact form messages are delivered to our inbox by an email service. Project and service content is stored in Sanity. These providers process data only to deliver their service.</p>
      </div>
      <div>
        <h2>Your choices</h2>
        <p>
          You can ask us to show, correct, or delete what you&apos;ve sent us at any time. Email{" "}
          <a href={`mailto:${contact.email}`}>{contact.email}</a> {" "}and we&apos;ll handle it.
        </p>
      </div>
      <div>
        <h2>Changes</h2>
        <p>If this policy changes, we&apos;ll update this page and the date at the top.</p>
      </div>
    </LegalPage>
  );
}

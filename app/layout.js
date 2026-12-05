import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import Link from "next/link";
import Logo from "@/components/Logo";
import SiteFooter from "@/components/SiteFooter";
import NavCta from "@/components/NavCta";
import Spotlight from "@/components/Spotlight";
import { SITE_URL } from "@/lib/site";
import JsonLd from "@/components/JsonLd";
import { organization, website, SITE_DESCRIPTION } from "@/lib/structuredData";
import "./globals.css";

const heading = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: "700",
});

const body = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteTitle = "Trevolk — AI Automations for Modern Businesses";
const siteDescription = SITE_DESCRIPTION;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: siteTitle,
  description: siteDescription,
  icons: { icon: "/brand/trevolk-icon.svg" },
  alternates: { canonical: "/" },
  openGraph: {
    siteName: "Trevolk",
    type: "website",
    url: "/",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: { card: "summary_large_image" },
  // Google Search Console's HTML-tag check. Set GOOGLE_SITE_VERIFICATION in Vercel to the code from the tag
  // (only the content="..." value). Not needed if the domain is verified through DNS.
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  }),
};

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
];

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-20 max-w-[1120px] items-center justify-between gap-2 px-4 sm:px-6" aria-label="Primary navigation">
        <Link href="/" className="flex shrink-0 items-center gap-3 rounded-button">
          <span className="sm:hidden"><Logo variant="icon" height={32} priority /></span>
          <span className="hidden sm:block"><Logo variant="primary" height={32} priority /></span>
          <span className="hidden border-l border-border pl-3 text-xs text-slate lg:block">
            Web Development & AI Automations
          </span>
        </Link>

        <div className="flex items-center gap-0 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-button py-2 text-[14px] sm:text-[15px] font-medium text-navy transition-colors hover:bg-blue-tint hover:text-cobalt px-1.5 sm:px-4 ${link.href === "/" ? "hidden sm:inline-block" : ""} ${link.href === "/about" ? "max-[379px]:hidden" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <NavCta />
        </div>
      </nav>
      <span className="scroll-progress" aria-hidden="true" />
    </header>
  );
}

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Spotlight />
        <JsonLd data={[organization(), website()]} />
      </body>
    </html>
  );
}

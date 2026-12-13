/*
 * Structured data (schema.org JSON-LD) for search engines. Nothing here is visible on the page.
 * Every value comes from facts already on the site: contact details, social links, FAQ answers
 * and the services in Sanity. Do not add ratings, reviews, prices or client numbers we do not have.
 */
import { SITE_URL } from "@/lib/site";
import { contact } from "@/lib/contact";
import { socialLinks } from "@/components/socialLinks";

export const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export const SITE_DESCRIPTION =
  "Trevolk builds AI automations that take repetitive work off busy business owners, plus the websites around them. For businesses, creators, and solopreneurs worldwide.";

// Social profile URLs without share-tracking parameters. Real ones, like Facebook's profile id, stay.
const TRACKING_PARAMS = ["si", "sfnsn", "igsh", "skipRedirect"];
// The WhatsApp Business link goes here too, since a ContactPoint's telephone wants a number, not a chat URL.
const sameAs = [
  ...socialLinks.filter(({ href }) => href).map(({ href }) => {
    const url = new URL(href);
    TRACKING_PARAMS.forEach((key) => url.searchParams.delete(key));
    return url.toString();
  }),
  contact.whatsappUrl,
];

export function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Trevolk",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/trevolk-icon-512.png`,
    image: `${SITE_URL}/opengraph-image`,
    description: SITE_DESCRIPTION,
    email: contact.email,
    telephone: `+${contact.whatsappNumber}`,
    address: { "@type": "PostalAddress", addressCountry: "PK" },
    areaServed: "Worldwide",
    knowsAbout: ["AI automation", "Customer support chatbots", "Web development", "MVP development"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: contact.email,
      telephone: `+${contact.whatsappNumber}`,
      availableLanguage: ["English", "Urdu"],
      url: contact.whatsappUrl,
    },
    sameAs,
  };
}

export function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Trevolk",
    url: SITE_URL,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/* Home > Page. `path` is the page's path, such as "/services". */
export function breadcrumb(name, path) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function faqPage(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

/* The services from Sanity as a list of Service entries offered by Trevolk. */
export function serviceList(services) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Trevolk services",
    itemListElement: services.map((service, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: service.name,
        ...(service.description ? { description: service.description } : {}),
        serviceType: service.name,
        provider: { "@id": ORG_ID },
        areaServed: "Worldwide",
        url: `${SITE_URL}/services`,
      },
    })),
  };
}

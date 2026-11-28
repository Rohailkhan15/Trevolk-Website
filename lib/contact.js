/* One place for Trevolk's contact details, used by the contact section, footer and About page. */
export const contact = {
  whatsappDisplay: "0315 8674564",
  whatsappNumber: "923158674564",
  whatsappUrl: "https://wa.me/923158674564",
  email: "trevolk.official@gmail.com",
  location: "Pakistan, working with clients worldwide",
};

export function whatsappLink(text) {
  return text ? `${contact.whatsappUrl}?text=${encodeURIComponent(text)}` : contact.whatsappUrl;
}

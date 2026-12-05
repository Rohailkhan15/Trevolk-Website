/* One place for Trevolk's contact details, used by the contact section, footer, About page and structured data. */
const WHATSAPP_NUMBER = "923158674564";

export const contact = {
  whatsappDisplay: "0315 8674564",
  whatsappNumber: WHATSAPP_NUMBER,
  // WhatsApp Business short link. Every plain "message us on WhatsApp" link uses this.
  whatsappUrl: "https://wa.me/message/NFFTZA5YK4NDC1",
  email: "hello@trevolk.com",
  location: "Pakistan, working with clients worldwide",
};

/*
 * A WhatsApp link. With text, it opens a chat with that message already typed in, which the
 * Business short link cannot do (it ignores ?text=), so that case goes to the number directly.
 * Same account either way. The contact form's fallback relies on this to carry the visitor's message.
 */
export function whatsappLink(text) {
  return text ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : contact.whatsappUrl;
}

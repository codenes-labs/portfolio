/**
 * The ONLY place in the repository that holds the owner's WhatsApp number.
 * The owner authorized it for the Freelancer button (link wa.me) and nowhere else.
 * Import this file only from client code that builds the link on submit, so the
 * number never reaches the HTML, sitemap, JSON-LD, or content files.
 */
export const WHATSAPP_NUMBER = "5588999375708";

export function buildWhatsappUrl(text: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

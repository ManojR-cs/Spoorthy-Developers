/** Business number must be supplied and confirmed by the client. Use digits only. */
const configuredNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

export const BUSINESS_WHATSAPP_NUMBER =
  configuredNumber.length >= 8 && configuredNumber.length <= 15 ? configuredNumber : null;

export function createWhatsAppHref(message: string): string | null {
  if (!BUSINESS_WHATSAPP_NUMBER) return null;
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

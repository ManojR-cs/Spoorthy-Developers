import { CONFIRMED_PRIMARY_PHONE } from "@/lib/contact";

export const BUSINESS_WHATSAPP_NUMBER = `91${CONFIRMED_PRIMARY_PHONE}`;

export function createWhatsAppHref(message: string): string | null {
  if (!BUSINESS_WHATSAPP_NUMBER) return null;
  return `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

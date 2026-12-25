import { CONTACT_CONTENT } from "@/data/siteContent";

/** Client-confirmed primary business and WhatsApp number. */
export const CONFIRMED_PRIMARY_PHONE = "9845261558";
const approvedPhoneNumbers: readonly string[] = CONTACT_CONTENT.phones;

export const BUSINESS_PRIMARY_PHONE = approvedPhoneNumbers.includes(CONFIRMED_PRIMARY_PHONE)
  ? CONFIRMED_PRIMARY_PHONE
  : null;

export const BUSINESS_PRIMARY_PHONE_HREF = BUSINESS_PRIMARY_PHONE
  ? `tel:${BUSINESS_PRIMARY_PHONE}`
  : null;

import { CONTACT_CONTENT } from "@/data/siteContent";

/** Set to one of the approved contact phone numbers after the client designates it as primary. */
const configuredPrimaryPhone = process.env.NEXT_PUBLIC_PRIMARY_PHONE?.replace(/\D/g, "") ?? "";
const approvedPhoneNumbers: readonly string[] = CONTACT_CONTENT.phones;

export const BUSINESS_PRIMARY_PHONE =
  approvedPhoneNumbers.includes(configuredPrimaryPhone) ? configuredPrimaryPhone : null;

export const BUSINESS_PRIMARY_PHONE_HREF = BUSINESS_PRIMARY_PHONE
  ? `tel:+91${BUSINESS_PRIMARY_PHONE}`
  : null;

/** Public contact details are optional and never inferred from the site domain. */
export function getContactEmail(value?: string): string | undefined {
  return value?.trim() || undefined;
}

export const CONTACT_EMAIL = getContactEmail(import.meta.env.VITE_CONTACT_EMAIL);

export function getEmailContactPoint(email?: string) {
  const contactEmail = getContactEmail(email);
  return contactEmail
    ? { contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: contactEmail } }
    : {};
}
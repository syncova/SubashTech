import type { ContactPayload } from '@/types';

/**
 * Builds a `mailto:` draft from a contact submission.
 *
 * The site is a static bundle with no server, so the contact form hands the
 * message to the visitor's own mail client rather than posting it anywhere.
 * Nothing is transmitted by this code — the visitor sends the mail themselves,
 * from their own address, and can edit it first.
 */
export function buildMailtoLink(email: string, payload: ContactPayload): string {
  const body = `${payload.message}\n\n—\n${payload.name}\n${payload.email}`;
  return `mailto:${email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
}

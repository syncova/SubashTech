import type { ContactPayload } from '@/types';

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u;

export const CONTACT_LIMITS = {
  name: { min: 2, max: 80 },
  email: { max: 160 },
  subject: { min: 3, max: 120 },
  message: { min: 20, max: 2000 },
} as const;

/**
 * Contact validation.
 *
 * The site has no server, so this is a courtesy to the visitor rather than a
 * security control: it catches an obvious mistake before their mail client
 * opens. Nothing here protects anything, because nothing is transmitted.
 */
export function validateContact(payload: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  const name = payload.name.trim();
  const email = payload.email.trim();
  const subject = payload.subject.trim();
  const message = payload.message.trim();

  if (name.length < CONTACT_LIMITS.name.min) {
    errors.name = 'Please enter your name.';
  } else if (name.length > CONTACT_LIMITS.name.max) {
    errors.name = `Name must be ${CONTACT_LIMITS.name.max} characters or fewer.`;
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email) || email.length > CONTACT_LIMITS.email.max) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < CONTACT_LIMITS.subject.min) {
    errors.subject = 'Please add a short subject.';
  } else if (subject.length > CONTACT_LIMITS.subject.max) {
    errors.subject = `Subject must be ${CONTACT_LIMITS.subject.max} characters or fewer.`;
  }

  if (message.length < CONTACT_LIMITS.message.min) {
    errors.message = `Please write at least ${CONTACT_LIMITS.message.min} characters.`;
  } else if (message.length > CONTACT_LIMITS.message.max) {
    errors.message = `Message must be ${CONTACT_LIMITS.message.max} characters or fewer.`;
  }

  return errors;
}

export function hasErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0;
}

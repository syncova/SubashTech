import { describe, expect, it } from 'vitest';
import { CONTACT_LIMITS, hasErrors, validateContact } from './validation';
import type { ContactPayload } from '@/types';

const valid: ContactPayload = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'Mobile security role',
  message: 'We are hiring a mobile platform engineer and would like to talk.',
};

describe('validateContact', () => {
  it('accepts a well-formed message', () => {
    expect(hasErrors(validateContact(valid))).toBe(false);
  });

  it('rejects a malformed email address', () => {
    const errors = validateContact({ ...valid, email: 'not-an-email' });
    expect(errors.email).toBeDefined();
  });

  it('rejects a message shorter than the minimum', () => {
    const errors = validateContact({ ...valid, message: 'Too short' });
    expect(errors.message).toContain(String(CONTACT_LIMITS.message.min));
  });

  it('ignores surrounding whitespace when measuring length', () => {
    const errors = validateContact({ ...valid, name: '   A   ' });
    expect(errors.name).toBeDefined();
  });

  it('rejects values past the maximum length', () => {
    const errors = validateContact({
      ...valid,
      subject: 'x'.repeat(CONTACT_LIMITS.subject.max + 1),
    });
    expect(errors.subject).toBeDefined();
  });
});

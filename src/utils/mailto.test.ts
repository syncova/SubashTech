import { describe, expect, it } from 'vitest';
import { buildMailtoLink } from './mailto';
import type { ContactPayload } from '@/types';

const payload: ContactPayload = {
  name: 'Ada Lovelace',
  email: 'ada@example.com',
  subject: 'Mobile platform role',
  message: 'We are hiring and would like to talk.',
};

describe('buildMailtoLink', () => {
  it('addresses the mail to the configured recipient', () => {
    expect(buildMailtoLink('subash@example.com', payload)).toMatch(
      /^mailto:subash@example\.com\?/u,
    );
  });

  it('encodes the subject and body so punctuation survives', () => {
    const link = buildMailtoLink('subash@example.com', {
      ...payload,
      subject: 'Role: React Native & iOS',
    });

    expect(link).toContain(`subject=${encodeURIComponent('Role: React Native & iOS')}`);
    expect(link).not.toContain('Role: React Native & iOS');
  });

  it('signs the body with the sender name and address', () => {
    const link = buildMailtoLink('subash@example.com', payload);
    const body = decodeURIComponent(link.split('body=')[1]);

    expect(body).toContain(payload.message);
    expect(body).toContain(payload.name);
    expect(body).toContain(payload.email);
  });
});

import { describe, expect, it } from 'vitest';
import { contactEmail, contactPhone, githubUsername, siteUrl } from './profile';

/**
 * Regression guard. These defaults previously used `??`, which only falls back
 * on null/undefined. GitHub Actions expands an unset `${{ vars.X }}` to an
 * empty string, so on CI the values resolved to '' — blanking the contact
 * details and disabling the contact form on the deployed site, while every
 * local build looked fine.
 */
describe('build-time configuration', () => {
  it('never resolves to an empty value', () => {
    for (const [name, value] of Object.entries({
      contactEmail,
      contactPhone,
      githubUsername,
      siteUrl,
    })) {
      expect(value, `${name} must never be empty`).not.toBe('');
      expect(value.trim(), `${name} must not be blank`).not.toBe('');
    }
  });

  it('keeps the contact details in a usable shape', () => {
    expect(contactEmail).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/u);
    expect(contactPhone).toMatch(/^\+\d{8,15}$/u);
    expect(siteUrl).toMatch(/^https?:\/\//u);
  });
});

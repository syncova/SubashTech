import { describe, expect, it } from 'vitest';
import { certifications, credentialWalletUrl } from './certifications';

describe('Temenos credentials', () => {
  it('gives all ten certifications an official credential link', () => {
    expect(certifications).toHaveLength(10);
    for (const certification of certifications) {
      expect(certification.credentialUrl).toBeDefined();
    }
  });

  it('points every credential at the issuer, never at this site', () => {
    for (const certification of certifications) {
      expect(certification.credentialUrl).toMatch(
        /^https:\/\/credentials\.temenos\.com\/[0-9a-f-]{36}$/u,
      );
    }
  });

  it('uses a distinct credential for each certification', () => {
    const urls = certifications.map((certification) => certification.credentialUrl);
    expect(new Set(urls).size).toBe(10);
  });

  it('links a public wallet on the issuer domain', () => {
    expect(credentialWalletUrl).toMatch(/^https:\/\/credentials\.temenos\.com\/profile\//u);
  });
});

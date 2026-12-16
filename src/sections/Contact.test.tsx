import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Contact } from './Contact';
import { contactEmail, contactPhone, contactPhoneDisplay } from '@/data/profile';

function renderContact() {
  return render(
    <MemoryRouter>
      <Contact />
    </MemoryRouter>,
  );
}

describe('Contact section', () => {
  it('links the email address as a mailto', () => {
    renderContact();
    const link = screen.getByRole('link', {
      name: (accessibleName) => accessibleName.includes(contactEmail),
    });
    expect(link).toHaveAttribute('href', `mailto:${contactEmail}`);
  });

  it('links the phone number as a tel with the E.164 number', () => {
    renderContact();
    // Matched as a substring: the display number starts with "+", which is not
    // a valid regular expression on its own.
    const link = screen.getByRole('link', {
      name: (accessibleName) => accessibleName.includes(contactPhoneDisplay),
    });
    expect(link).toHaveAttribute('href', `tel:${contactPhone}`);
    // The tel: target must have no spaces, or dialling fails on some handsets.
    expect(contactPhone).toMatch(/^\+\d{8,15}$/u);
  });

  it('opens GitHub and LinkedIn in a new tab with a safe rel', () => {
    renderContact();
    for (const name of [/github/iu, /linkedin/iu]) {
      const link = screen.getByRole('link', { name });
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
    }
  });
});

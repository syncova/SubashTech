import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

/**
 * The contact address is read from the environment when the module is first
 * evaluated, so each test stubs it and re-imports.
 */
async function renderForm(contactEmail: string) {
  vi.resetModules();
  vi.stubEnv('VITE_CONTACT_EMAIL', contactEmail);
  const { ContactForm } = await import('./ContactForm');
  return render(<ContactForm />);
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe('ContactForm', () => {
  it('still renders when the environment supplies no address', async () => {
    // An unset repository variable arrives as an empty string on CI. The
    // published default must take over, or the deployed form disables itself.
    await renderForm('');

    expect(screen.queryByText(/not configured/iu)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /mail client/iu })).toBeInTheDocument();
  });

  it('renders every required field when an address is configured', async () => {
    await renderForm('someone@example.com');

    expect(screen.getByLabelText(/^name/iu)).toBeRequired();
    expect(screen.getByLabelText(/^email/iu)).toBeRequired();
    expect(screen.getByLabelText(/^subject/iu)).toBeRequired();
    expect(screen.getByLabelText(/^message/iu)).toBeRequired();
  });

  it('reports validation errors instead of opening a mail client', async () => {
    await renderForm('someone@example.com');

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /mail client/iu }));

    expect(await screen.findByText(/correct the highlighted fields/iu)).toBeInTheDocument();
  });

  it('never sends anything over the network', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    await renderForm('someone@example.com');

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /mail client/iu }));

    // There is no server: the form hands the message to the visitor's own mail
    // client, so a submission must never produce a request.
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('keeps the honeypot out of the accessibility tree and the tab order', async () => {
    await renderForm('someone@example.com');

    expect(screen.queryByRole('textbox', { name: /company/iu })).not.toBeInTheDocument();
    expect(screen.getByLabelText(/company/iu)).toHaveAttribute('tabindex', '-1');
  });
});

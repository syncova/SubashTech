import { useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { contactEmail } from '@/data/profile';
import { buildMailtoLink } from '@/utils/mailto';
import type { ContactPayload, SubmitState } from '@/types';
import { CONTACT_LIMITS, hasErrors, validateContact } from '@/utils/validation';
import type { ContactErrors } from '@/utils/validation';
import { cn } from '@/utils/cn';

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '', company: '' };

const fieldClasses =
  'w-full rounded-lg border bg-surface px-3 py-2.5 text-sm text-fg placeholder:text-fg-subtle transition-colors focus:outline-none';

/**
 * Contact form.
 *
 * The site is a static bundle with no server, so this composes a message and
 * hands it to the visitor's own mail client. Nothing is transmitted from here,
 * and no success is reported that did not happen — the visitor sends the mail
 * themselves and can edit it first.
 *
 * Validation is therefore a courtesy rather than a control: it catches an
 * obvious mistake before the mail client opens. It is not a security boundary,
 * because there is no server to protect.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState<string>('');
  const formId = useId();
  const startedAt = useRef<number>(Date.now());

  const isDisabled = contactEmail.length === 0;

  function update<K extends keyof ContactPayload>(key: K, value: string) {
    setValues((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContact(values);
    setErrors(validation);
    if (hasErrors(validation)) {
      setState('error');
      setFeedback('Please correct the highlighted fields.');
      return;
    }

    // A filled honeypot, or a submission completed faster than a person could
    // type, is treated as automated. Nothing opens, and the acknowledgement is
    // identical: telling a bot it was detected only teaches it to avoid the
    // trap next time.
    const elapsed = Date.now() - startedAt.current;
    if (values.company || elapsed < 2500) {
      setState('success');
      setFeedback('Thank you — your message has been prepared.');
      setValues(EMPTY);
      return;
    }

    window.location.href = buildMailtoLink(contactEmail, values);
    setState('success');
    setFeedback('Your mail client should now be open with the message ready to send.');
  }

  if (isDisabled) {
    return (
      <div className="rounded-[var(--radius-card)] border border-dashed border-border-strong bg-bg-subtle/40 p-6">
        <h3 className="text-[15px] font-semibold text-fg">Contact form not configured</h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">
          The form needs a contact address (
          <code className="font-mono text-xs">VITE_CONTACT_EMAIL</code>). Until one is set it stays
          disabled rather than quietly discarding messages. The LinkedIn and GitHub links alongside
          this form work regardless.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {/* Honeypot: positioned off-screen and hidden from assistive tech. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor={`${formId}-company`}>Company (leave blank)</label>
        <input
          id={`${formId}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company ?? ''}
          onChange={(event) => update('company', event.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id={`${formId}-name`}
          label="Name"
          error={errors.name}
          value={values.name}
          onChange={(value) => update('name', value)}
          autoComplete="name"
          maxLength={CONTACT_LIMITS.name.max}
          required
        />
        <Field
          id={`${formId}-email`}
          label="Email"
          type="email"
          error={errors.email}
          value={values.email}
          onChange={(value) => update('email', value)}
          autoComplete="email"
          maxLength={CONTACT_LIMITS.email.max}
          required
        />
      </div>

      <Field
        id={`${formId}-subject`}
        label="Subject"
        error={errors.subject}
        value={values.subject}
        onChange={(value) => update('subject', value)}
        maxLength={CONTACT_LIMITS.subject.max}
        required
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${formId}-message`} className="text-sm font-medium text-fg">
          Message <span className="text-fg-subtle">*</span>
        </label>
        <textarea
          id={`${formId}-message`}
          rows={6}
          required
          value={values.message}
          maxLength={CONTACT_LIMITS.message.max}
          onChange={(event) => update('message', event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${formId}-message-error` : `${formId}-message-hint`}
          className={cn(
            fieldClasses,
            'resize-y scrollbar-slim',
            errors.message ? 'border-status-amber' : 'border-border-base focus:border-accent/50',
          )}
        />
        <div className="flex items-center justify-between gap-3">
          {errors.message ? (
            <p id={`${formId}-message-error`} className="text-xs text-status-amber">
              {errors.message}
            </p>
          ) : (
            <p id={`${formId}-message-hint`} className="text-xs text-fg-subtle">
              A short note on the role or project is plenty.
            </p>
          )}
          <span className="shrink-0 font-mono text-[11px] text-fg-subtle">
            {values.message.length}/{CONTACT_LIMITS.message.max}
          </span>
        </div>
      </div>

      <div className="mt-1 flex flex-wrap items-center gap-3">
        <Button type="submit" size="lg">
          <Send size={16} strokeWidth={2} aria-hidden />
          Open in mail client
        </Button>

        <p className="text-xs text-fg-subtle">
          This opens your mail client with the message prepared, so you can review it before
          sending.
        </p>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          'min-h-5 text-sm',
          state === 'success' && 'text-status-teal',
          state === 'error' && 'text-status-amber',
        )}
      >
        {feedback ? (
          <span className="inline-flex items-center gap-1.5">
            {state === 'success' ? (
              <CheckCircle2 size={15} aria-hidden />
            ) : state === 'error' ? (
              <AlertCircle size={15} aria-hidden />
            ) : null}
            {feedback}
          </span>
        ) : null}
      </p>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: 'text' | 'email';
  autoComplete?: string;
  maxLength?: number;
  required?: boolean;
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = 'text',
  autoComplete,
  maxLength,
  required,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-fg">
        {label} {required ? <span className="text-fg-subtle">*</span> : null}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          fieldClasses,
          error ? 'border-status-amber' : 'border-border-base focus:border-accent/50',
        )}
      />
      {error ? (
        <p id={`${id}-error`} className="text-xs text-status-amber">
          {error}
        </p>
      ) : null}
    </div>
  );
}

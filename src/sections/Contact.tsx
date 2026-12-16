import { Mail, MapPin, Phone } from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { Icon } from '@/components/Icon';
import { Reveal } from '@/components/Reveal';
import { Card, Section, SectionHeading } from '@/components/ui';
import { contactEmail, contactPhone, contactPhoneDisplay, socialLinks } from '@/data/profile';

interface Channel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: 'mail' | 'phone';
  external?: boolean;
}

/** Email and phone are rendered only when configured; neither is a placeholder. */
const directChannels: Channel[] = [
  ...(contactEmail
    ? [
        {
          id: 'email',
          label: 'Email',
          value: contactEmail,
          href: `mailto:${contactEmail}`,
          icon: 'mail' as const,
        },
      ]
    : []),
  ...(contactPhone
    ? [
        {
          id: 'phone',
          label: 'Phone',
          value: contactPhoneDisplay,
          href: `tel:${contactPhone}`,
          icon: 'phone' as const,
        },
      ]
    : []),
];

export function Contact() {
  return (
    <Section id="contact" width="wide">
      <SectionHeading
        id="contact"
        index="11"
        eyebrow="Contact"
        title="Have a product to build? Let’s engineer it."
        description="Open to conversations about end-to-end product engineering, mobile platform work, application security, enterprise digital banking and agentic AI."
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-6">
        <div className="flex flex-col gap-4">
          <Reveal>
            <Card className="p-5 sm:p-6">
              <h3 className="font-mono text-label uppercase text-fg-subtle">Direct</h3>
              <ul className="mt-4 flex flex-col gap-2">
                {directChannels.map((channel) => (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      className="group flex items-center gap-3 rounded-lg border border-border-base bg-bg-subtle/50 px-3.5 py-3 transition-colors duration-200 hover:border-accent-line hover:bg-accent-soft"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-base bg-surface text-accent">
                        {channel.icon === 'mail' ? (
                          <Mail size={16} strokeWidth={1.75} aria-hidden />
                        ) : (
                          <Phone size={16} strokeWidth={1.75} aria-hidden />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-fg">{channel.label}</span>
                        <span className="block truncate font-mono text-xs text-fg-muted">
                          {channel.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}

                {socialLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-lg border border-border-base bg-bg-subtle/50 px-3.5 py-3 transition-colors duration-200 hover:border-accent-line hover:bg-accent-soft"
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border-base bg-surface text-accent">
                        <Icon name={link.icon} size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-fg">{link.label}</span>
                        <span className="block truncate font-mono text-xs text-fg-muted">
                          {link.handle}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card tone="quiet" className="p-5 sm:p-6">
              <h3 className="inline-flex items-center gap-2 font-mono text-label uppercase text-fg-subtle">
                <MapPin size={12} aria-hidden />
                Working from
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                India, with enterprise digital banking delivery exposure in Malaysia. Open to roles
                across India, Singapore and Malaysia, and to remote engagements.
              </p>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.06}>
          <Card tone="feature" className="h-full p-5 pl-6 sm:p-7 sm:pl-8">
            <h3 className="text-xl font-semibold text-fg">Send a message</h3>
            <p className="mt-1.5 text-sm text-fg-muted">
              Fields marked with an asterisk are required.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

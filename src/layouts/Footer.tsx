import { Link } from 'react-router-dom';
import { Mail, Phone } from 'lucide-react';
import {
  contactEmail,
  contactPhone,
  contactPhoneDisplay,
  profile,
  socialLinks,
} from '@/data/profile';
import { Icon } from '@/components/Icon';
import { Container } from '@/components/ui/Container';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-10 border-t border-border-base bg-bg-elevated/40">
      <Container width="wide">
        <div className="flex flex-col gap-10 py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <div>
              <p className="font-mono text-label uppercase text-accent">Available for work</p>
              <p className="mt-4 max-w-[22ch] font-display text-3xl font-semibold tracking-[-0.03em] text-fg sm:text-4xl">
                Let’s talk about the role.
              </p>
              <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-fg-muted">
                {profile.title}. Currently at {profile.employer}, working on secure enterprise
                mobile banking and Agentic AI.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <nav aria-label="Contact">
                <h2 className="font-mono text-label uppercase text-fg-subtle">Contact</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {contactEmail ? (
                    <li>
                      <a
                        href={`mailto:${contactEmail}`}
                        className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        <Mail size={14} strokeWidth={1.75} aria-hidden />
                        <span className="link-underline break-all">{contactEmail}</span>
                      </a>
                    </li>
                  ) : null}
                  {contactPhone ? (
                    <li>
                      <a
                        href={`tel:${contactPhone}`}
                        className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        <Phone size={14} strokeWidth={1.75} aria-hidden />
                        <span className="link-underline font-mono">{contactPhoneDisplay}</span>
                      </a>
                    </li>
                  ) : null}
                  {socialLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        <Icon name={link.icon} size={14} />
                        <span className="link-underline">{link.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <nav aria-label="Site">
                <h2 className="font-mono text-label uppercase text-fg-subtle">Explore</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {[
                    { to: '/projects', label: 'Projects' },
                    { to: '/#certifications', label: 'Certifications' },
                    { to: '/#resume', label: 'Resume' },
                    { to: '/blog', label: 'Writing' },
                  ].map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="text-sm text-fg-muted transition-colors hover:text-fg"
                      >
                        <span className="link-underline">{item.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="rule-fade" />

          <div className="flex flex-col gap-3 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {year} {profile.name}. All rights reserved.
            </p>
            <p className="font-mono">React · TypeScript · Tailwind · NestJS</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

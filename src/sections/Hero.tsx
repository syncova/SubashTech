import { ArrowDown, ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { m } from 'framer-motion';
import { HeroBackground } from '@/components/HeroBackground';
import { SkillShowcase } from '@/components/SkillShowcase';
import { TechMarquee } from '@/components/TechMarquee';
import { Icon } from '@/components/Icon';
import { Button, ButtonLink, Container } from '@/components/ui';
import { contactEmail, profile, socialLinks } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { durationSince } from '@/utils/format';

export function Hero() {
  const reduced = useReducedMotion();

  function scrollTo(hash: string) {
    document.querySelector(hash)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }

  /** Entrance only — the page is readable at rest if motion is reduced. */
  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section id="home" className="relative overflow-hidden" aria-labelledby="home-heading">
      <HeroBackground />

      <Container width="wide">
        <div className="grid items-center gap-10 pt-6 pb-14 sm:gap-12 sm:pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-14 lg:pt-12 lg:pb-20">
          {/* ---- Column 1: the claim ---- */}
          <div>
            <m.div {...rise(0)} className="flex flex-wrap items-center gap-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-border-base bg-surface/80 px-3 py-1 font-mono text-[11px] text-fg-muted backdrop-blur">
                <span className="size-1.5 rounded-full bg-status-teal" aria-hidden />
                {profile.employer}
                <span className="text-border-strong" aria-hidden>
                  ·
                </span>
                <span data-tabular>{durationSince(profile.employmentStart)}</span> in digital
                banking
              </p>
              <p className="inline-flex items-center gap-1.5 rounded-full border border-border-base bg-surface/80 px-3 py-1 font-mono text-[11px] text-fg-muted backdrop-blur">
                <MapPin size={11} aria-hidden />
                {profile.location}
              </p>
            </m.div>

            {/* The name is the h1: it is what the page is, and it is what a
                search result should carry. The positioning claim sits directly
                beneath it, where it reads as a statement about the name. */}
            <m.h1 {...rise(0.07)} id="home-heading" className="mt-7 text-hero font-semibold">
              <span className="text-gradient">{'Subash '}</span>
              <br />
              <span className="text-gradient">Muthusamy</span>
            </m.h1>

            <m.p
              {...rise(0.12)}
              className="mt-6 max-w-[34ch] text-[19px] leading-snug font-semibold text-balance text-fg sm:text-[21px]"
            >
              {profile.headline}
            </m.p>

            <m.ul
              {...rise(0.18)}
              className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-medium text-fg-muted"
            >
              {profile.roles.map((role, index) => (
                <li key={role} className="flex items-center gap-2.5">
                  {index > 0 ? (
                    <span className="text-border-strong" aria-hidden>
                      ·
                    </span>
                  ) : null}
                  {role}
                </li>
              ))}
            </m.ul>

            <m.p
              {...rise(0.22)}
              className="mt-4 max-w-[60ch] text-[14px] leading-[1.75] text-fg-muted"
            >
              {profile.intro}
            </m.p>

            <m.div {...rise(0.28)} className="mt-9 flex flex-wrap items-center gap-2.5">
              <Button size="lg" onClick={() => scrollTo('#projects')}>
                Explore engineering work
                <ArrowDown size={16} strokeWidth={2} aria-hidden />
              </Button>
              <Button variant="secondary" size="lg" onClick={() => scrollTo('#resume')}>
                <Download size={16} strokeWidth={2} aria-hidden />
                View resume
              </Button>
            </m.div>

            <m.div
              {...rise(0.35)}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border-base pt-6"
            >
              {socialLinks.map((link) => (
                <ButtonLink
                  key={link.id}
                  href={link.href}
                  external
                  variant="bare"
                  size="sm"
                  className="group gap-1.5 px-0 text-fg-muted hover:text-fg"
                >
                  <Icon name={link.icon} size={15} />
                  <span className="link-underline">{link.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="text-fg-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </ButtonLink>
              ))}

              {/* Contact left the button row; it stays reachable here. */}
              <ButtonLink
                href={`mailto:${contactEmail}`}
                variant="bare"
                size="sm"
                className="group gap-1.5 px-0 text-fg-muted hover:text-fg"
              >
                <Mail size={15} aria-hidden />
                <span className="link-underline">Email</span>
              </ButtonLink>
            </m.div>
          </div>

          {/* ---- Column 2: the evidence ---- */}
          <m.div
            {...(reduced
              ? {}
              : {
                  initial: { opacity: 0, y: 24 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] as const },
                })}
            className="lg:pl-2"
          >
            <SkillShowcase />
          </m.div>
        </div>
      </Container>

      {/* Full-width technology rail closing the hero. */}
      <div className="flex h-14 items-center border-y border-border-base bg-bg-subtle/30">
        <Container width="wide" className="px-0 sm:px-0">
          <TechMarquee />
        </Container>
      </div>
    </section>
  );
}

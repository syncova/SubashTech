import type { IconName } from '@/types';

/**
 * Single source of truth for personal branding.
 *
 * Only verified facts belong here. Anything unconfirmed (exact designation,
 * on-site assignment dates, education) is deliberately absent rather than
 * approximated — see docs/content-guidelines.md.
 */
export const profile = {
  name: 'Subash Muthusamy',
  displayName: 'Subash M',
  initials: 'SM',
  title: 'Mobile Platform & Application Security Engineer',
  titleFull:
    'Mobile Platform & Application Security Engineer · Full Stack Engineer · Agentic AI Engineer',
  roles: [
    'Mobile Platform & Application Security Engineer',
    'Full Stack Engineer',
    'Agentic AI Engineer',
  ],
  intro:
    'I build secure enterprise mobile applications, native mobile security frameworks and intelligent AI-powered workflows. My experience spans Android, iOS, React Native, Temenos digital banking, application security, backend integration and Agentic AI.',
  positioning:
    'Enterprise software engineer specialising in secure digital banking applications, mobile platform engineering, native security frameworks, enterprise integrations and Agentic AI development.',
  employer: 'Aspire Systems Pvt. Ltd.',
  employmentStart: '2024-01',
  experienceSummary: 'Nearly 3 years',
  interests: [
    'Agentic AI',
    'Generative AI',
    'Mobile platform engineering',
    'Mobile application security',
    'Enterprise digital banking',
    'Backend engineering',
    'Distributed systems',
    'Data engineering',
  ],
} as const;

export interface SocialLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: IconName;
  readonly handle: string;
}

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Subashtech14',
    icon: 'github',
    handle: 'Subashtech14',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/subash-m-28a8472b7',
    icon: 'linkedin',
    handle: 'subash-m',
  },
];

/**
 * Public contact details, supplied by Subash for publication.
 *
 * Both can be overridden per environment (VITE_CONTACT_EMAIL /
 * VITE_CONTACT_PHONE). Setting either to an empty string hides that row
 * everywhere rather than rendering a placeholder.
 */
export const contactEmail: string = import.meta.env.VITE_CONTACT_EMAIL ?? 'subashtech14@gmail.com';

/** E.164 form, used for the tel: link. */
export const contactPhone: string = import.meta.env.VITE_CONTACT_PHONE ?? '+916383059983';

/** Display form of the same number. */
export const contactPhoneDisplay = '+91 63830 59983';

export const githubUsername: string = import.meta.env.VITE_GITHUB_USERNAME || 'Subashtech14';

export const siteUrl: string = import.meta.env.VITE_SITE_URL || 'https://subashm.dev';

export const seo = {
  title: 'Subash Muthusamy | Mobile Platform Engineer | Application Security | Agentic AI',
  description:
    'Explore the engineering portfolio of Subash Muthusamy, specializing in secure mobile platforms, React Native, Android, iOS, Temenos digital banking, application security and Agentic AI.',
  shortTitle: 'Subash M — Engineering Portfolio',
} as const;

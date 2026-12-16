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
  /** The hero claim: what the engineering is for, not what the tools are. */
  headline: 'Engineering products. Owning outcomes. Delivering at scale.',
  location: 'India',
  titleFull:
    'Software Engineer · End-to-End Product Engineering · Mobile Platforms · Application Security · Full Stack · Agentic AI',
  roles: [
    'Mobile Platform & Application Security Engineer',
    'Full Stack Engineer',
    'Agentic AI Engineer',
  ],
  intro:
    'I build digital banking applications through every layer they are made of — React Native product code, native Android and iOS implementations, and a shared security core written in C — for an investment banking programme delivered to a Malaysian financial institution. Alongside that delivery I build agentic AI systems: LangGraph orchestration and retrieval pipelines inside enterprise Java services.',
  positioning:
    'Enterprise software engineer specialising in secure digital banking applications, mobile platform engineering, native security frameworks, enterprise integrations and Agentic AI development.',
  employer: 'Aspire Systems Pvt. Ltd.',
  employmentStart: '2024-01',
  experienceSummary: '3+ years',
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
 * Reads a build-time value, falling back when it is absent OR blank.
 *
 * `??` is deliberately not used for these: GitHub Actions expands an unset
 * `${{ vars.X }}` to an empty string rather than undefined, so `?? fallback`
 * never fired on CI. That blanked the contact details on the deployed site
 * and disabled the contact form, while everything worked locally.
 */
function configured(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : fallback;
}

/** Public contact details, supplied by Subash for publication. */
export const contactEmail: string = configured(
  import.meta.env.VITE_CONTACT_EMAIL,
  'subashtech14@gmail.com',
);

/** E.164 form, used for the tel: link. */
export const contactPhone: string = configured(import.meta.env.VITE_CONTACT_PHONE, '+916383059983');

/** Display form of the same number. */
export const contactPhoneDisplay = '+91 63830 59983';

export const githubUsername: string = configured(
  import.meta.env.VITE_GITHUB_USERNAME,
  'Subashtech14',
);

export const siteUrl: string = configured(import.meta.env.VITE_SITE_URL, 'https://subashm.dev');

export const seo = {
  title: 'Subash Muthusamy | Mobile Platform Engineer | Application Security | Agentic AI',
  description:
    'Explore the engineering portfolio of Subash Muthusamy, specializing in secure mobile platforms, React Native, Android, iOS, Temenos digital banking, application security and Agentic AI.',
  shortTitle: 'Subash M — Engineering Portfolio',
} as const;

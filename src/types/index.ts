/**
 * Shared domain types.
 *
 * The content modules in src/data implement these shapes. Keeping the types
 * separate from the data means a collection could move to an HTTP source
 * later without component code changing.
 */

/** Delivery state of a piece of work. Never render "planned" work as shipped. */
export type ProjectStatus = 'completed' | 'in-progress' | 'planned' | 'learning';

/**
 * How deep the experience with a technology actually goes.
 * Used instead of proficiency percentages, which cannot be substantiated.
 */
export type SkillLevel = 'production' | 'hands-on' | 'exposure' | 'learning';

export interface SkillLevelMeta {
  readonly id: SkillLevel;
  readonly label: string;
  readonly description: string;
}

export interface Skill {
  readonly name: string;
  readonly level: SkillLevel;
  /** Optional one-line note shown on the skill chip's tooltip. */
  readonly note?: string;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  /** Lucide icon name resolved in src/components/Icon.tsx. */
  readonly icon: IconName;
  readonly skills: readonly Skill[];
}

/**
 * A distinct project worked on inside a role. The timeline nests these under
 * the employer, because the engagements overlap in time and each has its own
 * platform and body of work.
 */
export interface Engagement {
  readonly id: string;
  readonly name: string;
  /** The platform or stack the engagement runs on. */
  readonly platform: string;
  /**
   * Period as supplied. Where an exact start month was not confirmed this is a
   * duration ("Approx. 1 year") rather than an invented date range.
   */
  readonly period: string;
  readonly ongoing: boolean;
  readonly summary: string;
  readonly contributions: readonly ContributionGroup[];
  readonly technologies: readonly string[];
  readonly icon: IconName;
}

export interface ContributionGroup {
  readonly area: string;
  readonly items: readonly string[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly employmentType: string;
  readonly domain: string;
  readonly location: string;
  readonly start: string;
  readonly end: string | null;
  readonly summary: string;
  readonly engagements: readonly Engagement[];
  readonly technologies: readonly string[];
}

export interface ProjectLink {
  readonly label: string;
  readonly href: string;
}

export interface ArchitectureLayer {
  readonly name: string;
  readonly detail: string;
}

export interface CaseStudySection {
  readonly heading: string;
  readonly body: readonly string[];
  readonly bullets?: readonly string[];
}

export interface Project {
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly status: ProjectStatus;
  /** Shown on the detail page when the status needs a qualifier. */
  readonly statusNote?: string;
  readonly context: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly features: readonly string[];
  readonly icon: IconName;
  readonly featured: boolean;
  readonly architecture?: readonly ArchitectureLayer[];
  readonly caseStudy?: readonly CaseStudySection[];
  readonly links?: readonly ProjectLink[];
}

export type CertificationCategoryId =
  'digital-banking' | 'technical-development' | 'functional-implementation' | 'project-management';

export interface CertificationCategory {
  readonly id: CertificationCategoryId;
  readonly title: string;
  readonly description: string;
}

export interface Certification {
  readonly id: string;
  /** Official certificate title, reproduced exactly. */
  readonly name: string;
  readonly issuer: string;
  readonly category: CertificationCategoryId;
  readonly focus: string;
  /**
   * Supplied later. The UI renders a verification link only when this is a
   * non-empty string, and never shows a "verified" badge otherwise.
   */
  readonly credentialUrl?: string;
  /** Path under /public/certificates once the real certificate is uploaded. */
  readonly imageUrl?: string;
}

export type ResumeVariantId = 'ai-engineering' | 'mobile-security' | 'digital-banking';

export interface ResumeVariant {
  readonly id: ResumeVariantId;
  readonly title: string;
  readonly description: string;
  /** Public path of the PDF. Availability is probed at runtime. */
  readonly file: string;
  readonly focus: readonly string[];
}

export interface BlogPost {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly publishedAt: string;
  readonly readingMinutes: number;
  readonly tags: readonly string[];
  /** Markdown/MDX body. Loaded lazily once articles exist. */
  readonly body?: string;
}

export interface BlogTopic {
  readonly area: string;
  readonly topics: readonly string[];
}

/** GitHub's GET /users/:user/repos, narrowed to the fields the UI renders. */
export interface GitHubRepository {
  readonly id: number;
  readonly name: string;
  readonly description: string | null;
  readonly htmlUrl: string;
  readonly language: string | null;
  readonly stars: number;
  readonly forks: number;
  readonly topics: readonly string[];
  readonly updatedAt: string;
  readonly isFork: boolean;
}

export interface ContactPayload {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
  /** Honeypot: must stay empty. Real users never see this field. */
  readonly company?: string;
}

export type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

export type IconName =
  | 'activity'
  | 'blocks'
  | 'bot'
  | 'brain'
  | 'cloud'
  | 'code'
  | 'cpu'
  | 'database'
  | 'file-text'
  | 'gauge'
  | 'git-branch'
  | 'github'
  | 'layers'
  | 'layout-dashboard'
  | 'linkedin'
  | 'mail'
  | 'scan-line'
  | 'server'
  | 'shield'
  | 'shield-check'
  | 'smartphone'
  | 'sparkles'
  | 'terminal'
  | 'workflow';

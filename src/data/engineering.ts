import type { IconName } from '@/types';

/**
 * Engineering approach, delivery method and standards.
 *
 * This module describes *how* the work is done, not what was shipped — no
 * counts, no outcomes, no claims that belong to a team rather than to Subash.
 * Each phase below maps to work that appears in the experience and project
 * data; nothing here asserts sole ownership of a delivery.
 */

export interface LifecyclePhase {
  readonly id: string;
  readonly title: string;
  readonly detail: string;
  readonly icon: IconName;
}

/**
 * The nine phases of taking a requirement to a running product. Ordered as
 * the work actually happens, not as an idealised waterfall: security and
 * testing appear where they are performed, not bolted on at the end.
 */
export const lifecyclePhases: readonly LifecyclePhase[] = [
  {
    id: 'understand',
    title: 'Understand the business problem',
    detail:
      'Banking requirements arrive as regulatory obligations, customer journeys and platform constraints. Reading them as engineering problems — before any design — is what stops a technically correct build from solving the wrong thing.',
    icon: 'brain',
  },
  {
    id: 'translate',
    title: 'Translate requirements into a technical solution',
    detail:
      'Turning a journey or a control requirement into interfaces, data flows and platform responsibilities, and naming the open questions early rather than discovering them during integration.',
    icon: 'file-text',
  },
  {
    id: 'design',
    title: 'Design maintainable architecture',
    detail:
      'Deciding where logic belongs: one shared implementation behind a typed contract rather than per-platform duplicates, and boundaries that let one layer change without the others following it.',
    icon: 'layers',
  },
  {
    id: 'build',
    title: 'Build across mobile, native and backend',
    detail:
      'React Native product code, native Android and iOS implementations, C and C++ where the platform demands it, and Spring Boot or NestJS services behind them.',
    icon: 'code',
  },
  {
    id: 'integrate',
    title: 'Integrate enterprise systems and APIs',
    detail:
      'Identity providers, KYC vendors, CRM, analytics, payment rails and the Temenos platform itself — each with its own contract, failure modes and session semantics to respect.',
    icon: 'workflow',
  },
  {
    id: 'secure',
    title: 'Implement security at every layer',
    detail:
      'Runtime integrity and hardening in the native layer, token validation in the middleware, transport protection in between, and controls mapped against OWASP MASVS and BNM RMiT expectations.',
    icon: 'shield-check',
  },
  {
    id: 'verify',
    title: 'Automate testing and validation',
    detail:
      'One automation framework covering web, Android, iOS and API, plus penetration testing on the native builds and dependency scanning to keep attack surface visible between releases.',
    icon: 'activity',
  },
  {
    id: 'release',
    title: 'Build and release reliably',
    detail:
      'Pipelines that produce the same artefact every time: Temenos AppFactory for mobile builds, Gradle, Maven and CMake underneath, and GitHub Actions for the web surface.',
    icon: 'git-branch',
  },
  {
    id: 'operate',
    title: 'Troubleshoot and improve',
    detail:
      'Following a defect to the layer that actually owns it — a capture-session conflict, a Hermes resolution failure, a token lifetime — and documenting what was found so the next person does not repeat the hunt.',
    icon: 'gauge',
  },
];

export interface DeliveryStage {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
}

/** The delivery path a change travels, from a written requirement to support. */
export const deliveryStages: readonly DeliveryStage[] = [
  {
    id: 'requirement',
    label: 'Requirement analysis',
    detail: 'Clarify scope, constraints and acceptance before estimating.',
  },
  {
    id: 'design',
    label: 'Technical design',
    detail: 'Interfaces, data shapes and platform responsibilities written down.',
  },
  {
    id: 'architecture',
    label: 'Architecture',
    detail: 'Boundaries chosen so one layer can change without the rest.',
  },
  {
    id: 'development',
    label: 'Development',
    detail: 'Implementation across the product, native and service layers.',
  },
  {
    id: 'integration',
    label: 'Integration',
    detail: 'Enterprise systems, vendor SDKs and platform services wired in.',
  },
  {
    id: 'security',
    label: 'Security validation',
    detail: 'Static analysis triage, VAPT on both builds, and remediation.',
  },
  {
    id: 'testing',
    label: 'Automated testing',
    detail: 'Regression coverage across web, Android, iOS and API.',
  },
  {
    id: 'cicd',
    label: 'CI/CD',
    detail: 'Repeatable builds and signed artefacts from the pipeline.',
  },
  {
    id: 'release',
    label: 'Release',
    detail: 'Versioned, documented and handed over in a known state.',
  },
  {
    id: 'support',
    label: 'Production support',
    detail: 'Triage, root cause and the fix that closes it properly.',
  },
];

export interface DeliveryPrinciple {
  readonly title: string;
  readonly detail: string;
  readonly icon: IconName;
}

/**
 * What "delivered" means in practice. Written as commitments, not as
 * achievements: a reader can test every one of these in an interview.
 */
export const deliveryPrinciples: readonly DeliveryPrinciple[] = [
  {
    title: 'Ownership of the deliverable',
    detail:
      'Taking a piece of work from requirement to release and staying with it through production issues, rather than handing it over at the end of the coding task.',
    icon: 'workflow',
  },
  {
    title: 'Blockers raised early',
    detail:
      'A platform limitation or a missing vendor contract surfaces at the point it is found, when the plan can still absorb it — not at the end of the sprint.',
    icon: 'activity',
  },
  {
    title: 'Risk stated plainly',
    detail:
      'Compatibility impact assessed before a platform upgrade, and migrations that have not been carried out described as planned rather than done.',
    icon: 'shield',
  },
  {
    title: 'Quality verified, not assumed',
    detail:
      'Automation covering the regression path, security testing on the real builds, and findings tracked through to remediation.',
    icon: 'gauge',
  },
  {
    title: 'Documentation as part of done',
    detail:
      'API behaviour captured during system integration testing, and architecture decisions written where the next engineer will look for them.',
    icon: 'file-text',
  },
  {
    title: 'Collaboration across teams',
    detail:
      'Working with client, platform and QA teams across an international delivery — the work is shared, and the account of it should say so.',
    icon: 'layout-dashboard',
  },
];

export interface EngineeringStandard {
  readonly title: string;
  readonly detail: string;
}

export interface StandardGroup {
  readonly id: string;
  readonly title: string;
  readonly icon: IconName;
  readonly standards: readonly EngineeringStandard[];
}

/** The practices the code and the pipeline are held to. */
export const standardGroups: readonly StandardGroup[] = [
  {
    id: 'architecture',
    title: 'Architecture & code',
    icon: 'layers',
    standards: [
      {
        title: 'Clean separation of concerns',
        detail: 'Platform adapters stay thin; shared logic has exactly one implementation.',
      },
      {
        title: 'SOLID in practice',
        detail: 'Interfaces that callers depend on, not concrete platform types.',
      },
      {
        title: 'Reusable components',
        detail: 'A typed bridge and a component library used across surfaces, not copied.',
      },
      {
        title: 'Explicit API contracts',
        detail: 'Request and response shapes agreed and documented before integration.',
      },
    ],
  },
  {
    id: 'security',
    title: 'Secure by design',
    icon: 'shield-check',
    standards: [
      {
        title: 'Security in the design, not after it',
        detail: 'Integrity, session and transport decisions made while the layer is designed.',
      },
      {
        title: 'Controls mapped to standards',
        detail: 'OWASP MASVS, Mobile Top 10 and BNM RMiT used as the checklist.',
      },
      {
        title: 'Findings tracked to closure',
        detail: 'Static analysis and VAPT output triaged, remediated and re-verified.',
      },
      {
        title: 'Dependencies kept visible',
        detail: 'Vulnerability and unused-dependency scanning run against the codebase.',
      },
    ],
  },
  {
    id: 'delivery',
    title: 'Delivery & operations',
    icon: 'git-branch',
    standards: [
      {
        title: 'Version control discipline',
        detail: 'Reviewable history, with changes scoped to what they claim to do.',
      },
      {
        title: 'Automated pipelines',
        detail: 'Builds and releases produced by the pipeline, not by a workstation.',
      },
      {
        title: 'Automated regression testing',
        detail: 'One framework across web, Android, iOS and API, run before release.',
      },
      {
        title: 'Performance considered at the layer that owns it',
        detail: 'Decoding moved to native code where the JavaScript path could not meet it.',
      },
    ],
  },
];

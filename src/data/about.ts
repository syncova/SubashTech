import type { IconName } from '@/types';

export interface Capability {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
  /** The work that substantiates the capability, named so it can be checked. */
  readonly evidence: string;
}

/**
 * The narrative for the About section. Written as a professional journey,
 * with no invented milestones, awards or business outcomes.
 */
export const aboutNarrative: readonly string[] = [
  'I engineer the part of enterprise banking that customers hold in their hands. Since January 2024 I have been at Aspire Systems, delivering digital banking applications for an investment banking programme serving a Malaysian financial institution — work that runs from React Native product code, through native Android and iOS implementations, down to a security core written in C.',
  'That range is deliberate. A mobile banking defect rarely stays inside one layer: a frozen camera preview resolves to a capture-session conflict, a broken build to a Hermes resolution problem, and a security requirement to native code that must behave identically on both platforms. Tracing a problem across the React Native bridge, into Objective-C or JNI, and out to the Temenos platform is what keeps such defects fixable in place rather than escalated.',
  'My principal focus is the native mobile security framework: a single C core for root, jailbreak, emulator, debugger, hooking and tampering detection, exposed to Android through JNI and to iOS as an XCFramework, behind one typed bridge. Alongside it I implement JWT and OAuth 2.0 validation in Temenos Fabric preprocessors, triage static analysis findings, and map application controls to OWASP MASVS and BNM RMiT requirements.',
  'In parallel I build Agentic AI systems: LangGraph orchestration, LangChain4j within a Spring Boot service, and retrieval pipelines where embedding and reranking quality determines whether an answer is grounded. It is the direction I am taking my engineering next — the same approach to layered systems, applied to agents and retrieval rather than bridges and frameworks.',
];

export const capabilities: readonly Capability[] = [
  {
    id: 'product-engineering',
    title: 'Product engineering',
    description:
      'Taking a banking requirement from analysis to a released build: journeys, integrations, the native work underneath and the pipeline that ships it.',
    evidence: 'Digital banking journeys · secure messaging · onboarding and KYC integration',
    icon: 'blocks',
  },
  {
    id: 'system-architecture',
    title: 'System architecture',
    description:
      'Deciding where logic lives and what each layer is responsible for, so a change in one does not propagate through the rest.',
    evidence: 'One C core behind a typed bridge · JNI and XCFramework adapters · Fabric services',
    icon: 'layers',
  },
  {
    id: 'full-stack',
    title: 'Full-stack development',
    description:
      'Services, contracts and data behind the product surface, built to the same standard as what sits in front of them.',
    evidence: 'Spring Boot · NestJS · REST contracts · MySQL and PostgreSQL · Databricks',
    icon: 'server',
  },
  {
    id: 'mobile-platform',
    title: 'Mobile platform engineering',
    description:
      'React Native, native Android and iOS: bridges, native modules, build systems and the defects that live between the layers.',
    evidence: 'React Native · Objective-C · Swift · Kotlin · JNI · Hermes · Gradle and CMake',
    icon: 'smartphone',
  },
  {
    id: 'security-engineering',
    title: 'Security engineering',
    description:
      'Runtime integrity and hardening in the native layer, identity-aware validation in the middleware, and testing that proves both.',
    evidence: 'Shared C security core · VAPT and remediation · OWASP MASVS and BNM RMiT mapping',
    icon: 'shield-check',
  },
  {
    id: 'ai-automation',
    title: 'AI & automation engineering',
    description:
      'Agent orchestration and retrieval inside enterprise services, and the test automation that keeps releases verifiable.',
    evidence: 'LangGraph · LangChain4j · RAG with BGE-M3 · Appium, Playwright and API automation',
    icon: 'bot',
  },
];

/** Verifiable facts only — no fabricated counts or statistics. */
export const quickFacts: readonly { label: string; value: string }[] = [
  { label: 'Current role', value: 'Analyst — BFS, Aspire Systems' },
  { label: 'Since', value: 'January 2024' },
  { label: 'Domain', value: 'Enterprise digital banking' },
  { label: 'Delivery exposure', value: 'India · Malaysia' },
  { label: 'Certifications', value: '10 Temenos certifications' },
];

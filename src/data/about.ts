import type { IconName } from '@/types';

export interface Capability {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: IconName;
}

/**
 * The narrative for the About section. Written as a professional journey,
 * with no invented milestones, awards or business outcomes.
 */
export const aboutNarrative: readonly string[] = [
  'I work on the part of enterprise banking that people actually hold in their hands. Since January 2024 I have been at Aspire Systems, building digital banking applications for an investment banking programme delivered to a Malaysian financial institution — work that runs from React Native product screens down through native Android and iOS code to a security core written in C.',
  'That range is deliberate. A mobile banking defect rarely stays inside one layer: a frozen camera preview turns out to be a capture-session conflict, a broken build turns out to be a Hermes resolution problem, and a security requirement turns out to need native code on both platforms that behaves identically. Being able to follow a problem across the React Native bridge, into Objective-C or JNI, and out to the Temenos platform is what makes those defects fixable rather than escalatable.',
  'The work I am most invested in is the native mobile security framework — one C core for root, jailbreak, emulator, debugger, hooking and tampering detection, reaching Android through JNI and iOS as an XCFramework, with a single typed bridge above it. Alongside it, I implement JWT and OAuth 2.0 validation in Temenos Fabric preprocessors, triage static analysis findings, and map application controls against OWASP MASVS and BNM RMiT requirements.',
  'In parallel I build Agentic AI systems: LangGraph orchestration, LangChain4j inside a Spring Boot service, and retrieval pipelines where embedding and reranking quality decides whether an answer is grounded. It is the direction I am taking my engineering next — the same instinct for layered systems, applied to agents and retrieval instead of bridges and frameworks.',
];

export const capabilities: readonly Capability[] = [
  {
    id: 'mobile-platform',
    title: 'Mobile platform engineering',
    description:
      'React Native, native Android and iOS. Bridges, native modules, build systems and the defects that live between layers.',
    icon: 'smartphone',
  },
  {
    id: 'application-security',
    title: 'Native application security',
    description:
      'A shared C security core across JNI and XCFramework, runtime integrity verification and mobile hardening.',
    icon: 'shield-check',
  },
  {
    id: 'digital-banking',
    title: 'Enterprise digital banking',
    description:
      'Temenos Quantum, Infinity and Fabric delivery, banking API integration and QR payment journeys.',
    icon: 'blocks',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI engineering',
    description:
      'LangGraph agent orchestration, tool execution and RAG pipelines integrated into enterprise backends.',
    icon: 'bot',
  },
  {
    id: 'backend',
    title: 'Backend & integration',
    description:
      'Spring Boot and NestJS services, REST contracts, identity-aware middleware and token validation.',
    icon: 'server',
  },
  {
    id: 'data',
    title: 'Data engineering',
    description:
      'Databricks medallion pipelines and relational modelling that feed recommendation and AI workloads.',
    icon: 'database',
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

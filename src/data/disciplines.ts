import { skillCategories } from './skills';
import type { IconName } from '@/types';

/**
 * The five disciplines shown in the rotating showcase.
 *
 * Each card groups work that already appears elsewhere on the site — the rows
 * describe real capability areas and the chips are drawn from the skills data,
 * so a card cannot claim a technology the skills section does not list.
 */
export interface DisciplineRow {
  readonly label: string;
  readonly detail: string;
  /** Marks the row that carries the most weight for this discipline. */
  readonly lead?: boolean;
}

export interface Discipline {
  readonly id: string;
  /** Monospace label in the card's title bar. */
  readonly handle: string;
  readonly title: string;
  readonly summary: string;
  readonly icon: IconName;
  readonly status: string;
  readonly rows: readonly DisciplineRow[];
  /** Skill-category ids whose technologies fill the chip row. */
  readonly sourceCategories: readonly string[];
  readonly figures: readonly { value: string; label: string }[];
}

export const disciplines: readonly Discipline[] = [
  {
    id: 'mobile',
    handle: 'mobile-platform',
    title: 'Mobile Platform Engineering',
    summary:
      'Cross-platform and native engineering for enterprise banking applications, from React Native product code down to the Objective-C, JNI and C that runs beneath it.',
    icon: 'smartphone',
    status: 'production',
    rows: [
      { label: 'React Native', detail: 'TypeScript · Hermes · JSI', lead: true },
      { label: 'Native Android', detail: 'Kotlin · Java · JNI · Gradle' },
      { label: 'Native iOS', detail: 'Objective-C · Swift · XCFramework' },
    ],
    sourceCategories: ['mobile', 'vision'],
    figures: [
      { value: '2', label: 'Platforms' },
      { value: '3', label: 'Apps' },
      { value: '4', label: 'Android ABIs' },
    ],
  },
  {
    id: 'security',
    handle: 'app-security',
    title: 'Application Security',
    summary:
      'A shared native security core, mobile application hardening, and penetration testing through to remediation.',
    icon: 'shield-check',
    status: 'production',
    rows: [
      { label: 'Native security core', detail: 'C · JNI · XCFramework · CMake', lead: true },
      { label: 'VAPT', detail: 'Android · iOS · web, through to remediation' },
      { label: 'Standards', detail: 'OWASP MASVS · Mobile Top 10 · BNM RMiT' },
    ],
    sourceCategories: ['security'],
    figures: [
      { value: '6', label: 'Detection modules' },
      { value: '1', label: 'Shared C core' },
      { value: '2', label: 'Platforms' },
    ],
  },
  {
    id: 'ai',
    handle: 'agentic-ai',
    title: 'Agentic AI Engineering',
    summary:
      'Agent orchestration and retrieval pipelines integrated into enterprise Java services, where retrieval and grounding quality determine the reliability of an answer.',
    icon: 'bot',
    status: 'in progress',
    rows: [
      { label: 'Orchestration', detail: 'LangGraph · LangChain · LangChain4j', lead: true },
      { label: 'Retrieval', detail: 'BGE-M3 embeddings · vector search · reranking' },
      { label: 'Models', detail: 'Gemini Flash-Lite · Ollama (local LLMs)' },
    ],
    sourceCategories: ['ai'],
    figures: [
      { value: '3', label: 'Pipeline stages' },
      { value: '2', label: 'Runtimes' },
      { value: '1', label: 'Service integration' },
    ],
  },
  {
    id: 'testing',
    handle: 'test-automation',
    title: 'Test Automation',
    summary:
      'A single automation framework covering four test surfaces, supported by dependency tooling that keeps the codebase auditable between releases.',
    icon: 'activity',
    status: 'production',
    rows: [
      { label: 'Mobile', detail: 'Appium · Android · iOS', lead: true },
      { label: 'Web', detail: 'Playwright · Selenium' },
      { label: 'API & tooling', detail: 'REST automation · dependency scanning' },
    ],
    sourceCategories: ['testing'],
    figures: [
      { value: '4', label: 'Surfaces covered' },
      { value: '1', label: 'Framework' },
      { value: '2', label: 'Internal tools' },
    ],
  },
  {
    id: 'fullstack',
    handle: 'full-stack',
    title: 'Full-Stack Engineering',
    summary:
      'The services, contracts and data behind the product surface: Spring Boot and NestJS over relational stores, with lakehouse pipelines feeding them.',
    icon: 'layers',
    status: 'production',
    rows: [
      { label: 'Backend', detail: 'Spring Boot · NestJS · REST APIs', lead: true },
      { label: 'Data', detail: 'PostgreSQL · MySQL · Prisma · Databricks' },
      { label: 'Integration', detail: 'Salesforce · Keycloak · Kafka · WSO2' },
    ],
    sourceCategories: ['backend', 'data'],
    figures: [
      { value: '2', label: 'Service runtimes' },
      { value: '3', label: 'Data stores' },
      { value: '3', label: 'Pipeline layers' },
    ],
  },
  {
    id: 'devops',
    handle: 'delivery-pipeline',
    title: 'DevOps & Delivery Engineering',
    summary:
      'The pipeline that takes a mobile banking build from commit to release, and the container infrastructure behind the web services.',
    icon: 'git-branch',
    status: 'production',
    rows: [
      { label: 'CI/CD', detail: 'Temenos AppFactory · GitHub Actions · Jenkins', lead: true },
      { label: 'Build systems', detail: 'Gradle · Maven · CMake · Python tooling' },
      { label: 'Runtime', detail: 'Docker · Compose · Nginx' },
    ],
    sourceCategories: ['devops'],
    figures: [
      { value: '3', label: 'Build systems' },
      { value: '2', label: 'CI platforms' },
      { value: '4', label: 'Target ABIs' },
    ],
  },
];

/**
 * Technologies for a discipline's chip row, read from the skills data so the
 * showcase can never list something the skills section does not.
 */
export function technologiesFor(discipline: Discipline, limit = 8): readonly string[] {
  return skillCategories
    .filter((category) => discipline.sourceCategories.includes(category.id))
    .flatMap((category) => category.skills)
    .filter((skill) => skill.level === 'production' || skill.level === 'hands-on')
    .map((skill) => skill.name)
    .slice(0, limit);
}

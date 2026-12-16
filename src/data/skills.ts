import type { SkillCategory, SkillLevel, SkillLevelMeta } from '@/types';

/**
 * Proficiency is expressed as *kind of experience*, never as a percentage.
 * A reader can verify each of these claims in an interview.
 */
export const skillLevels: Record<SkillLevel, SkillLevelMeta> = {
  production: {
    id: 'production',
    label: 'Production',
    description: 'Used to build and ship work that runs in a production enterprise application.',
  },
  'hands-on': {
    id: 'hands-on',
    label: 'Hands-on',
    description: 'Built with it directly on real project or prototype work.',
  },
  exposure: {
    id: 'exposure',
    label: 'Working exposure',
    description: 'Integrated, configured or debugged it as part of a wider delivery.',
  },
  learning: {
    id: 'learning',
    label: 'Learning',
    description: 'Actively studying it; no delivery experience claimed.',
  },
};

export const skillLevelOrder: readonly SkillLevel[] = [
  'production',
  'hands-on',
  'exposure',
  'learning',
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'mobile',
    title: 'Mobile Platform',
    summary: 'Cross-platform and native engineering across the Android and iOS stacks.',
    icon: 'smartphone',
    skills: [
      { name: 'React Native', level: 'production', note: 'Enterprise banking apps, Hermes, JSI' },
      { name: 'TypeScript', level: 'production' },
      { name: 'Android (SDK, Gradle)', level: 'production' },
      { name: 'iOS (Xcode, XCFramework)', level: 'production' },
      { name: 'Objective-C', level: 'production', note: 'Native bridges and modules' },
      { name: 'Swift', level: 'hands-on' },
      { name: 'Java', level: 'hands-on' },
      { name: 'Kotlin', level: 'exposure' },
      { name: 'JSI / Native Modules', level: 'hands-on' },
      { name: 'SwiftUI', level: 'learning' },
    ],
  },
  {
    id: 'security',
    title: 'Application Security',
    summary:
      'Native security framework engineering, mobile hardening and security testing workflows.',
    icon: 'shield-check',
    skills: [
      { name: 'C (native security core)', level: 'production' },
      { name: 'JNI', level: 'production' },
      { name: 'XCFramework', level: 'production' },
      { name: 'CMake', level: 'production' },
      {
        name: 'VAPT (Android, iOS, web)',
        level: 'production',
        note: 'Testing and remediation on production banking applications',
      },
      { name: 'OWASP MASVS', level: 'hands-on', note: 'Control mapping and gap identification' },
      { name: 'OWASP Mobile Top 10', level: 'hands-on' },
      { name: 'MobSF', level: 'production', note: 'Static analysis and finding triage' },
      { name: 'Frida', level: 'hands-on' },
      { name: 'Objection', level: 'hands-on' },
      { name: 'Burp Suite', level: 'hands-on' },
      {
        name: 'Dependency vulnerability scanning',
        level: 'production',
        note: 'Built the scanning tool used on the React Native project',
      },
      { name: 'OAuth 2.0', level: 'production' },
      { name: 'JWT validation', level: 'production' },
      { name: 'freeRASP', level: 'exposure' },
      { name: 'SSL pinning', level: 'hands-on' },
    ],
  },
  {
    id: 'temenos',
    title: 'Temenos & Digital Banking',
    summary: 'Platform engineering across the Temenos digital banking product suite.',
    icon: 'blocks',
    skills: [
      { name: 'Temenos Quantum', level: 'production' },
      { name: 'Temenos Infinity', level: 'production' },
      { name: 'Kony Visualizer', level: 'production' },
      { name: 'Temenos Fabric', level: 'production', note: 'Preprocessors, token validation' },
      { name: 'Temenos Assist', level: 'exposure' },
      { name: 'Temenos Spotlight', level: 'exposure' },
      { name: 'Temenos AppFactory', level: 'exposure' },
      { name: 'Temenos Transact / T24', level: 'learning' },
    ],
  },
  {
    id: 'ai',
    title: 'Agentic & Generative AI',
    summary: 'Agent orchestration, retrieval pipelines and LLM integration for enterprise systems.',
    icon: 'bot',
    skills: [
      { name: 'LangGraph', level: 'hands-on', note: 'Agent orchestration graphs' },
      { name: 'LangChain', level: 'hands-on' },
      { name: 'LangChain4j', level: 'hands-on', note: 'Spring Boot AI integration' },
      { name: 'RAG pipelines', level: 'hands-on', note: 'Embedding, retrieval, reranking' },
      { name: 'LLM integration', level: 'hands-on' },
      { name: 'Agent & tool orchestration', level: 'hands-on' },
      { name: 'Gemini', level: 'hands-on' },
      { name: 'Ollama / local LLMs', level: 'hands-on' },
      { name: 'Vector retrieval (BGE-M3)', level: 'hands-on' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Integration',
    summary: 'Enterprise services, API integration and identity-aware middleware.',
    icon: 'server',
    skills: [
      { name: 'Spring Boot', level: 'hands-on' },
      { name: 'NestJS', level: 'hands-on' },
      { name: 'REST API design', level: 'production' },
      { name: 'Python', level: 'hands-on', note: 'Build tooling and AI services' },
      { name: 'Salesforce integration', level: 'production' },
      { name: 'Onfido / Didit (KYC)', level: 'production' },
      { name: 'Nevis', level: 'production' },
      { name: 'Keycloak', level: 'exposure' },
      { name: 'WSO2', level: 'exposure' },
      { name: 'Apache Kafka', level: 'exposure' },
      { name: 'WebSocket', level: 'exposure' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Storage',
    summary: 'Relational modelling, migrations and lakehouse data engineering.',
    icon: 'database',
    skills: [
      { name: 'MySQL', level: 'hands-on' },
      { name: 'PostgreSQL', level: 'hands-on' },
      { name: 'SQL', level: 'hands-on' },
      { name: 'Prisma', level: 'hands-on' },
      { name: 'Flyway migrations', level: 'exposure' },
      { name: 'Databricks', level: 'hands-on' },
      { name: 'Medallion architecture', level: 'hands-on' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & Tooling',
    summary: 'Build systems, pipelines and container-based delivery.',
    icon: 'git-branch',
    skills: [
      { name: 'Git / GitHub', level: 'production' },
      { name: 'Gradle', level: 'production' },
      { name: 'Maven', level: 'hands-on' },
      { name: 'Temenos AppFactory CI/CD', level: 'production', note: 'Set up the mobile pipeline' },
      { name: 'Jenkins', level: 'exposure' },
      { name: 'Docker / Compose', level: 'hands-on' },
      { name: 'GitHub Actions', level: 'hands-on' },
      { name: 'Nginx', level: 'exposure' },
      { name: 'Azure', level: 'learning' },
      { name: 'Kubernetes', level: 'learning' },
    ],
  },
  {
    id: 'vision',
    title: 'Computer Vision & Scanning',
    summary: 'Camera, decoding and scanning pipelines for banking payment flows.',
    icon: 'scan-line',
    skills: [
      { name: 'Scandit', level: 'production', note: 'iOS XCFramework integration' },
      { name: 'Google ML Kit', level: 'hands-on' },
      { name: 'OpenCV', level: 'exposure' },
      { name: 'C++', level: 'exposure' },
      { name: 'Native image decoding', level: 'hands-on' },
    ],
  },
  {
    id: 'testing',
    title: 'Test Automation & Quality',
    summary:
      'A single automation platform across web, Android, iOS and API, plus the documentation that keeps releases verifiable.',
    icon: 'activity',
    skills: [
      {
        name: 'Appium',
        level: 'production',
        note: 'Android and iOS automation on the React Native project',
      },
      { name: 'Playwright', level: 'production', note: 'Web automation and security testing' },
      { name: 'Selenium', level: 'hands-on' },
      { name: 'API test automation', level: 'production' },
      { name: 'TestNG', level: 'hands-on' },
      { name: 'API documentation (SIT)', level: 'production' },
      { name: 'Postman', level: 'hands-on' },
    ],
  },
];

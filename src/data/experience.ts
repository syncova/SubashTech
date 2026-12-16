import type { ExperienceItem } from '@/types';

/**
 * Career timeline.
 *
 * Project names are published at Subash's request. Security work is described
 * at the level of activity and remediation only — no finding details, no
 * vulnerability specifics and no assessment output appear here.
 *
 * Employment dates are confirmed. Engagement periods that were given as a
 * duration rather than a start month are shown as durations, not as invented
 * date ranges.
 */
export const experience: readonly ExperienceItem[] = [
  {
    id: 'aspire-systems',
    company: 'Aspire Systems Pvt. Ltd.',
    role: 'Analyst — Banking & Financial Services',
    employmentType: 'Full-time',
    domain: 'Enterprise Digital Banking & Financial Technology',
    location: 'India · International delivery (Malaysia)',
    start: 'January 2024',
    end: null,
    summary:
      'Engineering digital banking applications for an investment banking programme delivered to a Malaysian financial institution. Three concurrent engagements: the Temenos-based KAF Digital Banking platform, the ADBLite React Native application, and an enterprise AI platform.',
    engagements: [
      {
        id: 'kaf-digital-banking',
        name: 'KAF Digital Banking',
        platform: 'Temenos Quantum · Infinity · Fabric',
        period: 'January 2024 — Present',
        ongoing: true,
        icon: 'blocks',
        summary:
          'The engagement I have been on since joining: a digital banking platform for a Malaysian investment bank, built on Temenos Quantum and Infinity. Work spans enterprise integrations, identity and KYC, QR payments, native security and the CI/CD that ships it.',
        contributions: [
          {
            area: 'Enterprise integration',
            items: [
              'Integrated Salesforce with the digital banking platform.',
              'Integrated the KAF Invest investment platform into the banking experience.',
              'Implemented Google Analytics instrumentation across the application.',
              'Built the secure message capability for authenticated customer correspondence.',
            ],
          },
          {
            area: 'Identity, KYC and QR',
            items: [
              'Integrated Didit for identity verification, and Onfido as an onboarding KYC provider.',
              'Integrated Nevis for authentication and secure session handling.',
              'Delivered QR integration for payment journeys, then optimised decoding with a native C layer.',
              'Scandit is the planned successor for the scanning layer; that migration has not been carried out.',
            ],
          },
          {
            area: 'Application security',
            items: [
              'Implemented application security controls across the Temenos Quantum applications.',
              'Carried out VAPT on both the Android and iOS native builds, and delivered the remediation.',
              'Hardened the native layer and verified runtime integrity on both platforms.',
            ],
          },
          {
            area: 'Delivery engineering',
            items: [
              'Set up Temenos AppFactory as the CI/CD pipeline for mobile builds and releases.',
              'Analysed platform compatibility and prepared impact analysis for a planned Quantum Visualizer R26 upgrade.',
              'Documented 19 digital banking APIs captured during System Integration Testing.',
            ],
          },
        ],
        technologies: [
          'Temenos Quantum',
          'Temenos Infinity',
          'Temenos Fabric',
          'Temenos AppFactory',
          'Kony Visualizer',
          'Objective-C',
          'Swift',
          'C',
          'Salesforce',
          'Nevis',
          'Onfido',
          'Didit',
          'OAuth 2.0',
          'JWT',
        ],
      },
      {
        id: 'adblite',
        name: 'ADBLite',
        platform: 'React Native',
        period: 'Approx. 1 year — Present',
        ongoing: true,
        icon: 'smartphone',
        summary:
          'A React Native banking application where I work across the product surface and the engineering tooling around it: scanning and OCR, notifications, security testing, and the internal tools that keep the codebase and its dependencies honest.',
        contributions: [
          {
            area: 'Application engineering',
            items: [
              'Integrated push notifications end to end on the React Native application.',
              'Integrated Didit OCR for document capture and identity data extraction.',
              'Integrated Google ML Kit for payment scanning, with native optimisation of the image pipeline.',
            ],
          },
          {
            area: 'Security testing',
            items: [
              'Carried out VAPT on the application and delivered the resulting fixes.',
              'Built a dependency vulnerability scanning tool for the project.',
              'Built a tool that identifies unused dependencies, to cut avoidable attack surface and build weight.',
            ],
          },
          {
            area: 'Test automation',
            items: [
              'Built an automation testing platform covering web, Android, iOS and API testing in one framework.',
            ],
          },
        ],
        technologies: [
          'React Native',
          'TypeScript',
          'Google ML Kit',
          'Didit',
          'Firebase',
          'C++',
          'OpenCV',
          'Appium',
          'Playwright',
          'Selenium',
        ],
      },
      {
        id: 'ai-platform',
        name: 'AI Platform',
        platform: 'LangGraph · LangChain4j · Spring Boot',
        period: 'Approx. 4 months — Present',
        ongoing: true,
        icon: 'bot',
        summary:
          'An enterprise agentic AI platform: LangGraph orchestrating tool-using agents, LangChain4j connecting them to a Spring Boot service, and a retrieval pipeline that grounds answers in the organisation\u2019s own content.',
        contributions: [
          {
            area: 'Agent orchestration',
            items: [
              'Built stateful agent graphs in LangGraph covering routing, tool execution and control flow.',
              'Integrated the orchestration into an existing Spring Boot service through LangChain4j.',
            ],
          },
          {
            area: 'Retrieval',
            items: [
              'Implemented embedding generation with BGE-M3 and vector retrieval over a MySQL store.',
              'Added cross-encoder reranking ahead of generation so the model sees a short, high-relevance context.',
              'Integrated Gemini Flash-Lite as the generation step.',
            ],
          },
        ],
        technologies: [
          'LangGraph',
          'LangChain4j',
          'Python',
          'Spring Boot',
          'BGE-M3',
          'Gemini',
          'MySQL',
        ],
      },
    ],
    technologies: [
      'React Native',
      'TypeScript',
      'Objective-C',
      'Swift',
      'C',
      'JNI',
      'XCFramework',
      'CMake',
      'Temenos Quantum',
      'Temenos Infinity',
      'Temenos Fabric',
      'Kony Visualizer',
      'Firebase',
      'Scandit',
      'OAuth 2.0',
      'JWT',
      'MobSF',
      'Appium',
    ],
  },
];

/**
 * International delivery exposure. Assignment dates are intentionally omitted
 * until confirmed.
 */
export const internationalExposure = {
  country: 'Malaysia',
  description:
    'On-site delivery assignment supporting an enterprise digital banking programme for a Malaysian financial institution, covering mobile release engineering, integration troubleshooting and coordination with client and platform teams.',
} as const;

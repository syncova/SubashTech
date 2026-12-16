/**
 * Resume content.
 *
 * `select` on an engagement is a list of [bullet group, how many to take], so
 * the density of each variant is explicit here rather than emergent.
 *
 * Every line here is drawn from facts Subash supplied. Nothing is inferred and
 * nothing is embellished:
 *   - no metrics that were not measured
 *   - no education, because none has been supplied
 *   - no production claims for work that is still in progress
 *   - no client findings, vulnerability detail or assessment output
 *
 * The three variants reorder and reselect the SAME verified material for
 * different role families. They do not state different facts.
 */

export const contact = {
  name: 'Subash Muthusamy',
  email: 'subashtech14@gmail.com',
  phone: '+91 63830 59983',
  linkedin: 'linkedin.com/in/subash-m-28a8472b7',
  github: 'github.com/Subashtech14',
  credentials: 'credentials.temenos.com/profile/subashmuthusamy708858/wallet',
};

const EMPLOYER = 'Aspire Systems Pvt. Ltd.';
const ROLE = 'Analyst — Banking & Financial Services';
const TENURE = 'January 2024 – Present';
const LOCATION = 'India · International delivery (Malaysia)';

/** Certifications are identical across variants: ten, exact titles. */
export const certifications = [
  'Temenos Digital Development',
  'Temenos Digital',
  'Temenos Digital Technical',
  'Temenos Digital Business',
  'Temenos Digital Essentials Technical',
  'Temenos Digital Essentials Functional',
  'Temenos Digital Branch Banking',
  'Temenos Digital Retail Banking Foundation',
  'Temenos Implementation Methodology',
  'Temenos Project Manager',
];

/* ------------------------------------------------------------------------ */
/* Shared experience bullets, tagged so each variant can select from them.    */
/* ------------------------------------------------------------------------ */

const KAF = {
  project: 'KAF Digital Banking — Temenos Quantum / Infinity',
  period: 'Jan 2024 – Present',
  bullets: {
    security: [
      'Engineered a reusable native mobile security library on a shared C core, exposed to Android through JNI and to iOS as an XCFramework, with CMake cross-platform builds and Python build tooling.',
      'Implemented root, jailbreak, emulator, debugger, hooking-framework and application tampering detection behind a single typed React Native bridge, built for four Android ABIs and iOS.',
      'Hardened the native layer with JNI symbol hiding, string obfuscation, build-time checksum generation and runtime integrity verification.',
      'Conducted VAPT on the Android and iOS native builds and delivered the remediation; implemented application security controls across the Temenos Quantum applications.',
      'Implemented JWT/OAuth 2.0 validation in Temenos Fabric preprocessors and developed a native iOS screenshot-prevention module.',
      'Mapped application controls against OWASP MASVS-L2 and BNM RMiT requirements, identifying control gaps.',
    ],
    mobile: [
      'Developed and maintained cross-platform digital banking applications using React Native, TypeScript, Hermes and Temenos Quantum/Infinity.',
      'Integrated native iOS capabilities into Kony applications through custom Objective-C and Swift bridges, including image picker, document converter and permission manager modules.',
      'Resolved Android build and integration defects involving Hermes compiler resolution and JSI compatibility with react-native-quick-crypto.',
      'Delivered QR integration for payment journeys and optimised decoding through a native C layer.',
    ],
    integration: [
      'Integrated Salesforce, the KAF Invest investment platform and Google Analytics into the digital banking platform.',
      'Integrated Nevis for authentication, and Onfido and Didit for identity verification and KYC onboarding.',
      'Built the secure message capability for authenticated customer correspondence.',
      'Documented 19 digital banking APIs captured during System Integration Testing and authored the technical specification for an investment onboarding API integration.',
    ],
    delivery: [
      'Set up Temenos AppFactory as the CI/CD pipeline for mobile builds and releases.',
      'Analysed platform compatibility and prepared impact analysis for a planned Quantum Visualizer R26 upgrade.',
    ],
  },
};

const ADBLITE = {
  project: 'ADBLite — React Native',
  period: 'Approx. 1 year – Present',
  bullets: {
    mobile: [
      'Integrated push notifications end to end, and Didit OCR for document capture and identity data extraction.',
      'Integrated Google ML Kit for payment scanning with native optimisation of the image pipeline.',
    ],
    security: [
      'Conducted VAPT on the application and delivered the resulting fixes.',
      'Built a dependency vulnerability scanning tool and a tool that identifies unused dependencies, reducing avoidable attack surface and build weight.',
    ],
    testing: [
      'Built an automation testing platform covering web, Android, iOS and API testing in a single framework, using Appium, Playwright and Selenium.',
    ],
  },
};

const AI_PLATFORM = {
  project: 'AI Platform — Agentic AI',
  period: 'Approx. 4 months – Present',
  bullets: {
    ai: [
      'Built stateful agent graphs in LangGraph covering routing, tool execution and control flow, integrated into a Spring Boot service through LangChain4j.',
      'Implemented a retrieval pipeline with BGE-M3 embedding generation, vector retrieval over MySQL and cross-encoder reranking ahead of generation.',
      'Integrated Gemini Flash-Lite as the generation step for grounded, context-aware responses.',
    ],
  },
};

/* ------------------------------------------------------------------------ */
/* Variants                                                                   */
/* ------------------------------------------------------------------------ */

const baseRole = { employer: EMPLOYER, role: ROLE, period: TENURE, location: LOCATION };

export const variants = {
  'mobile-security': {
    file: 'subash-m-mobile-security.pdf',
    headline: 'Mobile Platform & Application Security Engineer',
    summary: [
      'Mobile platform engineer with nearly three years building secure digital banking applications across React Native, native Android and native iOS.',
      'Engineered a reusable native mobile security framework on a shared C core, reaching Android through JNI and iOS as an XCFramework behind one typed bridge.',
      'Conducts VAPT across Android, iOS and web, delivers the remediation, and maps application controls against OWASP MASVS and BNM RMiT requirements.',
    ],
    skills: [
      ['Mobile', 'React Native, TypeScript, Android (SDK, Gradle, JNI), iOS (Xcode, XCFramework), Objective-C, Swift, Hermes, JSI'],
      ['Security', 'Native C security core, root/jailbreak/emulator/debugger/hooking/tampering detection, runtime integrity verification, OWASP MASVS, MobSF, Frida, Objection, Burp Suite, OAuth 2.0, JWT, SSL pinning'],
      ['Testing', 'VAPT (Android, iOS, web), Appium, Playwright, Selenium, API automation, TestNG'],
      ['Platform', 'Temenos Quantum, Infinity, Fabric, AppFactory, Kony Visualizer'],
      ['Build & tooling', 'CMake, Gradle, Maven, Python build tooling, Git, Docker, CI/CD'],
    ],
    engagements: [
      { ...KAF, select: [['security', 4], ['mobile', 1], ['delivery', 1]] },
      { ...ADBLITE, select: [['security', 2], ['testing', 1]] },
    ],
    projects: [
      {
        name: 'Native Mobile Security Framework',
        status: 'Core modules complete; hardening enhancements ongoing',
        tech: 'C, JNI, Objective-C, Swift, XCFramework, CMake, Python, React Native',
        lines: [
          'One C security core consumed identically by Android and iOS behind a single typed React Native bridge, so each detection routine is implemented once rather than twice. Six modules shipped: root/jailbreak, emulator, debugger, hooking framework, tampering and runtime integrity.',
        ],
      },
      {
        name: 'QR Issue Detection (public)',
        status: 'Public repository',
        tech: 'C++, OpenCV, JNI, ML Kit',
        lines: [
          'Android native image-quality analysis library for QR and barcode preprocessing, built to improve ML Kit decode reliability.',
        ],
      },
    ],
  },

  'ai-engineering': {
    file: 'subash-m-ai-engineering.pdf',
    headline: 'Agentic AI Engineer · AI Platform Engineer',
    summary: [
      'Engineer building agentic AI systems: LangGraph orchestration, tool-using agents and retrieval pipelines integrated into enterprise Java backends.',
      'Nearly three years delivering production enterprise software, now applying the same instinct for layered systems to agents, retrieval and grounding.',
      'Works across the full path from embedding generation and reranking to the service boundary the agent is called through.',
    ],
    skills: [
      ['Agentic AI', 'LangGraph, LangChain, LangChain4j, agent and tool orchestration, multi-agent workflows'],
      ['Generative AI', 'RAG pipelines, BGE-M3 embeddings, cross-encoder reranking, vector retrieval, Gemini, Ollama / local LLMs'],
      ['Backend', 'Spring Boot, NestJS, Python, REST API design, MySQL, PostgreSQL, Prisma'],
      ['Data', 'Databricks, medallion architecture, SQL, data pipelines'],
      ['Engineering', 'TypeScript, Java, Git, Docker, CI/CD, test automation'],
    ],
    engagements: [
      { ...AI_PLATFORM, select: [['ai', 3]] },
      { ...KAF, select: [['integration', 3], ['delivery', 1]] },
      { ...ADBLITE, select: [['security', 1], ['testing', 1]] },
    ],
    projects: [
      {
        name: 'Enterprise Agentic AI Platform',
        status: 'In progress',
        tech: 'LangGraph, LangChain4j, Python, Spring Boot, BGE-M3, Gemini Flash-Lite, MySQL',
        lines: [
          'LangGraph agent graphs with explicit state, so the path a request took through routing and tool execution is inspectable.',
          'Retrieval pipeline where embedding and reranking quality — not model choice — determines whether an answer is grounded.',
        ],
      },
      {
        name: 'Local LLM BRD Generator',
        status: 'Complete',
        tech: 'Ollama, local LLMs, Python',
        lines: [
          'Reads a Kony project’s screens and flows and drafts a Business Requirements Document against a fixed template. Inference runs locally, so client project source never leaves its environment.',
        ],
      },
    ],
  },

  'digital-banking': {
    file: 'subash-m-digital-banking.pdf',
    headline: 'Temenos Digital Engineer · Enterprise Digital Banking',
    summary: [
      'Digital banking engineer with nearly three years on Temenos Quantum, Infinity and Fabric, delivering an investment banking platform for a Malaysian financial institution.',
      'Holds ten Temenos certifications spanning digital banking, technical development, functional knowledge, implementation methodology and project management.',
      'Work spans enterprise integration, identity and KYC, QR payments, application security and the AppFactory CI/CD pipeline that ships the mobile builds.',
    ],
    skills: [
      ['Temenos', 'Quantum, Infinity, Fabric, AppFactory, Kony Visualizer, Assist, Spotlight'],
      ['Banking domain', 'Digital and investment banking, customer onboarding, consent management, authentication, QR payments, banking API integration'],
      ['Integration', 'Salesforce, Nevis, Onfido, Didit, Firebase, Google Analytics, OAuth 2.0, JWT, REST APIs'],
      ['Mobile', 'React Native, TypeScript, Android, iOS, Objective-C, Swift, native bridges'],
      ['Security & quality', 'VAPT (Android, iOS, web), OWASP MASVS, MobSF, Appium, Playwright, API automation'],
    ],
    engagements: [
      { ...KAF, select: [['integration', 4], ['mobile', 2], ['delivery', 1], ['security', 1]] },
      { ...ADBLITE, select: [['mobile', 2], ['security', 1]] },
    ],
    projects: [
      {
        name: 'Banking QR Scanning & Payments',
        status: 'Delivered',
        tech: 'Scandit, iOS XCFramework, Objective-C, ML Kit, OpenCV, C++',
        lines: [
          'iOS scanning framework wrapping five Scandit XCFrameworks behind one interface, covering live camera scanning, gallery decoding and the permission flows around both.',
          'Resolved a camera-preview freeze after gallery selection by moving still-image decoding off the capture session to the native iOS scanner.',
        ],
      },
      {
        name: 'Enterprise Delivery Dashboard',
        status: 'Complete; Azure deployment planned',
        tech: 'React, NestJS, Prisma, PostgreSQL, Docker Compose',
        lines: [
          'Delivery coordination tool giving development, QA, IT operations, product and design one shared view of release state.',
        ],
      },
    ],
  },
};

export { baseRole };

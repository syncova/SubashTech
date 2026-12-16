import type { Project, ProjectStatus } from '@/types';

export const projectStatusMeta: Record<
  ProjectStatus,
  { label: string; tone: 'teal' | 'amber' | 'accent' | 'violet' }
> = {
  completed: { label: 'Completed', tone: 'teal' },
  'in-progress': { label: 'In progress', tone: 'amber' },
  planned: { label: 'Planned', tone: 'accent' },
  learning: { label: 'Learning', tone: 'violet' },
};

/**
 * Project case studies.
 *
 * Statuses are honest by construction: nothing marked `completed` has
 * outstanding delivery work, and no metrics appear unless they were measured.
 */
export const projects: readonly Project[] = [
  {
    slug: 'native-mobile-security-framework',
    title: 'Native Mobile Security Framework',
    tagline: 'A shared C security core for React Native banking applications.',
    status: 'completed',
    statusNote:
      'Core detection modules are complete and integrated; hardening enhancements continue.',
    context: 'Enterprise digital banking',
    summary:
      'A reusable mobile security library built on a single C core, surfaced to React Native through a typed bridge and shipped to Android via JNI and to iOS as an XCFramework. One implementation of each check, two platforms, no duplicated detection logic.',
    technologies: [
      'C',
      'JNI',
      'Objective-C',
      'Swift',
      'XCFramework',
      'CMake',
      'Python',
      'React Native',
      'TypeScript',
    ],
    features: [
      'Root and jailbreak detection',
      'Emulator and simulator detection',
      'Debugger detection',
      'Hooking framework detection',
      'Application tampering detection',
      'Runtime integrity verification',
      'Typed native bridge integration',
    ],
    icon: 'shield-check',
    featured: true,
    architecture: [
      {
        name: 'React Native application',
        detail: 'Banking app surfaces, security policy decisions and user journeys.',
      },
      {
        name: 'Typed native bridge',
        detail: 'A single TypeScript contract over both platforms, so callers stay platform-blind.',
      },
      {
        name: 'Android JNI  ·  iOS XCFramework',
        detail: 'Thin platform adapters: marshalling, lifecycle and symbol visibility only.',
      },
      {
        name: 'Shared native C security core',
        detail: 'Every detection routine, implemented once and compiled for all target ABIs.',
      },
    ],
    caseStudy: [
      {
        heading: 'The problem',
        body: [
          'A digital banking application needs to know whether it is running in an environment it can trust. Those checks are platform-specific by nature, and the usual outcome is two implementations that drift apart — Android gains a detection the iOS build never gets, and a fix applied in one language quietly fails to reach the other.',
          'The requirement was a single security implementation that both platforms consume identically, that a React Native product team can call without knowing any native detail, and that resists trivial inspection of the shipped binary.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'All detection logic lives in a C core with no platform dependencies. Android reaches it through JNI, iOS consumes it as a prebuilt XCFramework, and CMake drives both builds from one source tree. Python tooling wraps the build so producing release artifacts for every ABI is a single command rather than a sequence of manual steps.',
          'Above the native layer sits one typed bridge. The React Native side sees a single asynchronous API; which platform answers it is an implementation detail.',
        ],
        bullets: [
          'Shared C core compiled for four Android ABIs and iOS device and simulator slices.',
          'CMake toolchain files per platform, with a Python build wrapper producing release artifacts.',
          'A typed TypeScript bridge so the product team calls one API, not two.',
        ],
      },
      {
        heading: 'Detection modules',
        body: [
          'Each module answers a narrow question about the runtime environment, and the application layer decides what to do with the answers — the library reports, it does not dictate policy.',
        ],
        bullets: [
          'Root detection on Android and jailbreak detection on iOS.',
          'Emulator and simulator detection.',
          'Debugger attachment detection.',
          'Hooking framework detection covering Frida, Xposed and Substrate.',
          'Application tampering detection with build-time checksum generation and runtime verification.',
        ],
      },
      {
        heading: 'Hardening',
        body: [
          'A security library that announces itself is easy to neutralise. The build applies JNI symbol hiding and string obfuscation so the shipped object exposes as little structure as possible, and integrity verification compares a checksum generated at build time against the running binary.',
          'Specific bypass-resistance techniques and thresholds are deliberately not published here.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'The detection modules are complete and integrated into the application, with one code path per check instead of two. Enhancements to the hardening layer are ongoing.',
        ],
      },
    ],
  },
  {
    slug: 'enterprise-agentic-ai-platform',
    title: 'Enterprise Agentic AI Platform',
    tagline: 'Agent orchestration and retrieval over an enterprise Java backend.',
    status: 'in-progress',
    context: 'Enterprise AI/ML platform',
    summary:
      'An agentic AI layer for enterprise use: LangGraph orchestrates tool-using agents, LangChain4j connects them to a Spring Boot service, and a retrieval pipeline with embeddings and reranking grounds answers in the organisation\u2019s own content.',
    technologies: [
      'LangGraph',
      'LangChain',
      'LangChain4j',
      'Python',
      'Spring Boot',
      'BGE-M3',
      'BGE reranker',
      'Gemini Flash-Lite',
      'MySQL vector store',
    ],
    features: [
      'Agent orchestration graphs',
      'Tool execution',
      'RAG retrieval pipeline',
      'Embedding generation',
      'Context reranking',
      'Enterprise backend integration',
    ],
    icon: 'bot',
    featured: true,
    architecture: [
      {
        name: 'Spring Boot service layer',
        detail: 'Enterprise entry point, auth and persistence.',
      },
      {
        name: 'LangChain4j integration',
        detail: 'Brings model and tool calls into the JVM stack.',
      },
      {
        name: 'LangGraph orchestration',
        detail: 'Stateful agent graphs: routing, tool execution and control flow.',
      },
      {
        name: 'Retrieval pipeline',
        detail: 'BGE-M3 embeddings, vector search, BGE reranking, then grounded generation.',
      },
    ],
    caseStudy: [
      {
        heading: 'Why agents rather than a single prompt',
        body: [
          'Enterprise questions rarely resolve in one model call. They need a lookup, then a decision about whether the result is sufficient, then possibly another lookup against a different source. Encoding that as a graph of steps with explicit state makes the behaviour inspectable: it is possible to see which path a request took and why.',
        ],
      },
      {
        heading: 'Retrieval design',
        body: [
          'Retrieval quality, not model choice, decides whether a grounded answer is useful. The pipeline generates embeddings with BGE-M3, searches a vector store, then reranks candidates with a BGE reranker before any text reaches the model, so the generation step sees a short, high-relevance context rather than a long, noisy one.',
        ],
        bullets: [
          'BGE-M3 embedding generation.',
          'Vector similarity retrieval backed by MySQL.',
          'Cross-encoder reranking ahead of generation.',
          'Gemini Flash-Lite for the generation step.',
        ],
      },
      {
        heading: 'Integration',
        body: [
          'LangChain4j keeps the orchestration reachable from the existing Spring Boot service, so the AI capability is a module inside the enterprise application rather than a separate Python service with its own deployment and auth story.',
        ],
      },
      {
        heading: 'Status',
        body: [
          'Active development. Agent orchestration, retrieval and backend integration are implemented and under iteration; no production deployment, user numbers or performance figures are claimed.',
        ],
      },
    ],
  },
  {
    slug: 'delivery-dashboard',
    title: 'Enterprise Delivery Dashboard',
    tagline: 'One view of delivery state across development, QA, Ops, product and design.',
    status: 'completed',
    statusNote: 'The application is built and complete; Azure deployment remains planned.',
    context: 'Internal engineering tooling',
    summary:
      'A delivery coordination tool that replaces scattered status chases with a shared view. React and NestJS over PostgreSQL via Prisma, running under Docker Compose, with Azure deployment planned.',
    technologies: ['React', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'Docker Compose'],
    features: [
      'Cross-team delivery visibility',
      'Release and environment tracking',
      'Role-aware views',
      'REST API with typed contracts',
      'Containerised local development',
    ],
    icon: 'layout-dashboard',
    featured: true,
    architecture: [
      { name: 'React client', detail: 'Dashboard views per team and per release.' },
      { name: 'NestJS REST API', detail: 'Module-per-domain services with DTO validation.' },
      { name: 'Prisma ORM', detail: 'Typed data access and migration history.' },
      { name: 'PostgreSQL', detail: 'Delivery, release and environment state.' },
    ],
    caseStudy: [
      {
        heading: 'The problem',
        body: [
          'Development, QA, IT operations, product and UI/UX each hold part of the picture of a release, and none of them hold all of it. The cost shows up as repeated status requests and decisions made on stale information.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'A single data model for delivery state, a NestJS API over it with validated DTOs, and views shaped around what each team actually needs to see rather than one dashboard for everyone. Docker Compose brings the API, database and client up together so the stack is reproducible.',
        ],
      },
      {
        heading: 'Status',
        body: [
          'Complete. The dashboard is built and functional across its intended scope — the data model, the API and the per-team views. Azure deployment is designed but not yet carried out, so no hosted environment is claimed.',
        ],
      },
    ],
  },
  {
    slug: 'local-llm-brd-generator',
    title: 'Local LLM BRD Generator',
    tagline: 'Drafting business requirements from an existing Kony project flow.',
    status: 'completed',
    context: 'Documentation automation',
    summary:
      'A locally hosted LLM tool that reads a Kony project\u2019s screens and flows and drafts a Business Requirements Document against a predefined template. Local models keep project source material on the machine that owns it.',
    technologies: ['Ollama', 'Local LLMs', 'Python', 'Project flow analysis'],
    features: [
      'Kony project flow parsing',
      'Template-driven BRD drafting',
      'Fully local inference',
      'Structured document output',
    ],
    icon: 'file-text',
    featured: true,
    caseStudy: [
      {
        heading: 'Why local',
        body: [
          'The input is client project source. Running inference locally through Ollama means that material never leaves the environment it belongs to, which is what makes the tool usable at all in a banking delivery context.',
        ],
      },
      {
        heading: 'Approach',
        body: [
          'The tool walks a Kony project to recover its screens, navigation and service calls, then maps that structure onto a fixed BRD template section by section. The output is a draft for a human to review and correct, not a finished document.',
        ],
      },
      {
        heading: 'Status',
        body: [
          'Complete. The tool runs locally against a Kony project and produces a BRD draft against the template. It is a drafting aid for a human author, not an automated documentation pipeline.',
        ],
      },
    ],
  },
  {
    slug: 'qr-scanning-framework',
    title: 'Banking QR Scanning Framework',
    tagline: 'Camera and gallery QR decoding for DuitNow payment journeys.',
    status: 'completed',
    context: 'Enterprise digital banking',
    summary:
      'An iOS scanning framework wrapping five Scandit XCFrameworks for banking QR payments, covering live camera scanning, gallery image decoding and the permission flows around both.',
    technologies: ['Scandit', 'iOS', 'XCFramework', 'Objective-C', 'ML Kit', 'OpenCV', 'C++'],
    features: [
      'Live camera QR scanning',
      'Gallery image decoding',
      'Camera and photo-library permission handling',
      'Scanner performance tuning',
      'DuitNow payment journey integration',
    ],
    icon: 'scan-line',
    featured: true,
    caseStudy: [
      {
        heading: 'The integration',
        body: [
          'Banking QR payments need to accept both a code in front of the camera and a screenshot from the photo library, and the two paths have little in common beyond the decoded result. The framework wraps five Scandit XCFrameworks behind one interface so the application sees a single scanning capability.',
        ],
      },
      {
        heading: 'A defect worth describing',
        body: [
          'Selecting an image from the gallery left the camera preview frozen when control returned to the scanner. The cause was contention over the capture session while the gallery image was being decoded by the same scanning stack.',
          'Moving gallery decoding to the native iOS scanner separated the two paths entirely: the camera session is no longer involved in decoding a still image, and the preview resumes cleanly.',
        ],
      },
      {
        heading: 'Outcome',
        body: [
          'Camera and gallery scanning both ship in the banking QR payment journey, with permission handling and responsiveness improvements in place.',
        ],
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

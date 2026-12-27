export const heroData = {
  name: "Ankit Kalluraya",
  role: "AI QA Engineer, AI SDET & AI Engineer",
  description:
    "I build automation frameworks, validate AI systems, and ensure quality at scale.",
  contactEmail: "kallurayaankit@gmail.com", // 
};

export const aboutData = {
  title: "About Me",
  paragraphs: [
    "I'm a Senior QA Engineer with Multiple years of experience in test automation, CI/CD, and AI quality assurance. I have worked at iTech Labs (GLI Subsidiary) and Gaming Labs International, Australia.",
    "I'm passionate about bridging the gap between traditional testing and AI-driven quality. I've built test frameworks for web, mobile, and LLM-based applications.",
    "Outside of work, I contribute to open-source and explore AI safety, observability, and MLOps."
  ]
};

export const experienceData = [
  {
    company: "Independent portfolio",
    role: "Software quality, automation and applied AI projects",
    period: "Aug 2025 – Present",
    points: [
      "Builds reproducible UI and API automation, model evaluation and data-validation prototypes with documented evidence and limitations.",
      "Independent engineering work, distinct from commercial employment."
    ]
  },
  {
    company: "iTech Labs (acquired by GLI in 2025)",
    role: "Test Analyst / Project Leader; Document Specialist II",
    period: "2022 – 2025",
    points: [
      "Functional, regression, integration and compliance testing; defect investigation, requirements traceability and certification reporting.",
      "Coordinated test teams, developers and clients. Transitioned to Document Specialist II in March 2025 through August 2025."
    ]
  },
  {
    company: "Gaming Laboratories International (GLI Australia)",
    role: "Test Engineer I",
    period: "2021 – 2022",
    points: [
      "Interpreted software requirements and regulatory standards, executed manual system tests and recorded defects and test evidence."
    ]
  }
];

export const skills = {
  languages: ["JavaScript", "Python", "Java", "SQL"],
  testing: ["Playwright", "pytest", "Selenium", "Postman", "Locust", "JSON Schema"],
  ciCd: ["GitHub Actions", "Docker", "Git", "Jira"]
};

export const projectsData = [
  {
    title: "Fuel Shift Audit",
    category: "Supporting · Data quality",
    description: "Python and SQLite validation across ten paired runs on 100,000 synthetic records. SQLite reduced median runtime by 77.7% with identical exception results, checksums and totals.",
    note: "Independent synthetic benchmark, not commercial savings.",
    tech: ["Python", "SQLite", "Visualisation"],
    repo: "https://github.com/kallurayaankit/fuel-shift-audit"
  },
  {
    title: "B-Ram",
    category: "Recent work · Local-first workspace",
    description: "A browser workspace for notes, PDFs, bookmarks, and code. Local IndexedDB storage, full-text search, excerpts, and backup keep the working collection on the device.",
    note: "Optional embeddings and AI features require configuration. A personal workspace prototype, not a claim of production adoption.",
    tech: ["JavaScript", "IndexedDB", "Search"],
    repo: "https://github.com/kallurayaankit/b-ram",
    demo: "https://b-ram.vercel.app/", demoLabel: "Open workspace"
  },
  {
    title: "Orbit Desk Companion",
    category: "Recent work · Interactive engineering",
    description: "An interactive Three.js concept with Assembly Arcade: five build missions, component-placement and wiring checks, time playback, and downloadable MP4 recordings.",
    note: "Sensors and voice are simulated. This is a browser prototype, not validated physical hardware.",
    tech: ["Three.js", "Simulation", "Interactive testing"],
    repo: "https://github.com/kallurayaankit/orbit-desk-companion"
  },
  {
    "title": "ReleaseRadar",
    "category": "Flagship · AI QA",
    "description": "A focused regression-testing prototype that exposes gaps in a passing checkout test suite. Freeze assertions, challenge three deliberately seeded bugs, review proposed additions, and rerun unchanged assertions against the corrected build.",
    "note": "Scope: one checkout requirement, not production certification. The hosted demo demonstrates seeded defects and repeatable assertions.",
    "tech": [
      "JavaScript",
      "OpenAI",
      "Playwright",
      "GitHub Actions"
    ],
    "repo": "https://github.com/kallurayaankit/release-radar",
    "demo": "https://releaseradar-lime.vercel.app/",
    "demoLabel": "Explore demo",
    "evidence": "https://github.com/kallurayaankit/release-radar#challenge-workflow",
    "evidenceLabel": "Workflow & evidence"
  },
  {
    "title": "Jev Flight Agent",
    "category": "Adaptation · Browser automation",
    "description": "A standalone browser agent for natural-language flight searches. Jev selects typed operations and observed DOM targets; a separate language model supplies field text, and Playwright executes the actions. The loop checks stale page state and bounds execution.",
    "note": "Adaptation of core agent and benchmark work by Gregor Žunič. My verified contributions include documentation, repository housekeeping, and UTF-8 compatibility. Requires API keys and Chrome; a search prototype, not a booking service.",
    "tech": [
      "Python",
      "Jev / TypeSafe AI",
      "Playwright"
    ],
    "repo": "https://github.com/kallurayaankit/jev-flight-agent",
    "evidence": "https://github.com/kallurayaankit/jev-flight-agent/blob/main/docs/demo.mp4",
    "evidenceLabel": "Recorded demonstration"
  },
  {
    "title": "Assay",
    "category": "Supporting · AI evaluation",
    "description": "Calibrates an LLM judge against human-labeled examples using Cohen's kappa. The default gate blocks uncalibrated scoring; reports retain calibration provenance and track model-call budgets.",
    "tech": [
      "Python",
      "Ollama",
      "LLM evaluation"
    ],
    "repo": "https://github.com/kallurayaankit/assay"
  },
  {
    "title": "Jev Ticket Router",
    "category": "Supporting · Independent AI",
    "description": "A FastAPI prototype that classifies support tickets by team, urgency, and customer sentiment in a batched Jev call. Department confidence below 0.6 sends the ticket to human review.",
    "note": "Requires a TypeSafe API key. Prototype scope; no production-service claim.",
    "tech": [
      "Python",
      "FastAPI",
      "Jev"
    ],
    "repo": "https://github.com/kallurayaankit/jev-ticket-router"
  },
  {
    "title": "LLMTestKit",
    "category": "Supporting · AI QA",
    "description": "Local-model evaluation and red-team tooling with deterministic checks, a correctness judge, prompt-injection and jailbreak cases, and HTML reports with score provenance.",
    "note": "Early-stage toolkit. RAG, groundedness, and broader agent evaluation remain roadmap items.",
    "tech": [
      "Python",
      "Ollama",
      "Red teaming"
    ],
    "repo": "https://github.com/kallurayaankit/llmtestkit"
  },
  {
    "title": "Playwright Test Automation Framework",
    "category": "Supporting · Test automation",
    "description": "Python and Pytest UI automation for SauceDemo, organized with page objects and JSON test data. Includes parallel test execution and a GitHub Actions workflow.",
    "tech": [
      "Python",
      "Pytest",
      "Playwright"
    ],
    "repo": "https://github.com/kallurayaankit/playwright-framework"
  }
];

export const socialLinks = {
  github: "https://github.com/kallurayaankit",
  huggingface: "https://huggingface.co/kallurayaankit",
  linkedin: "https://linkedin.com/in/ankit-kalluraya", // ✅ CHANGE THIS
  email: "kallurayaankit@gmail.com" // ✅ CHANGE THIS
};

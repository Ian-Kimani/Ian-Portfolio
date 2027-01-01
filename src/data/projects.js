const projects = [
  {
    slug: "kahawamanager-edge",
    id: "01",
    title: "KahawaManager Edge",
    year: "2025",
    category: "Coffee Factory IoT & Edge Runtime",
    summary:
      "A desktop application for coffee factory weighing stations. It reads weights from digital scales, records deliveries locally, prints farmer receipts and handles tasks such as SMS and cloud sync in the background.",
    description:
      "KahawaManager Edge is the desktop side of a coffee factory management system. It connects the weighing station to digital scales and receipt printers, while keeping delivery records on the local machine so the core workflow does not depend on a constant internet connection.",
    stack: ["Python", "CustomTkinter", "PostgreSQL", "PySerial", "ESC/POS", "Threading"],
    image: "/images/kahawa_manager_edge.png",
    altText: "KahawaManager Edge desktop interface showing hardware integration and coffee weighing data",
    seoTitle: "KahawaManager Edge | Offline Desktop & Hardware Integration | Ian Kimani",
    status: "Active / Field Deployment",
    role: "Designed and built the offline desktop application, hardware integrations, local data flow, and receipt workflow.",
    outcomes: [
      "Keeps weighing operations running during power and connectivity interruptions.",
      "Replaces handwritten delivery records with locally captured, auditable transactions.",
      "Connects digital scales, thermal printers, and queued SMS notifications in one workflow."
    ],
    evidence: "Built for coffee factory operations in Kenya, with the system designed around the constraints of real field deployment rather than an always-online demo.",
    links: {
      repository: "https://github.com/Ian-Kimani/KahawaManager-Edge"
    },
    featured: true,
    related: {
      slug: "kahawamanager-cloud",
      text: "To see how edge transactions are synchronized to the central cooperative office, explore the",
      linkText: "KahawaManager Cloud case study"
    },
    caseStudy: {
      tagline: "The weighing station still needs to work when the internet doesn't.",
      problem:
        "Coffee factories need to record deliveries quickly and accurately, but the working conditions are not always friendly to software. Internet connections can drop, power can be unreliable, and the weighing process depends on physical devices such as digital scales and receipt printers. A system that relies on a live cloud connection, or freezes while printing or sending a message, can interrupt the work happening at the factory.",
      architecture:
        "I built the desktop application in Python with CustomTkinter and used PostgreSQL for local records. PySerial handles communication with the weighing scale, while receipt printing uses ESC/POS-compatible printer workflows. I separated slower tasks such as printing, SMS requests and synchronization from the main interface using background workers and queues, so those operations do not hold up the weighing screen.",
      solution:
        "A clerk can capture a delivery at the weighing station, save the record locally and print a receipt for the farmer. The application reads the scale through a serial connection and uses a stability check before a weight can be accepted. Tasks that involve external devices or network services are handled separately, and records can be synchronized with the cloud application when connectivity is available.",
      highlights: [
        "Direct RS-232/USB serial integration with digital weighing scale indicators via PySerial",
        "ESC/POS thermal printer generation for instant serialized farmer delivery receipts",
        "Zero-latency offline-first database transactions with local audit logging",
        "Resilient multi-threaded architecture preventing UI freezes during hardware I/O",
        "Queued transactional outbox ready for upstream synchronization"
      ]
    }
  },
  {
    slug: "kahawamanager-cloud",
    id: "02",
    title: "KahawaManager Cloud",
    year: "2026",
    category: "Distributed Systems & Cloud Sync",
    summary:
      "A web platform for coffee cooperatives to manage factory activity, farmer records, advances, expenses, reports and payouts, while receiving delivery data from KahawaManager Edge.",
    description:
      "KahawaManager Cloud is the web application that brings information from factory weighing stations into one place. It gives cooperative and factory teams tools to review deliveries, manage farmer advances and expenses, work with reports, and handle end-of-season payout processes.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Delta Sync", "M-Pesa API", "Bulk SMS"],
    image: "/images/kahawa_manager_cloud.png",
    altText: "KahawaManager Cloud dashboard displaying distributed analytics and farmer financial records",
    seoTitle: "KahawaManager Cloud | Offline-First Sync Architecture | Ian Kimani",
    status: "Active / Production",
    role: "Designed and built the cloud platform, multi-tenant data model, delta-sync workflow, and operational dashboards.",
    outcomes: [
      "Gives cooperative teams one view of activity across distributed factory stations.",
      "Synchronizes incremental changes instead of repeatedly transferring complete datasets.",
      "Brings delivery analytics, expenses, farmer advances, payouts, and SMS workflows into one system."
    ],
    evidence: "The cloud application is the central half of the KahawaManager system, paired with the Edge application for disconnected factory work.",
    links: {
      repository: "https://github.com/Ian-Kimani/KahawaManager-Cloud"
    },
    featured: true,
    related: {
      slug: "kahawamanager-edge",
      text: "To see how raw weighing records are captured offline at the factory scale, explore the",
      linkText: "KahawaManager Edge case study"
    },
    caseStudy: {
      tagline: "The cloud side brings records from separate factory stations into one shared workspace.",
      problem:
        "A cooperative can work across several factories, each recording deliveries and day-to-day activity locally. Without a shared system, managers have to piece together information from separate records to understand production, track farmer advances and expenses, and prepare end-of-season payments. The challenge is not just collecting the data; it is keeping it organised by cooperative and factory, and handling retries when an edge device reconnects after being offline.",
      architecture:
        "I built the platform with React on the frontend and Node.js, Express and PostgreSQL on the backend. The data model separates societies, factories, users, farmers, deliveries, advances and payouts. Role-based access controls what a society-level user or factory-level user can see. The Edge application communicates with the backend through API endpoints, and the platform also uses Socket.io to push relevant updates to connected web clients.",
      solution:
        "The platform receives delivery records from the factory application and makes them available alongside farmer, season, advance and expense information. It includes reporting and payout workflows, with integrations for services such as M-Pesa and SMS. I also worked on safeguards around synchronization so that a retried delivery submission can be recognised rather than treated as a completely new transaction.",
      highlights: [
        "Custom Delta Synchronization engine with idempotent batching and revision tokens",
        "Multi-tenant organization partitioning ensuring cooperative-level data isolation",
        "Automated mobile money payment gateway integrations (M-Pesa B2C)",
        "Cooperative analytics dashboard with seasonal delivery projections and factory yields",
        "Bulk SMS broadcast pipeline notifying farmers of receipts, payouts, and announcements"
      ]
    }
  },
  {
    slug: "miliqo",
    id: "03",
    title: "Miliqo",
    year: "2026",
    category: "Rental Management SaaS",
    summary:
      "A property management platform for landlords and managers to keep units, tenants, rent, payments, expenses and monthly statements in one place, with optional water and electricity billing.",
    description:
      "Miliqo is a property management platform built around the everyday work of managing rental units. It brings tenant and tenancy records, rent bills, payments, expenses and statements together, with water and electricity billing available for properties that need those features.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "RBAC", "WhatsApp API"],
    image: "/images/miliqo.png",
    altText: "Miliqo rental management dashboard showing property and rent collection data",
    seoTitle: "Miliqo | Property Management SaaS Case Study | Ian Kimani",
    status: "Live",
    role: "Designed and built the full-stack product, including the relational data model, billing engine, RBAC, and tenant notifications.",
    outcomes: [
      "Turns recurring rent, utility, deposit, and arrears calculations into a repeatable billing workflow.",
      "Gives landlords and property teams a shared view of occupancy, collections, expenses, and balances.",
      "Reduces reliance on manual ledgers and spreadsheet reconciliation for multi-unit properties."
    ],
    evidence: "Miliqo is a working property-management product focused on the operational details that make rental software useful beyond a dashboard.",
    links: {
      repository: "https://github.com/Ian-Kimani/Miliqo---Property-Management-System"
    },
    featured: true,
    caseStudy: {
      tagline: "Property management involves a lot more than recording who has paid rent.",
      problem:
        "When property information is spread across notebooks, spreadsheets, receipts and messages, it takes effort to work out which units are occupied, what each tenant owes, which payments have been received and what needs follow-up. Monthly billing and reporting add another layer of repetitive administration. Utility billing makes the picture more complicated because not every property handles water and electricity in the same way.",
      architecture:
        "I built Miliqo as a React frontend with a Node.js and Express API, backed by PostgreSQL and Prisma. The database models properties, units, tenants, tenancies, bills, payments and expenses as related records. The backend keeps the main rental workflow separate from optional utility billing, and uses authentication, role-based access and request validation to protect the application.",
      solution:
        "A property manager can set up properties and units, add tenants, record tenancies, create rent bills and record payments. They can then review balances, expenses and occupancy, and generate statements and reports. Where a property needs it, the platform also supports water readings and electricity billing. I built it to bring these recurring tasks into one workflow rather than make managers jump between separate records.",
      highlights: [
        "Automated monthly invoice generation incorporating dynamic sub-meter utility rates",
        "Robust Role-Based Access Control (RBAC) with landlord, manager, and caretaker scopes",
        "Relational ledger maintaining running account balances, security deposits, and credits",
        "Automated tenant notifications over SMS and WhatsApp messaging webhooks",
        "Real-time occupancy metrics, collection rates, and expense tracking visualizations"
      ]
    }
  },
  {
    slug: "tutapass",
    id: "04",
    title: "TutaPass",
    year: "2026",
    category: "AI Learning Product",
    summary:
      "Human-first AI study coach that helps learners understand why an answer is right, not just whether it is correct.",
    description:
      "A flexible learning product built around explanation, misconception detection, and spaced review rather than simple quiz scores. AZ-900 is its current starting track, with the learning loop designed to grow to other subjects and certifications.",
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Gemini", "SM-2"],
    image: "/images/tutapass.png",
    altText: "TutaPass study coach dashboard showing learner progress across Azure fundamentals topics",
    seoTitle: "TutaPass | AI Study Coach & Responsible AI | Ian Kimani",
    status: "Live / Independent Project",
    role: "Designed and built the learner experience, REST API, AI evaluation flow, study progress model, and fallback behavior.",
    outcomes: [
      "Turns each practice question into a loop of answering, explaining, reviewing, and improving.",
      "Surfaces likely misconceptions through Teach-Back and Distractor Autopsy feedback.",
      "Keeps the core demo usable when the AI service is unavailable through deterministic fallback content."
    ],
    evidence: "TutaPass has a live demo and a documented API, data model, and architecture. Its learning loop is designed to grow from the current Azure fundamentals track to other subjects and certifications.",
    links: {
      demo: "https://tuta-pass.vercel.app",
      repository: "https://github.com/Ian-Kimani/TutaPass"
    },
    featured: true,
    caseStudy: {
      tagline: "Most quiz apps tell learners whether they are right. TutaPass checks whether they understand why.",
      problem:
        "Learners can recognise cloud-service names and still struggle to distinguish similar ideas in a scenario. A correct answer may also be a lucky guess, but most quiz tools stop at correct or wrong.",
      architecture:
        "The React and Vite client communicates with an Express and PostgreSQL API. Gemini is used for structured explanations and Teach-Back evaluation, while the learning engine tracks readiness, misconceptions, and SM-2 spaced-repetition reviews.",
      solution:
        "TutaPass combines scenario-based questions, a Distractor Autopsy for every option, Teach-Back reasoning checks, a Misconception Map, and Mistake Cards. Learners can also switch between standard explanations, African real-life analogies, and optional Nairobi Sheng.",
      highlights: [
        "Structured JSON output for predictable AI responses instead of unbounded chatbot text",
        "Deterministic fallback content when the Gemini service is slow or unavailable",
        "SM-2 spaced repetition for mistakes that need another review",
        "AI Transparency Lab showing prompts, safety constraints, and fallback state",
        "Original practice content grounded in public learning outlines rather than exam dumps"
      ]
    }
  }
];

export default projects;
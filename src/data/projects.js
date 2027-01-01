const projects = [
  {
    slug: "kahawamanager-edge",
    id: "01",
    title: "KahawaManager Edge",
    year: "2025",
    category: "Coffee Factory Management System",
    summary:
      "A desktop application for coffee factory weighing stations. It reads weights from digital scales, records deliveries locally, prints farmer receipts and handles tasks such as SMS and cloud sync in the background.",
    description:
      "KahawaManager Edge is the desktop application used at coffee factory weighing stations. It connects to digital scales and receipt printers, stores delivery records on the factory machine, and sends them to the cloud platform when an internet connection is available.",
    stack: ["Python", "CustomTkinter", "PostgreSQL", "PySerial", "ESC/POS", "Threading"],
    image: "/images/kahawa_manager_edge.png",
    altText: "KahawaManager Edge desktop interface showing hardware integration and coffee weighing data",
    seoTitle: "KahawaManager Edge | Offline Desktop & Hardware Integration | Ian Kimani",
    status: "Active / Field Deployment",
    role: "I built the desktop application and worked on the scale connection, local database workflow, receipt printing and background tasks.",
    outcomes: [
        "Records deliveries on the factory machine without depending on a live internet connection.",
        "Reads weights from a connected digital scale and supports receipt printing.",
        "Moves printing, SMS and sync work away from the main interface so the weighing screen stays responsive."
      ],
    evidence: "The Edge application is one part of the wider KahawaManager system. It keeps delivery records at the factory and synchronizes them with KahawaManager Cloud when a connection is available, so weighing can continue even when the internet is down.",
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
        "The system has two parts that work together. The desktop application runs at the factory and keeps its own records in a local PostgreSQL database. The cloud application gives cooperative teams a shared place to review that information. I built the desktop side in Python with CustomTkinter. PySerial handles communication with the weighing scale, and receipt printing uses ESC/POS-compatible workflows. Background workers and queues keep printing, SMS requests and synchronization from holding up the weighing screen.",
      solution:
        "A clerk can capture a delivery at the weighing station, save it to the factory database and print a receipt for the farmer. The application reads the scale through a serial connection and checks that the weight is stable before accepting it. When the network is available, delivery records are synchronized with the central cloud platform. The important part is that the factory does not have to stop work just because the internet connection drops. The records can be sent to the cloud once the connection is back.",
      highlights: [
        "Serial communication with digital weighing scales using PySerial",
        "Weight stability checks before a delivery is accepted",
        "Local PostgreSQL storage for factory delivery records",
        "Background queues for printing, SMS and cloud-sync tasks",
        "Local storage at the factory, with records synchronized to the cloud",
        "ESC/POS receipt printing"
      ]
    }
  },
  {
    slug: "kahawamanager-cloud",
    id: "02",
    title: "KahawaManager Cloud",
    year: "2026",
    category: "Cloud Platform & Data Sync",
    summary:
      "A web platform for coffee cooperatives to manage factory activity, farmer records, advances, expenses, reports and payouts, while receiving delivery data from KahawaManager Edge.",
    description:
      "KahawaManager Cloud is the web application that brings information from factory weighing stations into one place. It gives cooperative and factory teams tools to review deliveries, manage farmer advances and expenses, work with reports, and handle end-of-season payout processes.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Delta Sync", "M-Pesa API", "Bulk SMS"],
    image: "/images/kahawa_manager_cloud.png",
    altText: "KahawaManager Cloud dashboard displaying distributed analytics and farmer financial records",
    seoTitle: "KahawaManager Cloud | Offline-First Sync Architecture | Ian Kimani",
    status: "Active / Production",
    role: "I built the web platform and worked on its backend, database structure, access control, synchronization flow and management dashboards.",
    outcomes: [
        "Brings delivery records from factory stations into a central platform.",
        "Organises information around cooperatives, factories, farmers and seasons.",
        "Supports day-to-day management workflows for advances, expenses, reporting and payouts."
      ],
    evidence: "KahawaManager Cloud is designed to work with the Edge desktop application. Together, the two applications cover local delivery capture at the factory and central review by cooperative teams.",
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
        "The two applications work together: factory stations can record deliveries locally, and this platform brings those records into one place for cooperative teams. I built the cloud platform with React, Node.js, Express and PostgreSQL. Its data model separates societies, factories, users, farmers, deliveries, advances and payouts. The Edge application sends records to the backend through API endpoints, and Socket.io pushes relevant updates to connected web clients.",
      solution:
        "The platform receives delivery records from the factory application and makes them available alongside farmer, season, advance and expense information. It includes reporting and payout workflows, with integrations for services such as M-Pesa and SMS. I also worked on safeguards around synchronization so that a retried delivery submission can be recognised rather than treated as a completely new transaction.",
      highlights: [
        "Society- and factory-level data structure",
        "Role-based access for cooperative and factory users",
        "API workflow for receiving delivery records from Edge",
        "Socket.io updates for connected web clients",
        "Reporting, farmer advances, expenses and payout workflows"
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
    role: "I designed and built the full-stack application, including the database model, backend API and the main property-management workflows.",
    outcomes: [
        "Keeps property, unit, tenant and tenancy records together.",
        "Helps managers create rent bills, record payments and review outstanding balances.",
        "Supports expenses, statements and optional water and electricity billing."
      ],
    evidence: "Miliqo was built around a real property-management need and became my first paid software delivery. The product is available online, with the source code kept private.",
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
        "Relational models for properties, units, tenants and tenancy history",
        "Rent billing, payment recording and balance tracking",
        "Optional water readings and electricity billing workflows",
        "Authentication, role-based access and request validation",
        "Tenant statements and property-level reporting"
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
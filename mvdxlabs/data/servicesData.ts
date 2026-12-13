export interface EngineerProfile {
  name: string;
  role: string;
  handle: string;
  initials: string;
  focus: string;
  credentials: string[];
  bio: string;
}

export interface ServiceShowcaseProject {
  title: string;
  clientOrType: string;
  summary: string;
  metrics: string;
  stack: string[];
  liveUrl: string;
}

export interface ServicePageData {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  headline: string;
  description: string;
  deliverables: string[];
  timeline: string;
  engineer: EngineerProfile;
  projects: ServiceShowcaseProject[];
}

export const SERVICES_DATA: ServicePageData[] = [
  {
    slug: "ai-systems",
    code: "01",
    title: "AI & LLM Systems",
    shortTitle: "AI Systems",
    headline: "Production AI agents, RAG pipelines, and intelligent workflows.",
    description:
      "We embed large language models directly into business products—building semantic knowledge retrieval, streaming interfaces, and automated operational copilots that run reliably in production.",
    deliverables: [
      "Custom RAG Knowledge Engines",
      "Streaming Next.js AI Interfaces",
      "Tool-Calling & Workflow Agents",
      "Prompt & Latency Optimization",
    ],
    timeline: "2 – 4 Weeks",
    engineer: {
      name: "Muhammad Ahmad Khalid",
      role: "Principal AI & Full-Stack Architect",
      handle: "@MAhmadK5",
      initials: "MK",
      focus: "LLM Orchestration • RAG Architecture • Next.js Streaming",
      credentials: [
        "Google AI Prompting Essentials Certified",
        "Cisco 'Prompt Like an Engineer' Certified",
        "B.S. Computer Science — SZABIST Islamabad",
      ],
      bio: "Leads AI system architecture at MVDX Labs, bridging foundational LLM APIs with sub-second full-stack interfaces and zero-bloat cloud pipelines.",
    },
    projects: [
      {
        title: "CARTIO AI Shopping Oracle",
        clientOrType: "E-Commerce AI Concierge",
        summary:
          "Context-aware product synthesis and customer concierge powered by Google Gemini API, integrated directly into live storefront product views.",
        metrics: "96% Query Accuracy • < 1.1s Stream Start",
        stack: ["Next.js", "Gemini API", "PostgreSQL", "TypeScript"],
        liveUrl: "https://www.cartio.social",
      },
      {
        title: "Safai Squad Civic Mobilization",
        clientOrType: "Smart Civic Telemetry",
        summary:
          "Automated volunteer routing, QR campaign tracking, and drive coordination system built for high-concurrency mobile traffic.",
        metrics: "100/100 Lighthouse • 0.6s First Paint",
        stack: ["Next.js", "Framer Motion", "Vercel Edge"],
        liveUrl: "https://safaisquad.vercel.app",
      },
    ],
  },
  {
    slug: "data-science",
    code: "02",
    title: "Data Science & Analytics",
    shortTitle: "Data Science",
    headline: "Predictive models, ETL pipelines, and executive telemetry.",
    description:
      "We turn raw operational logs and sales records into automated Python pipelines, forecasting endpoints, and real-time decision dashboards.",
    deliverables: [
      "Real-Time KPI & Revenue Dashboards",
      "Python FastAPI Model Endpoints",
      "Automated Data Cleaning & ETL",
      "Demand & Churn Forecasting",
    ],
    timeline: "2 – 5 Weeks",
    engineer: {
      name: "Muhammad Ahmad Khalid",
      role: "Principal Data & Systems Engineer",
      handle: "@MAhmadK5",
      initials: "MK",
      focus: "Python • Predictive Modeling • Relational Telemetry",
      credentials: [
        "Data Science & Statistical Modeling Track — SZABIST",
        "PostgreSQL & MongoDB Aggregation Architecture",
      ],
      bio: "Designs end-to-end data pipelines that connect raw database ledgers directly to clean, interactive executive dashboards without third-party BI bloat.",
    },
    projects: [
      {
        title: "Cartio Ledger & Revenue Telemetry",
        clientOrType: "Real-Time Commerce Analytics",
        summary:
          "Live order velocity, inventory depletion alerts, and promo-code attribution engine backed by normalized relational SQL views.",
        metrics: "Zero-Lag Aggregation • Real-Time Sync",
        stack: ["PostgreSQL", "Next.js", "Python", "TypeScript"],
        liveUrl: "https://www.cartio.social",
      },
    ],
  },
  {
    slug: "web-engineering",
    code: "03",
    title: "Full-Stack MERN & Next.js Web",
    shortTitle: "Web Engineering",
    headline: "Sub-second SaaS platforms, marketplaces, and custom stores.",
    description:
      "End-to-end full-stack web engineering using MongoDB, Express, React, Next.js, and Node.js—architected for strict type safety, SEO dominance, and near-zero hosting overhead.",
    deliverables: [
      "Full-Stack SaaS MVPs & Portals",
      "Custom Headless E-Commerce Systems",
      "Role-Based Admin Command Centers",
      "MongoDB / PostgreSQL Schema Design",
    ],
    timeline: "2 – 6 Weeks",
    engineer: {
      name: "Muhammad Ahmad Khalid",
      role: "Founder & Lead MERN / Next.js Engineer",
      handle: "@MAhmadK5",
      initials: "MK",
      focus: "MongoDB • Express • React • Next.js • Node.js",
      credentials: [
        "Former Web Dev Intern — Khuda Hafiz (AUBIC Islamabad)",
        "Shipped 6+ Production Full-Stack Platforms",
      ],
      bio: "Specializes in replacing expensive, rigid SaaS templates with custom-engineered Next.js & MERN platforms that clients own 100%.",
    },
    projects: [
      {
        title: "Cartio Social Commerce Ecosystem",
        clientOrType: "Multi-Vendor Storefront & Admin",
        summary:
          "Custom Next.js storefront, slide-out cart drawer, dynamic discount engine, automated email receipts, and Cloudinary media pipeline.",
        metrics: "99/100 Perf • $0/mo Baseline Infra",
        stack: ["Next.js", "React", "PostgreSQL", "Cloudinary", "Tailwind"],
        liveUrl: "https://www.cartio.social",
      },
      {
        title: "Vroomly Mobility Marketplace",
        clientOrType: "Vehicle Buying & Rental Platform",
        summary:
          "Full-stack vehicle marketplace featuring side-by-side spec comparison matrices, saved garages, and an administrative fleet console.",
        metrics: "< 45ms Query Latency • 6 Core Modules",
        stack: ["Next.js", "Supabase", "Tailwind CSS", "TypeScript"],
        liveUrl: "https://github.com/MAhmadK5",
      },
    ],
  },
  {
    slug: "mobile-apps",
    code: "04",
    title: "Cross-Platform Mobile Apps",
    shortTitle: "Mobile Apps",
    headline: "Native-feel iOS & Android applications from one unified core.",
    description:
      "High-frame-rate mobile apps wired directly into your existing Node.js or Next.js backend, complete with offline caching, biometric login, and push notifications.",
    deliverables: [
      "iOS & Android Production Builds",
      "Unified REST / WebSocket API Sync",
      "Push Notifications & Deep Linking",
      "App Store & Play Store Deployment",
    ],
    timeline: "3 – 6 Weeks",
    engineer: {
      name: "Muhammad Ahmad Khalid",
      role: "Lead Full-Stack & Mobile Architect",
      handle: "@MAhmadK5",
      initials: "MK",
      focus: "React Native • Expo • Cross-Platform UI Systems",
      credentials: [
        "Unified React / TypeScript Architecture",
        "Mobile-First Responsive Design Systems",
      ],
      bio: "Builds cohesive mobile-first ecosystems where web dashboards and native mobile clients share a single battle-tested API and database layer.",
    },
    projects: [
      {
        title: "Vroomly Mobile Fleet Companion",
        clientOrType: "iOS / Android Booking Interface",
        summary:
          "Mobile-first vehicle discovery, instant reservation flow, and live booking status tracking synced to a unified cloud database.",
        metrics: "60 FPS UI • Shared Cloud Backend",
        stack: ["React Native", "Expo", "TypeScript", "Node.js"],
        liveUrl: "https://github.com/MAhmadK5",
      },
    ],
  },
  {
    slug: "technical-seo",
    code: "05",
    title: "Technical SEO & Performance",
    shortTitle: "Technical SEO",
    headline: "Core Web Vitals tuning and programmatic search architecture.",
    description:
      "We eliminate render-blocking bloat, engineer semantic SSR/ISR routes, inject JSON-LD structured schemas, and tune edge caching so your platform ranks and converts.",
    deliverables: [
      "95+ Lighthouse Core Web Vitals Audit",
      "Dynamic Sitemaps & JSON-LD Schema",
      "Zero-Egress Asset & Bundle Optimization",
      "Programmatic Landing Page Generation",
    ],
    timeline: "1 – 2 Weeks",
    engineer: {
      name: "Muhammad Ahmad Khalid",
      role: "Performance & Edge Infrastructure Lead",
      handle: "@MAhmadK5",
      initials: "MK",
      focus: "Next.js SSR/ISR • Edge CDN • Core Web Vitals",
      credentials: [
        "Sub-Second Edge Caching Architecture",
        "Structured Schema & Metadata Engineering",
      ],
      bio: "Optimizes Next.js applications at the network and bundle level so pages load instantaneously even on constrained mobile networks.",
    },
    projects: [
      {
        title: "MVDX & Cartio Edge Optimization",
        clientOrType: "Bandwidth & Core Web Vitals Overhaul",
        summary:
          "Eliminated heavy egress bottlenecks via Cloudinary WebP/AVIF pipelines, static prerendering, and semantic OpenGraph metadata.",
        metrics: "0% Egress Bloat • 99/100 Speed Index",
        stack: ["Next.js ISR", "Cloudinary", "Vercel Edge", "JSON-LD"],
        liveUrl: "https://www.cartio.social",
      },
    ],
  },
];
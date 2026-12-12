"use client";

import { useState } from "react";

interface Capability {
  code: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  stack: string;
  timeline: string;
}

const CAPABILITIES: Capability[] = [
  {
    code: "01",
    title: "AI & LLM Systems",
    tagline: "Production agents, RAG pipelines, and custom AI workflows.",
    description:
      "We integrate large language models directly into your product—from semantic knowledge search and automated support agents to structured data extraction.",
    deliverables: [
      "Custom RAG Knowledge Engines",
      "Streaming Next.js AI Interfaces",
      "Prompt & Tool-Calling Pipelines",
      "Token & Latency Optimization",
    ],
    stack: "Next.js • OpenAI / Gemini API • Vector DB • Node.js",
    timeline: "2 – 4 Weeks",
  },
  {
    code: "02",
    title: "Data Science & Analytics",
    tagline: "Predictive models and real-time decision dashboards.",
    description:
      "Transform raw operational logs into clean analytical pipelines, interactive executive telemetry, and automated forecasting APIs.",
    deliverables: [
      "Interactive KPI & Telemetry Dashboards",
      "Python FastAPI Model Endpoints",
      "Automated ETL & Data Cleaning",
      "Customer Churn & Sales Forecasting",
    ],
    stack: "Python • FastAPI • PostgreSQL • React Charts",
    timeline: "2 – 5 Weeks",
  },
  {
    code: "03",
    title: "Full-Stack MERN & Next.js Web",
    tagline: "Sub-second SaaS platforms, marketplaces, and custom stores.",
    description:
      "End-to-end web engineering with strict TypeScript, resilient MongoDB or PostgreSQL schemas, and zero-bloat Swiss interfaces built to convert.",
    deliverables: [
      "SaaS MVPs & Multi-Tenant Portals",
      "Custom Headless E-Commerce",
      "REST / GraphQL APIs & Auth",
      "Zero-Downtime Vercel Deployment",
    ],
    stack: "MongoDB • Express • React • Next.js • Node.js",
    timeline: "2 – 6 Weeks",
  },
  {
    code: "04",
    title: "Cross-Platform Mobile Apps",
    tagline: "Native-feel iOS & Android apps from a unified codebase.",
    description:
      "High-frame-rate mobile experiences connected directly to your existing web backend, push notifications, and offline caching.",
    deliverables: [
      "iOS & Android Production Builds",
      "Real-Time Sync & Push Alerts",
      "Biometric & OAuth2 Authentication",
      "App Store & Play Store Release",
    ],
    stack: "React Native • Expo • TypeScript • MongoDB / Supabase",
    timeline: "3 – 6 Weeks",
  },
  {
    code: "05",
    title: "Technical SEO & Performance",
    tagline: "Core Web Vitals tuning and programmatic search architecture.",
    description:
      "We engineer semantic SSR/ISR rendering, JSON-LD structured schemas, and sub-second asset delivery so search engines index every route cleanly.",
    deliverables: [
      "95+ Lighthouse Performance Audit",
      "Dynamic Sitemaps & JSON-LD Schema",
      "Edge Caching & Bundle Reduction",
      "Programmatic Landing Page Engines",
    ],
    stack: "Next.js SSR/ISR • Schema.org • Edge CDN",
    timeline: "1 – 2 Weeks",
  },
];

export default function Capabilities() {
  const [selectedIndex, setSelectedIndex] = useState(2); // Default highlight: Full-Stack MERN
  const active = CAPABILITIES[selectedIndex];

  return (
    <section
      id="capabilities"
      className="border-b border-neutral-200 bg-neutral-50/60 py-24 text-neutral-950 transition-colors dark:border-neutral-800 dark:bg-neutral-900/30 dark:text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
            02 // Engineering Matrix
          </span>
          <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-5xl">
            Core Capabilities
          </h2>
        </div>

        {/* 12-Column Split Spec Inspector */}
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Interactive Discipline Selector (5 cols) */}
          <div className="flex flex-col border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 lg:col-span-5">
            {CAPABILITIES.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between border-b border-neutral-200 px-6 py-5 text-left transition last:border-b-0 dark:border-neutral-800 ${
                    isSelected
                      ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"
                      : "hover:bg-neutral-50 dark:hover:bg-neutral-900"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isSelected ? "text-[#FF4D00]" : "text-neutral-400"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span className="text-sm font-extrabold uppercase tracking-wide">
                      {item.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-xs ${
                      isSelected ? "text-[#FF4D00]" : "text-neutral-400"
                    }`}
                  >
                    {isSelected ? "ACTIVE" : "→"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Spec Sheet (7 cols) */}
          <div className="flex flex-col justify-between border border-neutral-200 bg-white p-8 sm:p-10 dark:border-neutral-800 dark:bg-neutral-950 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-4 dark:border-neutral-800">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
                  DISCIPLINE // {active.code}
                </span>
                <span className="bg-neutral-100 px-3 py-1 font-mono text-xs font-bold dark:bg-neutral-900">
                  EST. SPRINT: {active.timeline}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-semibold text-neutral-500">
                  {active.tagline}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                {active.description}
              </p>

              {/* Deliverables Grid */}
              <div>
                <div className="mb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                  Included Deliverables
                </div>
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {active.deliverables.map((del) => (
                    <li
                      key={del}
                      className="flex items-center gap-2.5 border border-neutral-200 px-3.5 py-2.5 text-xs font-semibold dark:border-neutral-800"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#FF4D00]" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Stack & CTA */}
            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center dark:border-neutral-800">
              <div className="font-mono text-[11px] text-neutral-500">
                STACK: <span className="font-bold text-neutral-800 dark:text-neutral-200">{active.stack}</span>
              </div>
              <a
                href="#contact"
                className="inline-flex shrink-0 items-center justify-center bg-[#FF4D00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Scope This Build →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
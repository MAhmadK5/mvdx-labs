"use client";

import { useState } from "react";

interface Project {
  id: string;
  index: string;
  title: string;
  category: "E-Commerce" | "Full-Stack" | "Civic / AI";
  year: string;
  summary: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl: string;
  repoUrl: string;
}

const PROJECTS: Project[] = [
  {
    id: "cartio",
    index: "01",
    title: "Cartio Social Commerce",
    category: "E-Commerce",
    year: "2026",
    summary:
      "Multi-vendor social e-commerce storefront engineered with edge caching, instant product filtering, and zero-egress media delivery.",
    architecture: "Next.js App Router • Neon PostgreSQL • Cloudinary CDN",
    metrics: [
      { label: "Lighthouse Perf", value: "99/100" },
      { label: "Infra Overhead", value: "$0/mo" },
    ],
    stack: ["Next.js", "React", "Supabase", "Neon", "Cloudinary"],
    liveUrl: "https://www.cartio.social",
    repoUrl: "https://github.com/MAhmadK5",
  },
  {
    id: "vroomly",
    index: "02",
    title: "Vroomly Mobility Platform",
    category: "Full-Stack",
    year: "2026",
    summary:
      "Full-stack vehicle purchasing and rental marketplace featuring real-time side-by-side spec comparison, saved garages, and an admin fleet console.",
    architecture: "Next.js • Supabase Auth & RLS • Tailwind Grid System",
    metrics: [
      { label: "Query Latency", value: "< 45ms" },
      { label: "Core Modules", value: "6 Shipped" },
    ],
    stack: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL"],
    liveUrl: "https://github.com/MAhmadK5",
    repoUrl: "https://github.com/MAhmadK5",
  },
  {
    id: "safai-squad",
    index: "03",
    title: "Safai Squad Civic Portal",
    category: "Civic / AI",
    year: "2026",
    summary:
      "Interactive volunteer mobilization platform with choreographed motion telemetry, QR campaign tracking, and drive scheduling across Islamabad.",
    architecture: "Next.js • Framer Motion • Vercel Edge Network",
    metrics: [
      { label: "First Paint", value: "0.6s" },
      { label: "Mobile Score", value: "100/100" },
    ],
    stack: ["Next.js", "Framer Motion", "Tailwind CSS", "Vercel"],
    liveUrl: "https://safaisquad.vercel.app",
    repoUrl: "https://github.com/MAhmadK5",
  },
];

const FILTERS = ["All", "E-Commerce", "Full-Stack", "Civic / AI"] as const;

export default function SelectedWork() {
  const [activeFilter, setActiveFilter] =
    useState<(typeof FILTERS)[number]>("All");

  const visibleProjects =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section
      id="work"
      className="border-b border-neutral-200 bg-white py-24 text-neutral-950 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header + Category Filter */}
        <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-8 md:flex-row md:items-end dark:border-neutral-800">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              01 // Selected Shipments
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-5xl">
              Production Systems
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition ${
                    isActive
                      ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                      : "border-neutral-300 bg-transparent text-neutral-700 hover:border-neutral-950 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-white"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural Project Rows */}
        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="group grid gap-8 py-12 transition-colors lg:grid-cols-12 lg:items-center"
            >
              {/* Index & Category (2 cols) */}
              <div className="flex items-center justify-between lg:col-span-2 lg:flex-col lg:items-start lg:gap-2">
                <span className="font-mono text-3xl font-black text-neutral-300 transition-colors group-hover:text-[#FF4D00] dark:text-neutral-700">
                  {project.index}
                </span>
                <span className="border border-neutral-200 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">
                  {project.category} // {project.year}
                </span>
              </div>

              {/* Title, Summary & Stack (6 cols) */}
              <div className="space-y-4 lg:col-span-6">
                <h3 className="text-2xl font-extrabold tracking-tight transition-colors group-hover:text-[#FF4D00] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {project.summary}
                </p>
                <p className="font-mono text-xs text-neutral-500">
                  ARCH: {project.architecture}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-semibold text-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Metrics & Live Link (4 cols) */}
              <div className="flex flex-col justify-between gap-6 border-t border-neutral-100 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-neutral-900">
                <div className="grid grid-cols-2 gap-4">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-mono text-xl font-black text-neutral-950 dark:text-white">
                        {metric.value}
                      </div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center bg-neutral-950 px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#FF4D00] dark:bg-white dark:text-neutral-950 dark:hover:bg-[#FF4D00] dark:hover:text-white"
                  >
                    Live Deployment ↗
                  </a>
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center border border-neutral-300 px-4 py-3 font-mono text-xs font-bold uppercase tracking-widest transition hover:border-[#FF4D00] hover:text-[#FF4D00] dark:border-neutral-700"
                  >
                    Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
"use client";

const MILESTONES = [
  {
    year: "2026",
    role: "Founder & Principal Engineer",
    org: "MVDX Labs // Islamabad & Remote",
    detail:
      "Architecting full-stack MERN & Next.js web platforms, social commerce systems (Cartio), and applied AI products with zero-bloat cloud infrastructure.",
  },
  {
    year: "2026",
    role: "AI Prompt Engineering Certified",
    org: "Google Specialization & Cisco Networking",
    detail:
      "Completed Google Prompting Essentials and Cisco's 'Prompt Like an Engineer' certification to bridge LLM workflows with production web apps.",
  },
  {
    year: "2025",
    role: "Web Development Intern",
    org: "Khuda Hafiz // Air University BIC (AUBIC)",
    detail:
      "Engineered responsive production interfaces and full-stack startup features inside an active incubation environment in Islamabad.",
  },
  {
    year: "CORE",
    role: "B.S. Computer Science (BSCS)",
    org: "SZABIST University Islamabad",
    detail:
      "Grounded in Operating Systems, Database Architecture, Compiler Construction, and Data Science.",
  },
];

export default function FounderSection() {
  return (
    <section
      id="founder"
      className="border-b border-neutral-200 bg-white py-24 text-neutral-950 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:text-white"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Top Section Label */}
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-8 md:flex-row md:items-end dark:border-neutral-800">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              03 // Principal & Architecture
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-5xl">
              The Engineer Behind MVDX
            </h2>
          </div>

          <span className="font-mono text-xs font-bold uppercase tracking-widest text-neutral-500">
            DIRECT EXECUTION // NO MIDDLEMEN
          </span>
        </div>

        {/* 12-Column Swiss Dossier Layout */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left 5 Cols: Founder Identity Card & Manifesto */}
          <div className="space-y-8 lg:col-span-5">
            {/* Architectural Portrait / Monogram Card */}
            <div className="relative border border-neutral-950 bg-neutral-950 p-8 text-white dark:border-neutral-800">
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-block bg-[#FF4D00] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-white">
                    FOUNDER // MVDX
                  </span>
                  <h3 className="mt-4 text-2xl font-black tracking-tight uppercase sm:text-3xl">
                    Muhammad Ahmad Khalid
                  </h3>
                  <p className="mt-1 font-mono text-xs text-neutral-400">
                    Full-Stack MERN & Next.js Engineer
                  </p>
                </div>

                {/* Sharp Geometric Monogram */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-neutral-700 font-mono text-sm font-black text-[#FF4D00]">
                  MK
                </div>
              </div>

              {/* Quick Telemetry Specs */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-neutral-800 pt-6 font-mono text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Base
                  </div>
                  <div className="mt-0.5 font-bold text-white">
                    Islamabad, PK
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Handle
                  </div>
                  <div className="mt-0.5 font-bold text-[#FF4D00]">
                    @MAhmadK5
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Primary Stack
                  </div>
                  <div className="mt-0.5 font-bold text-white">
                    MERN + Next.js
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-neutral-500">
                    Availability
                  </div>
                  <div className="mt-0.5 font-bold text-emerald-400">
                    Open for Q1/Q2
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Philosophy Quote */}
            <blockquote className="border-l-2 border-[#FF4D00] pl-5">
              <p className="text-sm leading-relaxed font-medium text-neutral-700 dark:text-neutral-300">
                &ldquo;Traditional agencies sell bloated slide decks and pass
                your build to junior outsourcers. At MVDX Labs, you work
                directly with the engineer architecting your database, APIs,
                and interface—shipping production software in weeks, not
                quarters.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                — Ahmad Khalid, Principal @ MVDX Labs
              </footer>
            </blockquote>
          </div>

          {/* Right 7 Cols: Chronological Track Record & Stack Matrix */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-7">
            <div className="divide-y divide-neutral-200 border border-neutral-200 bg-neutral-50/50 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900/20">
              {MILESTONES.map((item) => (
                <div
                  key={item.role}
                  className="grid gap-3 p-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-3">
                    <span className="inline-block border border-neutral-300 bg-white px-2.5 py-1 font-mono text-xs font-black text-[#FF4D00] dark:border-neutral-700 dark:bg-neutral-950">
                      {item.year}
                    </span>
                  </div>

                  <div className="space-y-1.5 sm:col-span-9">
                    <h4 className="text-base font-extrabold tracking-tight">
                      {item.role}
                    </h4>
                    <div className="font-mono text-xs font-semibold text-neutral-500">
                      {item.org}
                    </div>
                    <p className="pt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
              <div className="space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF4D00]">
                  VERIFY CREDENTIALS & CODE
                </div>
                <div className="text-sm font-bold">
                  Inspect live repositories or connect directly on LinkedIn.
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/MAhmadK5"
                  target="_blank"
                  rel="noreferrer"
                  className="border border-neutral-950 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition hover:bg-neutral-950 hover:text-white dark:border-neutral-700 dark:hover:bg-white dark:hover:text-neutral-950"
                >
                  GitHub ↗
                </a>
                <a
                  href="#contact"
                  className="bg-[#FF4D00] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
                >
                  Work With Me →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
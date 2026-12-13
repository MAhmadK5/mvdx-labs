import Link from "next/link";
import Header from "../../components/Header";
import MarqueeBanner from "../../components/MarqueeBanner";
import Footer from "../../components/Footer";

export const metadata = {
  title: "MVDX School — Practical Full-Stack & AI Engineering Cohorts",
  description:
    "Learn to architect, build, and deploy production MERN, Next.js, and Applied AI applications directly with MVDX Labs engineers.",
};

const TRACKS = [
  {
    code: "TRACK 01",
    level: "BEGINNER → PRODUCTION",
    duration: "6 WEEKS",
    title: "Full-Stack MERN & Next.js Mastery",
    summary:
      "Go from zero to deploying live, database-backed web applications on Vercel using React, Next.js App Router, Node.js, Express, and MongoDB.",
    modules: [
      "Modern React & TypeScript Fundamentals",
      "Next.js App Router, SSR & API Route Handlers",
      "MongoDB Atlas & Mongoose Schema Modeling",
      "Authentication, Admin Dashboards & Vercel CI/CD",
    ],
    capstone: "Ship a complete multi-vendor e-commerce or SaaS MVP.",
  },
  {
    code: "TRACK 02",
    level: "INTERMEDIATE",
    duration: "4 WEEKS",
    title: "Applied AI & Prompt Engineering for Devs",
    summary:
      "Master structured prompting, LLM tool-calling, and RAG pipelines to integrate Google Gemini and OpenAI APIs into real web products.",
    modules: [
      "Deterministic Prompt Architecture & Guardrails",
      "Streaming AI Interfaces in Next.js",
      "Vector Search & Knowledge-Base Retrieval (RAG)",
      "Token Economics & Latency Optimization",
    ],
    capstone: "Build & deploy a custom AI concierge trained on live docs.",
  },
  {
    code: "TRACK 03",
    level: "BOOTCAMP SPRINT",
    duration: "3 WEEKS",
    title: "Zero-Dollar Startup Architecture",
    summary:
      "Learn how independent founders ship commercial products with $0/month baseline infrastructure using edge caching, Cloudinary, and free cloud tiers.",
    modules: [
      "Zero-Egress Media Pipelines (Cloudinary + WebP)",
      "Database Indexing & Query Optimization",
      "Technical SEO, OpenGraph & Core Web Vitals",
      "Client Delivery, Pricing & Portfolio Positioning",
    ],
    capstone: "Launch your personal engineering portfolio & live SaaS.",
  },
];

export default function MvdxSchoolPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950 transition-colors selection:bg-[#FF4D00] selection:text-white dark:bg-neutral-950 dark:text-white">
      <Header />

      {/* Top Breadcrumb */}
      <div className="border-b border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-neutral-500">
            <Link href="/" className="transition hover:text-[#FF4D00]">
              MVDX.LABS
            </Link>
            <span>/</span>
            <span className="font-bold text-neutral-950 dark:text-white">
              SCHOOL
            </span>
          </div>

          <span className="font-bold uppercase tracking-widest text-[#FF4D00]">
            COHORT ADMISSIONS // OPEN
          </span>
        </div>
      </div>

      {/* School Hero */}
      <section className="border-b border-neutral-200 py-24 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl space-y-6">
            <span className="inline-block bg-neutral-950 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00] dark:bg-neutral-900">
              MVDX SCHOOL // ENGINEERING ACADEMY
            </span>
            <h1 className="text-4xl font-black tracking-tight uppercase sm:text-6xl lg:text-7xl">
              Learn To Ship <span className="text-[#FF4D00]">Real</span>{" "}
              Software.
            </h1>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              No outdated slides or toy tutorials. MVDX School trains builders
              through live code reviews, real production architectures, and
              hands-on deployment sprints led directly by MVDX Labs engineers.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#tracks"
                className="bg-[#FF4D00] px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Explore Curriculum ↓
              </a>
              <Link
                href="/#contact"
                className="border border-neutral-950 px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest transition hover:bg-neutral-950 hover:text-white dark:border-neutral-700 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Apply for Mentorship →
              </Link>
            </div>
          </div>

          {/* Telemetry Strip */}
          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-10 sm:grid-cols-4 dark:border-neutral-800">
            <div>
              <div className="font-mono text-2xl font-black text-[#FF4D00] sm:text-3xl">
                100%
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Project-Based Builds
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-black sm:text-3xl">
                LIVE
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                1-on-1 Code Reviews
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-black sm:text-3xl">
                MERN + AI
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Production Stack
              </div>
            </div>
            <div>
              <div className="font-mono text-2xl font-black sm:text-3xl">
                ISB / REMOTE
              </div>
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-500">
                Hybrid Cohorts
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Tracks */}
      <section
        id="tracks"
        className="border-b border-neutral-200 bg-neutral-50/50 py-24 dark:border-neutral-800 dark:bg-neutral-900/20"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              CURRICULUM // ENGINEERING TRACKS
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-5xl">
              Specialized Bootcamps
            </h2>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {TRACKS.map((track) => (
              <div
                key={track.code}
                className="flex flex-col justify-between border border-neutral-200 bg-white p-8 transition hover:border-[#FF4D00] dark:border-neutral-800 dark:bg-neutral-950"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                    <span className="text-[#FF4D00]">{track.code}</span>
                    <span className="bg-neutral-100 px-2.5 py-1 dark:bg-neutral-900">
                      {track.duration}
                    </span>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                      {track.level}
                    </div>
                    <h3 className="mt-1 text-2xl font-black tracking-tight">
                      {track.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {track.summary}
                  </p>

                  <ul className="space-y-2 border-t border-neutral-100 pt-4 dark:border-neutral-900">
                    {track.modules.map((mod) => (
                      <li
                        key={mod}
                        className="flex items-start gap-2.5 text-xs font-semibold"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 bg-[#FF4D00]" />
                        <span>{mod}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-4 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                  <div className="font-mono text-[11px] text-neutral-500">
                    CAPSTONE:{" "}
                    <span className="font-bold text-neutral-900 dark:text-neutral-200">
                      {track.capstone}
                    </span>
                  </div>

                  <Link
                    href="/#contact"
                    className="block w-full bg-neutral-950 py-3.5 text-center font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#FF4D00] dark:bg-white dark:text-neutral-950 dark:hover:bg-[#FF4D00] dark:hover:text-white"
                  >
                    Enroll in {track.code} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MarqueeBanner />
      <Footer />
    </main>
  );
}
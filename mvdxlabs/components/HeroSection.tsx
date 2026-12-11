"use client";

import { useState } from "react";

type TabKey = "code" | "metrics" | "stack";

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("code");

  return (
    <section className="relative overflow-hidden border-b border-neutral-200 dark:border-neutral-800">
      {/* Subtle Architectural Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-20 pb-24 lg:pt-28 lg:pb-32">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Editorial Copy & Precision Hierarchy */}
          <div className="space-y-8 lg:col-span-7">
            <div className="inline-flex items-center gap-3 border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
              <span className="h-2 w-2 bg-[#FF4D00]" />
              MVDX Labs // Engineering Studio
            </div>

            <h1 className="text-5xl font-extrabold tracking-tight text-neutral-950 sm:text-6xl lg:text-[68px] lg:leading-[1.03] dark:text-white">
              We architect{" "}
              <span className="relative inline-block text-[#FF4D00]">
                high-velocity
                <span className="absolute right-0 -bottom-1 left-0 h-[3px] bg-[#FF4D00]" />
              </span>{" "}
              digital products.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
              From full-stack MERN platforms to custom AI pipelines and data
              products—we ship resilient, sub-second web software built to scale
              from day one.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-[#FF4D00] px-7 py-4 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Start a Build
                <span className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#work"
                className="border border-neutral-950 bg-white px-7 py-4 text-xs font-bold uppercase tracking-widest text-neutral-950 transition hover:bg-neutral-950 hover:text-white dark:border-neutral-700 dark:bg-neutral-950 dark:text-white dark:hover:border-white dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Inspect Work
              </a>
            </div>

            {/* Bottom Precision Metrics Strip */}
            <div className="grid grid-cols-3 divide-x divide-neutral-200 border-t border-neutral-200 pt-8 dark:divide-neutral-800 dark:border-neutral-800">
              <div className="pr-4">
                <div className="font-mono text-2xl font-extrabold text-neutral-950 sm:text-3xl dark:text-white">
                  &lt;45<span className="text-[#FF4D00]">ms</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Avg API Latency
                </div>
              </div>
              <div className="px-4 sm:px-6">
                <div className="font-mono text-2xl font-extrabold text-neutral-950 sm:text-3xl dark:text-white">
                  99.9<span className="text-[#FF4D00]">%</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Uptime Architecture
                </div>
              </div>
              <div className="pl-4 sm:pl-6">
                <div className="font-mono text-2xl font-extrabold text-neutral-950 sm:text-3xl dark:text-white">
                  0<span className="text-[#FF4D00]">x</span>
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Template Bloat
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Code + Graph Telemetry Console */}
          <div className="lg:col-span-5">
            <div className="border border-neutral-950 bg-white shadow-[8px_8px_0px_0px_#0A0A0A] dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-[8px_8px_0px_0px_#FF4D00]">
              {/* Console Top Window Bar */}
              <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-[#FF4D00]" />
                  <span className="h-2.5 w-2.5 border border-neutral-400 dark:border-neutral-600" />
                  <span className="h-2.5 w-2.5 border border-neutral-400 dark:border-neutral-600" />
                </div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                  SYS // MVDX-CORE-V2
                </span>
              </div>

              {/* Interactive Console Tabs */}
              <div className="grid grid-cols-3 divide-x divide-neutral-200 border-b border-neutral-200 font-mono text-[11px] font-bold uppercase tracking-wider dark:divide-neutral-800 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setActiveTab("code")}
                  className={`py-2.5 transition ${
                    activeTab === "code"
                      ? "bg-neutral-950 text-white dark:bg-[#FF4D00] dark:text-white"
                      : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  01 / API.TS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("metrics")}
                  className={`py-2.5 transition ${
                    activeTab === "metrics"
                      ? "bg-neutral-950 text-white dark:bg-[#FF4D00] dark:text-white"
                      : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  02 / VELOCITY
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("stack")}
                  className={`py-2.5 transition ${
                    activeTab === "stack"
                      ? "bg-neutral-950 text-white dark:bg-[#FF4D00] dark:text-white"
                      : "text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
                  }`}
                >
                  03 / STACK
                </button>
              </div>

              {/* TAB 1: Live MERN + AI Code Snippet */}
              {activeTab === "code" && (
                <div className="p-5 font-mono text-xs leading-relaxed">
                  <div className="mb-3 flex items-center justify-between text-[10px] text-neutral-400">
                    <span>server/routes/pipeline.ts</span>
                    <span className="text-[#FF4D00]">● 200 OK</span>
                  </div>
                  <pre className="overflow-x-auto text-neutral-800 dark:text-neutral-200">
                    <code>
                      <span className="text-neutral-400">01</span>{" "}
                      <span className="text-[#FF4D00]">export async function</span>{" "}
                      deployBuild(req) {"{\n"}
                      <span className="text-neutral-400">02</span>   {"const "}
                      cluster = <span className="text-[#FF4D00]">await</span>{" "}
                      Mongo.connect();{"\n"}
                      <span className="text-neutral-400">03</span>   {"const "}
                      vector = <span className="text-[#FF4D00]">await</span>{" "}
                      AI.embed(req.spec);{"\n"}
                      <span className="text-neutral-400">04</span>   {"const "}
                      edge = NextApp.compile({"{\n"}
                      <span className="text-neutral-400">05</span>     ssr:{" "}
                      <span className="text-[#FF4D00]">true</span>, cache:{" "}
                      <span className="text-neutral-500">&quot;force-edge&quot;</span>
                      {"\n"}
                      <span className="text-neutral-400">06</span>   {"}"});{"\n"}
                      <span className="text-neutral-400">07</span>   {"return "}
                      {"{ status: "}
                      <span className="text-[#FF4D00]">&quot;SHIPPED&quot;</span>
                      {", latency: "}
                      <span className="text-[#FF4D00]">38</span>
                      {" };\n"}
                      <span className="text-neutral-400">08</span> {"}"}
                    </code>
                  </pre>

                  {/* Mini Embedded Graph Preview below Code */}
                  <div className="mt-5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
                    <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-wider text-neutral-500">
                      <span>Throughput // Req/Sec</span>
                      <span className="font-bold text-[#FF4D00]">+340%</span>
                    </div>
                    <svg
                      viewBox="0 0 300 64"
                      className="h-14 w-full overflow-visible"
                    >
                      <defs>
                        <linearGradient
                          id="orangeGrad"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FF4D00"
                            stopOpacity="0.28"
                          />
                          <stop
                            offset="100%"
                            stopColor="#FF4D00"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 54 L45 48 L90 50 L135 32 L180 35 L225 18 L270 12 L300 4 L300 64 L0 64 Z"
                        fill="url(#orangeGrad)"
                      />
                      <path
                        d="M0 54 L45 48 L90 50 L135 32 L180 35 L225 18 L270 12 L300 4"
                        fill="none"
                        stroke="#FF4D00"
                        strokeWidth="2.5"
                      />
                      <circle cx="300" cy="4" r="3.5" fill="#FF4D00" />
                    </svg>
                  </div>
                </div>
              )}

              {/* TAB 2: Performance & Lighthouse Telemetry Graph */}
              {activeTab === "metrics" && (
                <div className="space-y-5 p-5 font-mono">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-neutral-500">
                      Core Web Vitals Benchmark
                    </span>
                    <span className="bg-[#FF4D00]/10 px-2 py-0.5 text-[10px] font-bold text-[#FF4D00]">
                      100 / 100
                    </span>
                  </div>

                  {/* Bar Comparison Graph */}
                  <div className="space-y-3.5 text-xs">
                    <div>
                      <div className="mb-1 flex justify-between text-[11px]">
                        <span className="font-bold text-neutral-950 dark:text-white">
                          MVDX Next.js + Express
                        </span>
                        <span className="text-[#FF4D00]">0.4s LCP</span>
                      </div>
                      <div className="h-2.5 w-full bg-neutral-100 dark:bg-neutral-900">
                        <div className="h-full w-[96%] bg-[#FF4D00]" />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between text-[11px] text-neutral-500">
                        <span>Standard Agency WordPress</span>
                        <span>3.8s LCP</span>
                      </div>
                      <div className="h-2.5 w-full bg-neutral-100 dark:bg-neutral-900">
                        <div className="h-full w-[34%] bg-neutral-400 dark:bg-neutral-700" />
                      </div>
                    </div>

                    <div>
                      <div className="mb-1 flex justify-between text-[11px] text-neutral-500">
                        <span>Heavy No-Code Builders</span>
                        <span>4.6s LCP</span>
                      </div>
                      <div className="h-2.5 w-full bg-neutral-100 dark:bg-neutral-900">
                        <div className="h-full w-[24%] bg-neutral-300 dark:bg-neutral-800" />
                      </div>
                    </div>
                  </div>

                  {/* Sparkline Load Graph */}
                  <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
                    <div className="mb-2 flex justify-between text-[10px] text-neutral-500">
                      <span>CONCURRENT USERS</span>
                      <span className="text-neutral-950 dark:text-white">
                        10,000 REQ/M
                      </span>
                    </div>
                    <div className="flex h-16 items-end gap-1.5">
                      {[35, 48, 42, 60, 55, 72, 68, 84, 79, 92, 88, 100].map(
                        (val, idx) => (
                          <div
                            key={idx}
                            style={{ height: `${val}%` }}
                            className={`flex-1 transition-all ${
                              idx >= 9
                                ? "bg-[#FF4D00]"
                                : "bg-neutral-900 dark:bg-neutral-700"
                            }`}
                          />
                        )
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: Architecture Matrix */}
              {activeTab === "stack" && (
                <div className="divide-y divide-neutral-200 font-mono text-xs dark:divide-neutral-800">
                  {[
                    { layer: "FRONTEND", tech: "Next.js 16 / React / TS", load: "99%" },
                    { layer: "API LAYER", tech: "Node.js / Express REST", load: "98%" },
                    { layer: "DATABASE", tech: "MongoDB Atlas / Aggregation", load: "99%" },
                    { layer: "AI & DATA", tech: "Python / RAG / LLM Pipelines", load: "95%" },
                    { layer: "SEARCH / SEO", tech: "SSR Schema / Edge CDN", load: "100%" },
                  ].map((row) => (
                    <div
                      key={row.layer}
                      className="flex items-center justify-between px-5 py-3.5"
                    >
                      <div>
                        <div className="text-[10px] text-[#FF4D00]">
                          {row.layer}
                        </div>
                        <div className="font-bold text-neutral-950 dark:text-white">
                          {row.tech}
                        </div>
                      </div>
                      <span className="border border-neutral-300 px-2 py-0.5 text-[10px] text-neutral-600 dark:border-neutral-700 dark:text-neutral-300">
                        {row.load}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Console Footer Status Bar */}
              <div className="flex items-center justify-between border-t border-neutral-200 bg-neutral-50 px-4 py-2.5 font-mono text-[10px] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900">
                <span>MERN // AI // DATA</span>
                <span className="font-bold text-neutral-950 dark:text-white">
                  READY TO DEPLOY
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
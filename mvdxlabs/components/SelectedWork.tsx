"use client";

import Link from "next/link";

const METRICS = [
  {
    index: "01",
    value: "40+",
    label: "Problems Solved",
    detail: "Production systems & workflows shipped",
  },
  {
    index: "02",
    value: "12K+",
    label: "Qualified Leads",
    detail: "Captured via custom funnels & AI engines",
  },
  {
    index: "03",
    value: "< 50ms",
    label: "System Latency",
    detail: "Edge-cached Next.js & Postgres pipelines",
  },
  {
    index: "04",
    value: "99.9%",
    label: "Uptime & Scale",
    detail: "Zero-bloat architecture built for growth",
  },
];

export default function SelectedWork() {
  return (
    <section
      id="work"
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="relative w-full overflow-hidden border-t border-white/10 !bg-black py-24 !text-white lg:py-32"
    >
      {/* Subtle Ambient Ember Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FF4D00]/[0.06] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Top Index & Minimal Headline */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-400">
              01 // TELEMETRY &amp; IMPACT
            </div>
            <h2 className="mt-4 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Engineered for <span className="text-[#FF4D00]">outcomes.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
            Bottlenecks eliminated. Pipelines automated. Qualified leads
            captured at scale.
          </p>
        </div>

        {/* Hairline 4-Column Analytics Grid */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {METRICS.map((item, idx) => (
            <div
              key={item.index}
              className={`group relative py-10 transition-colors duration-300 hover:bg-white/[0.02] sm:px-8 ${
                idx === 0 ? "sm:pl-0" : ""
              } ${idx === METRICS.length - 1 ? "sm:pr-0" : ""} ${
                idx >= 2 ? "sm:border-t sm:border-white/10 lg:border-t-0" : ""
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                <span>{item.index}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-800 transition-colors duration-300 group-hover:bg-[#FF4D00]" />
              </div>

              <div className="mt-6 text-4xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#FF4D00] sm:text-5xl">
                {item.value}
              </div>

              <div className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200">
                {item.label}
              </div>

              <p className="mt-1.5 text-xs leading-relaxed text-zinc-500">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Minimal Bottom Action Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            VERIFIED PRODUCTION METRICS // 2024—2026
          </span>

          <Link
            href="/#contact"
            className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:text-[#FF4D00]"
          >
            <span>Solve Your Bottleneck</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
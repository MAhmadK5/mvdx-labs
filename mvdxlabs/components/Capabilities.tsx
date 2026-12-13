"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICES_DATA } from "../data/servicesData";

export default function Capabilities() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES_DATA[activeIndex] || SERVICES_DATA[0];

  return (
    <section
      id="capabilities"
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="relative w-full overflow-hidden border-t border-white/10 !bg-black py-24 !text-white lg:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-400">
              02 // CORE CAPABILITIES
            </div>
            <h2 className="mt-4 text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built to <span className="text-[#FF4D00]">dominate.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-zinc-400">
            Five focused engineering disciplines. Direct execution from brief to
            production.
          </p>
        </div>

        {/* Hairline 12-Col Interactive Matrix */}
        <div className="mt-16 grid grid-cols-1 border-y border-white/10 lg:grid-cols-12">
          {/* Left 5 Cols: Discipline Selector */}
          <div className="divide-y divide-white/10 border-b border-white/10 lg:col-span-5 lg:border-r lg:border-b-0">
            {SERVICES_DATA.map((service, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex w-full items-center justify-between px-6 py-6 text-left transition-all duration-300 ${
                    isSelected
                      ? "bg-white/[0.04] text-white"
                      : "text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs font-bold tracking-widest ${
                        isSelected ? "text-[#FF4D00]" : "text-zinc-600"
                      }`}
                    >
                      {service.code}
                    </span>
                    <span className="text-lg font-bold tracking-tight sm:text-xl">
                      {service.shortTitle}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-xs transition-transform duration-300 ${
                      isSelected
                        ? "translate-x-0 text-[#FF4D00]"
                        : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 7 Cols: Active Discipline Blueprint */}
          <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF4D00]">
                  DISCIPLINE {active.code} // SPRINT: {active.timeline}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              </div>

              <h3 className="text-2xl leading-tight font-bold tracking-tight text-white sm:text-3xl">
                {active.headline}
              </h3>

              <p className="text-sm leading-relaxed text-zinc-400">
                {active.description}
              </p>

              {/* Deliverables Hairline Grid */}
              <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
                {active.deliverables.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-medium text-zinc-200"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 bg-[#FF4D00]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Links */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <Link
                href={`/services/${active.slug}`}
                className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:text-[#FF4D00]"
              >
                <span>Explore Field Work &amp; Engineer</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <Link
                href="/#contact"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-white transition hover:border-[#FF4D00] hover:bg-[#FF4D00]"
              >
                Scope Build
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
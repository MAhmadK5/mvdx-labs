"use client";

import Link from "next/link";
import AbstractHeroCanvas from "./AbstractHeroCanvas";

export default function HeroSection() {
  return (
    <section
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="relative w-full overflow-hidden !bg-black !text-white"
    >
      {/* Live Abstract Flowing Wave & Ember Canvas */}
      <AbstractHeroCanvas />

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl grid-cols-1 items-center gap-8 px-6 py-10 lg:grid-cols-12 lg:gap-6 lg:py-0">
        {/* Left Column: Ultra-Minimal Typography (6 Cols) */}
        <div className="relative z-10 flex h-full flex-col justify-between py-6 lg:col-span-6 lg:py-16">
          {/* Minimal Studio Index */}
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-400">
            MVDX // STUDIO
          </div>

          {/* Sharp, Minimal Display Headline */}
          <div className="my-14 lg:my-0">
            <h1 className="text-5xl leading-[1.03] font-bold tracking-tight text-white sm:text-6xl lg:text-[68px]">
              INJECTING CODE <span className="text-[#FF4D00]">INTO PROBLEMS.</span>
            </h1>
            <p className="mt-5 max-w-sm text-sm leading-relaxed font-normal text-zinc-300 sm:text-base">
              Web platforms &amp; AI systems engineered to scale.
            </p>
          </div>

          {/* Minimal Bottom Action */}
          <div className="flex items-center gap-8">
            <Link
              href="/#contact"
              className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:text-[#FF4D00]"
            >
              <span>Start a Build</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="#work"
              className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white"
            >
              <span>Work</span>
              <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </Link>
          </div>
        </div>

        {/* Right Column: Alpha-Masked Image Floating Over Waves (6 Cols) */}
        <div className="relative flex min-h-[420px] items-center justify-center sm:min-h-[540px] lg:col-span-6 lg:min-h-[calc(100vh-4rem)]">
          <div
            className="relative h-full w-full mix-blend-lighten"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 68% at 52% 50%, #000000 42%, transparent 82%)",
              maskImage:
                "radial-gradient(ellipse 68% 68% at 52% 50%, #000000 42%, transparent 82%)",
            }}
          >
            
          </div>
        </div>
      </div>
    </section>
  );
}
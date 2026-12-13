"use client";

import { useState } from "react";

const FAQS = [
  {
    index: "01",
    q: "How fast do you ship a production MVP?",
    a: "Most full-stack web platforms, custom stores, and AI integrations go from technical brief to live Vercel production in 2 to 5 weeks—with weekly live staging links.",
  },
  {
    index: "02",
    q: "Who actually writes the code?",
    a: "Zero outsourcing or junior handoffs. You work directly with MVDX Labs's principal engineers from database schema to UI deployment.",
  },
  {
    index: "03",
    q: "Do we own 100% of the code and infrastructure?",
    a: "Yes. Every repository, database, and cloud account is transferred cleanly to you on delivery with zero recurring agency lock-in fees.",
  },
];

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section
    id="faq"
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="relative w-full border-t border-white/10 !bg-black py-24 !text-white"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left 4 Cols */}
          <div className="lg:col-span-4">
            <div className="font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-zinc-400">
              03 // CLARITY
            </div>
            <h2 className="mt-4 text-3xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl">
              Direct <span className="text-[#FF4D00]">answers.</span>
            </h2>
          </div>

          {/* Right 8 Cols: Minimal Hairline Accordion */}
          <div className="divide-y divide-white/10 border-y border-white/10 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.index} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs font-bold text-[#FF4D00]">
                        {item.index}
                      </span>
                      <span className="text-base font-bold tracking-tight text-white sm:text-xl">
                        {item.q}
                      </span>
                    </div>
                    <span className="font-mono text-lg text-zinc-400">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <p className="mt-4 pl-9 text-sm leading-relaxed text-zinc-400">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
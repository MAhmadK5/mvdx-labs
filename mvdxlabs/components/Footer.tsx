"use client";

import { useEffect, useState } from "react";

function FooterLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MVDX Labs Logo"
      className="shrink-0"
    >
      <g transform="rotate(-38 38 22)">
        <path
          d="M31 10H45V18L55 38C56.8 41.6 54.2 46 50.2 46H25.8C21.8 46 19.2 41.6 21 38L31 18V10Z"
          fill="#0A0A0A"
          stroke="#FF4D00"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <rect x="29" y="7" width="18" height="4" rx="2" fill="#FF4D00" />
        <path
          d="M23.5 34C29 31.5 46 36 52.5 34L54.2 38C55.6 41 53.5 44.5 50.2 44.5H25.8C22.5 44.5 20.4 41 21.8 38L23.5 34Z"
          fill="#FF4D00"
        />
        <path
          d="M34 22L30.5 25.5L34 29M42 22L45.5 25.5L42 29M39.2 21L36.8 30"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M26 23C20 26 17 31 16.5 38"
        stroke="#FF4D00"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="28" r="2" fill="#FF4D00" />
      <circle cx="23" cy="33" r="1.6" fill="#FF4D00" />
      <circle cx="27" cy="48" r="1.8" fill="#FF4D00" />
      <path
        d="M12 41L10 56M20 41L18 56M7 46H23M6 52H22"
        stroke="#FF4D00"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const [pktTime, setPktTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Karachi",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setPktTime(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    await navigator.clipboard.writeText("connectahmadkhalid@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-neutral-200 bg-white text-neutral-950 transition-colors dark:border-neutral-800 dark:bg-neutral-950 dark:text-white">
      {/* Subtle Top Accent Bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-[#FF4D00] via-neutral-950 to-[#FF4D00] dark:via-neutral-800" />

      {/* Top Conversion Strip */}
      <div className="border-b border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-12 md:flex-row md:items-center">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#FF4D00]">
              00 // Direct Dispatch
            </span>
            <h3 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Ready to ship your next build?
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group flex items-center gap-3 border border-neutral-950 bg-white px-5 py-3 font-mono text-xs font-semibold transition hover:border-[#FF4D00] dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-[#FF4D00]"
            >
              <span>connectahmadkhalid@gmail.com</span>
              <span className="bg-neutral-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FF4D00] dark:bg-neutral-800">
                {copied ? "COPIED ✓" : "COPY"}
              </span>
            </button>

            <a
              href="#contact"
              className="bg-[#FF4D00] px-6 py-3 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
            >
              Start a Project →
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Architectural Directory */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Studio Telemetry (5 cols) */}
          <div className="space-y-5 lg:col-span-5">
            <a href="#" className="inline-flex items-center gap-3">
              <FooterLogo />
              <div className="flex items-baseline gap-1.5">
                <span className="text-lg font-extrabold tracking-tight uppercase">
                  MVDX
                </span>
                <span className="font-mono text-xs font-bold tracking-widest text-[#FF4D00] uppercase">
                  LABS
                </span>
              </div>
            </a>

            <p className="max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Independent software engineering studio building sub-second web
              platforms, custom e-commerce, and applied AI systems without
              agency bloat.
            </p>

            {/* Studio Location & Live Clock Box */}
            <div className="inline-flex items-center gap-4 border border-neutral-200 bg-neutral-50 px-4 py-2.5 font-mono text-[11px] dark:border-neutral-800 dark:bg-neutral-900">
              <span className="flex items-center gap-2 font-bold">
                <span className="h-2 w-2 bg-[#FF4D00]" />
                ISB, PK // REMOTE
              </span>
              <span className="text-neutral-300 dark:text-neutral-700">|</span>
              <span className="text-neutral-600 dark:text-neutral-400">
                {pktTime ? `${pktTime} PKT` : "UTC+5"}
              </span>
            </div>
          </div>

          {/* Col 2: Navigation (2 cols) */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold uppercase tracking-wider">
              <li>
                <a
                  href="#"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Overview
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Selected Work
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  href="#founder"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Founder
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Initiate Build
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Disciplines (3 cols) */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Disciplines
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold uppercase tracking-wider">
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  01 / AI & LLM Systems
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  02 / Data Science Products
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  03 / Full-Stack MERN Web
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  04 / Mobile Applications
                </a>
              </li>
              <li>
                <a
                  href="#capabilities"
                  className="text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  05 / Technical SEO
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Network & Channels (2 cols) */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
              Network
            </h4>
            <ul className="space-y-2.5 text-xs font-semibold uppercase tracking-wider">
              <li>
                <a
                  href="https://github.com/MAhmadK5"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  GitHub <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  LinkedIn <span>↗</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:connectahmadkhalid@gmail.com"
                  className="inline-flex items-center gap-1.5 text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
                >
                  Direct Mail <span>↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Architectural Wordmark */}
        <div className="mt-16 select-none border-t border-neutral-200 pt-10 dark:border-neutral-800">
          <div className="flex items-baseline justify-between">
            <span className="text-5xl font-black tracking-tighter text-neutral-950/90 uppercase sm:text-7xl lg:text-[108px] lg:leading-none dark:text-white/90">
              MVDX<span className="text-[#FF4D00]">.</span>LABS
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="flex h-12 w-12 shrink-0 items-center justify-center border border-neutral-950 bg-white font-mono text-sm font-bold transition hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00]"
            >
              ↑
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Stack Bar */}
      <div className="border-t border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-900/50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-5 font-mono text-[11px] text-neutral-500 sm:flex-row">
          <span>© 2026 MVDX LABS. ALL RIGHTS RESERVED.</span>
          <span className="text-neutral-700 dark:text-neutral-300">
            ENGINEERED WITH NEXT.JS // MONGODB // VERCEL
          </span>
        </div>
      </div>
    </footer>
  );
}
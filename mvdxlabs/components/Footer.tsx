"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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

  return (
    <footer
      style={{ backgroundColor: "#000000", color: "#ffffff" }}
      className="relative overflow-hidden border-t border-white/10 !bg-black !text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand & Live Telemetry */}
          <div className="space-y-6 lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <FooterLogo />
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-black tracking-[-0.04em] uppercase">
                  MVDX
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                <span className="font-mono text-[11px] font-bold tracking-[0.22em] text-zinc-400 uppercase">
                  LABS
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Web platforms &amp; AI systems engineered to scale. Zero agency
              bloat.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex items-center gap-3 border border-white/10 bg-white/[0.02] px-4 py-2.5 font-mono text-xs text-zinc-300 transition hover:border-[#FF4D00]"
              >
                <span>connectahmadkhalid@gmail.com</span>
                <span className="text-[10px] font-bold text-[#FF4D00]">
                  {copied ? "COPIED ✓" : "COPY"}
                </span>
              </button>
            </div>

            <div className="inline-flex items-center gap-4 border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-[11px] text-zinc-400">
              <span className="flex items-center gap-2 font-bold text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
                ISB // REMOTE
              </span>
              <span className="text-zinc-700">|</span>
              <span>{pktTime ? `${pktTime} PKT` : "UTC+5"}</span>
            </div>
          </div>

          {/* Col 2: Studio */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
              Studio
            </h4>
            <ul className="space-y-3 text-xs font-medium text-zinc-400">
              <li>
                <Link href="/" className="transition hover:text-white">
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/#work" className="transition hover:text-white">
                  Impact
                </Link>
              </li>
              <li>
                <Link href="/founder" className="transition hover:text-white">
                  Founder
                </Link>
              </li>
              <li>
                <Link href="/school" className="transition hover:text-white">
                  School
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-white">
                  Start Build
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Disciplines */}
          <div className="space-y-4 lg:col-span-3">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
              Disciplines
            </h4>
            <ul className="space-y-3 text-xs font-medium text-zinc-400">
              <li>
                <Link
                  href="/services/ai-systems"
                  className="transition hover:text-white"
                >
                  01 / AI &amp; LLM Systems
                </Link>
              </li>
              <li>
                <Link
                  href="/services/data-science"
                  className="transition hover:text-white"
                >
                  02 / Data Science
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-engineering"
                  className="transition hover:text-white"
                >
                  03 / Full-Stack Web
                </Link>
              </li>
              <li>
                <Link
                  href="/services/mobile-apps"
                  className="transition hover:text-white"
                >
                  04 / Mobile Apps
                </Link>
              </li>
              <li>
                <Link
                  href="/services/technical-seo"
                  className="transition hover:text-white"
                >
                  05 / Technical SEO
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Network */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-zinc-500">
              Network
            </h4>
            <ul className="space-y-3 text-xs font-medium text-zinc-400">
              <li>
                <a
                  href="https://github.com/MAhmadK5"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  GitHub ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/m-ahmad-khalid-bb0514377"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a
                  href="mailto:connectahmadkhalid@gmail.com"
                  className="transition hover:text-white"
                >
                  Email ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Wordmark + Back to Top */}
        <div className="mt-16 flex items-baseline justify-between border-t border-white/10 pt-10 select-none">
          <span className="text-5xl font-black tracking-tighter text-white/90 uppercase sm:text-7xl lg:text-[104px] lg:leading-none">
            MVDX<span className="text-[#FF4D00]">.</span>LABS
          </span>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 font-mono text-sm font-bold text-white transition hover:border-[#FF4D00] hover:bg-[#FF4D00]"
          >
            ↑
          </button>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 font-mono text-[11px] text-zinc-600 sm:flex-row">
          <span>© 2026 MVDX LABS. ALL RIGHTS RESERVED.</span>
          <span>ENGINEERED WITH NEXT.JS // MONGODB // VERCEL</span>
        </div>
      </div>
    </footer>
  );
}
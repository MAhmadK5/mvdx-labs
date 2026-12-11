"use client";

import { useState } from "react";
import ThemeToggle from "./ThemeToggle";

interface ServiceMenuItem {
  num: string;
  title: string;
  subtitle: string;
  href: string;
}

const serviceMenu: ServiceMenuItem[] = [
  {
    num: "01",
    title: "AI & LLM Systems",
    subtitle: "Custom agents, RAG pipelines & workflow automation",
    href: "#capabilities",
  },
  {
    num: "02",
    title: "Data Science Products",
    subtitle: "Predictive models, analytics engines & ML APIs",
    href: "#capabilities",
  },
  {
    num: "03",
    title: "Full-Stack Web",
    subtitle: "Next.js, MERN platforms & custom SaaS builds",
    href: "#capabilities",
  },
  {
    num: "04",
    title: "Mobile Applications",
    subtitle: "Cross-platform iOS & Android product engineering",
    href: "#capabilities",
  },
  {
    num: "05",
    title: "Technical SEO & Growth",
    subtitle: "Core Web Vitals, schema architecture & search velocity",
    href: "#capabilities",
  },
];

function MvdxLogo() {
  return (
    <svg
      width="34"
      height="34"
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

export default function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur-sm transition-colors dark:border-neutral-800 dark:bg-neutral-950/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Brand Logo + Wordmark */}
        <a href="#" className="group flex items-center gap-3">
          <MvdxLogo />
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-extrabold tracking-tight text-neutral-950 uppercase dark:text-white">
              MVDX
            </span>
            <span className="font-mono text-xs font-bold tracking-widest text-[#FF4D00] uppercase">
              LABS
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          <a
            href="#work"
            className="text-xs font-semibold uppercase tracking-widest text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
          >
            Work
          </a>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="flex items-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-widest text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            >
              Services
              <svg
                width="10"
                height="10"
                viewBox="0 0 12 12"
                fill="none"
                className={`transition-transform duration-200 ${
                  servicesOpen ? "rotate-180 text-[#FF4D00]" : ""
                }`}
              >
                <path
                  d="M2.5 4.5L6 8L9.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 w-[360px] -translate-x-1/2 pt-2">
                <div className="border border-neutral-950 bg-white shadow-[6px_6px_0px_0px_#0A0A0A] dark:border-neutral-700 dark:bg-neutral-950 dark:shadow-[6px_6px_0px_0px_#FF4D00]">
                  <div className="border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                      Engineering Disciplines
                    </span>
                  </div>
                  <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
                    {serviceMenu.map((item) => (
                      <a
                        key={item.num}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="group flex items-start gap-3.5 px-4 py-3.5 transition hover:bg-neutral-50 dark:hover:bg-neutral-900"
                      >
                        <span className="mt-0.5 font-mono text-[11px] font-bold text-[#FF4D00]">
                          {item.num}
                        </span>
                        <div>
                          <div className="text-xs font-bold uppercase tracking-wider text-neutral-950 group-hover:text-[#FF4D00] dark:text-white">
                            {item.title}
                          </div>
                          <p className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                            {item.subtitle}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Actions: Theme Switcher + CTA + Mobile Menu */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            className="bg-neutral-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-[#FF4D00] dark:bg-white dark:text-neutral-950 dark:hover:bg-[#FF4D00] dark:hover:text-white"
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="border border-neutral-950 p-2 text-neutral-950 dark:border-neutral-700 dark:text-white md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              {mobileOpen ? (
                <path
                  d="M6 6L18 18M6 18L18 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              ) : (
                <path
                  d="M3 7H21M3 12H21M3 17H21"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-6 dark:border-neutral-800 dark:bg-neutral-950 md:hidden">
          <div className="space-y-4">
            <a
              href="#work"
              onClick={() => setMobileOpen(false)}
              className="block text-xs font-bold uppercase tracking-widest text-neutral-950 dark:text-white"
            >
              Work
            </a>

            <div className="border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF4D00]">
                Services
              </p>
              <div className="space-y-3">
                {serviceMenu.map((item) => (
                  <a
                    key={item.num}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-2.5 text-xs font-semibold text-neutral-800 hover:text-[#FF4D00] dark:text-neutral-300"
                  >
                    <span className="font-mono text-[10px] text-[#FF4D00]">
                      {item.num}
                    </span>
                    <span>{item.title}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
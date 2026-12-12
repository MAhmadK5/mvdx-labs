"use client";

import { useState, useEffect } from "react";

function BrandLogo() {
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

const SERVICES = [
  { code: "01", name: "AI & LLM Systems", href: "#capabilities" },
  { code: "02", name: "Data Science & Analytics", href: "#capabilities" },
  { code: "03", name: "Full-Stack MERN & Web", href: "#capabilities" },
  { code: "04", name: "Cross-Platform Mobile Apps", href: "#capabilities" },
  { code: "05", name: "Technical SEO & Speed", href: "#capabilities" },
];

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("mvdx-theme");
    const prefersDark =
      saved === "dark" ||
      (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDarkMode(prefersDark);
    document.documentElement.classList.toggle("dark", prefersDark);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mvdx-theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md transition-colors dark:border-neutral-800 dark:bg-neutral-950/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand Lockup */}
        <a href="#" className="flex items-center gap-3">
          <BrandLogo />
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-extrabold tracking-tight uppercase">
              MVDX
            </span>
            <span className="font-mono text-[11px] font-bold tracking-widest text-[#FF4D00] uppercase">
              LABS
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#work"
            className="text-xs font-bold uppercase tracking-widest text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
          >
            Work
          </a>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className="flex items-center gap-1.5 py-2 text-xs font-bold uppercase tracking-widest text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
            >
              <span>Services</span>
              <span className="font-mono text-[10px] text-[#FF4D00]">
                {servicesOpen ? "−" : "+"}
              </span>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 w-72 border border-neutral-200 bg-white p-2 shadow-xl dark:border-neutral-800 dark:bg-neutral-950">
                {SERVICES.map((service) => (
                  <a
                    key={service.code}
                    href={service.href}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-3 px-3 py-2.5 text-xs font-semibold transition hover:bg-neutral-100 hover:text-[#FF4D00] dark:hover:bg-neutral-900"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#FF4D00]">
                      {service.code}
                    </span>
                    <span>{service.name}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#founder"
            className="text-xs font-bold uppercase tracking-widest text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
          >
            Founder
          </a>

          <a
            href="#contact"
            className="bg-neutral-950 px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#FF4D00] dark:bg-white dark:text-neutral-950 dark:hover:bg-[#FF4D00] dark:hover:text-white"
          >
            Start a Project
          </a>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center border border-neutral-200 font-mono text-xs font-bold transition hover:border-[#FF4D00] hover:text-[#FF4D00] dark:border-neutral-800"
          >
            {darkMode ? "☀" : "☾"}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 items-center justify-center border border-neutral-200 font-mono text-xs dark:border-neutral-800"
          >
            {darkMode ? "☀" : "☾"}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="border border-neutral-200 px-3 py-2 font-mono text-xs font-bold uppercase dark:border-neutral-800"
          >
            {mobileMenuOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-6 md:hidden dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex flex-col space-y-4">
            <a
              href="#work"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold uppercase tracking-widest hover:text-[#FF4D00]"
            >
              01 // Work
            </a>
            <a
              href="#capabilities"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold uppercase tracking-widest hover:text-[#FF4D00]"
            >
              02 // Services & Capabilities
            </a>
            <a
              href="#founder"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-bold uppercase tracking-widest hover:text-[#FF4D00]"
            >
              03 // Founder
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="bg-[#FF4D00] px-4 py-3 text-center font-mono text-xs font-bold uppercase tracking-widest text-white"
            >
              Start a Project →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
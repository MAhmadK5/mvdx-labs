"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

function FlaskCodeLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MVDX Labs Flask Logo"
      className="shrink-0 transition-transform duration-300 group-hover:scale-105"
    >
      {/* Tilted Laboratory Flask */}
      <g transform="rotate(-38 38 22)">
        <path
          d="M31 10H45V18L55 38C56.8 41.6 54.2 46 50.2 46H25.8C21.8 46 19.2 41.6 21 38L31 18V10Z"
          fill="#0A0A0A"
          stroke="#FF4D00"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <rect x="29" y="7" width="18" height="4" rx="2" fill="#FF4D00" />
        {/* Signal-Orange Liquid Inside Flask */}
        <path
          d="M23.5 34C29 31.5 46 36 52.5 34L54.2 38C55.6 41 53.5 44.5 50.2 44.5H25.8C22.5 44.5 20.4 41 21.8 38L23.5 34Z"
          fill="#FF4D00"
        />
        {/* Code Syntax Inside Flask */}
        <path
          d="M34 22L30.5 25.5L34 29M42 22L45.5 25.5L42 29M39.2 21L36.8 30"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Flowing Liquid Stream & Spark Droplets */}
      <path
        d="M26 23C20 26 17 31 16.5 38"
        stroke="#FF4D00"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="28" r="2" fill="#FF4D00" />
      <circle cx="23" cy="33" r="1.6" fill="#FF4D00" />
      <circle cx="27" cy="48" r="1.8" fill="#FF4D00" />

      {/* Code Grid / Hashtag Matrix Fed by Liquid */}
      <path
        d="M12 41L10 56M20 41L18 56M7 46H23M6 52H22"
        stroke="#FF4D00"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ThemeToggleSwitch({
  darkMode,
  onToggle,
  overHero,
}: {
  darkMode: boolean;
  onToggle: () => void;
  overHero: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={darkMode}
      aria-label="Toggle dark and light mode"
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      onClick={onToggle}
      className={`relative inline-flex h-8 w-14 shrink-0 cursor-pointer items-center rounded-full border p-1 transition-colors duration-300 hover:border-[#FF4D00] ${
        overHero
          ? "border-white/15 bg-white/5"
          : "border-neutral-300 bg-neutral-200/80 dark:border-white/15 dark:bg-zinc-900"
      }`}
    >
      {/* Background Track Icons */}
      <span className="pointer-events-none absolute left-2 text-[10px] text-amber-400 opacity-80">
        ☀
      </span>
      <span className="pointer-events-none absolute right-2 text-[10px] text-zinc-400 opacity-80">
        ☾
      </span>

      {/* Sliding Round Knob */}
      <span
        className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          darkMode
            ? "translate-x-6 rotate-0 bg-[#FF4D00] text-white"
            : "translate-x-0 rotate-180 bg-white text-black"
        }`}
      >
        {darkMode ? (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
        ) : (
          <svg
            className="h-3.5 w-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        )}
      </span>
    </button>
  );
}

const SERVICES = [
  { code: "01", name: "AI & LLM Systems", href: "/services/ai-systems" },
  { code: "02", name: "Data Science & Analytics", href: "/services/data-science" },
  { code: "03", name: "Full-Stack MERN & Web", href: "/services/web-engineering" },
  { code: "04", name: "Cross-Platform Mobile", href: "/services/mobile-apps" },
  { code: "05", name: "Technical SEO & Speed", href: "/services/technical-seo" },
];

export default function Header() {
  const [darkMode, setDarkMode] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem("mvdx-theme");
    const isDark = saved ? saved === "dark" : true;
    setDarkMode(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = !darkMode;
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("mvdx-theme", next ? "dark" : "light");
  };

  // True when floating transparently over the pitch-black Hero on "/"
  const isTransparentHero = pathname === "/" && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
        isTransparentHero
          ? "border-b border-transparent bg-transparent py-2 text-white"
          : "border-b border-neutral-200/80 bg-white/85 py-0 text-neutral-950 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-black/80 dark:text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        {/* Left: Dynamic Back Button + Flask Code Logo & Wordmark */}
        <div className="flex items-center gap-3">
          {pathname !== "/" && (
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go Back"
              className="group flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100/80 text-neutral-800 transition-all hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-white dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00] dark:hover:text-white"
            >
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          <Link href="/" className="group flex items-center gap-2.5">
            <FlaskCodeLogo />
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black tracking-[-0.04em] uppercase">
                MVDX
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D00]" />
              <span
                className={`font-mono text-[11px] font-bold tracking-[0.22em] uppercase ${
                  isTransparentHero
                    ? "text-zinc-400"
                    : "text-neutral-500 dark:text-zinc-400"
                }`}
              >
                LABS
              </span>
            </div>
          </Link>
        </div>

        {/* Center: Clean Minimal Navigation */}
        <nav
          className={`hidden items-center gap-8 text-sm font-medium md:flex ${
            isTransparentHero
              ? "text-zinc-300"
              : "text-neutral-600 dark:text-zinc-400"
          }`}
        >
          <Link
            href="/#work"
            className={`transition ${
              isTransparentHero
                ? "hover:text-white"
                : "hover:text-neutral-950 dark:hover:text-white"
            }`}
          >
            Work
          </Link>

          {/* Services Hover Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`flex items-center gap-1 py-2 transition ${
                isTransparentHero
                  ? "hover:text-white"
                  : "hover:text-neutral-950 dark:hover:text-white"
              }`}
            >
              <span>Services</span>
              <span className="font-mono text-[10px] text-[#FF4D00]">
                {servicesOpen ? "−" : "+"}
              </span>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-1/2 w-64 -translate-x-1/2 rounded-xl border border-white/10 bg-zinc-950/95 p-1.5 text-white shadow-2xl backdrop-blur-xl">
                {SERVICES.map((item) => (
                  <Link
                    key={item.code}
                    href={item.href}
                    onClick={() => setServicesOpen(false)}
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-semibold text-zinc-300 transition hover:bg-white/5 hover:text-[#FF4D00]"
                  >
                    <span className="font-mono text-[10px] font-bold text-[#FF4D00]">
                      {item.code}
                    </span>
                    <span>{item.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/founder"
            className={`transition ${
              isTransparentHero
                ? "hover:text-white"
                : "hover:text-neutral-950 dark:hover:text-white"
            } ${
              pathname === "/founder"
                ? "font-semibold text-neutral-950 dark:text-white"
                : ""
            }`}
          >
            Founder
          </Link>

          <Link
            href="/school"
            className={`transition ${
              isTransparentHero
                ? "hover:text-white"
                : "hover:text-neutral-950 dark:hover:text-white"
            } ${
              pathname === "/school"
                ? "font-semibold text-neutral-950 dark:text-white"
                : ""
            }`}
          >
            School
          </Link>
        </nav>

        <Link href="/#faq" className="transition hover:text-white">
  FAQ
</Link>

        {/* Right: Round Animated Switch + CTA Pill */}
        <div className="hidden items-center gap-4 md:flex">
          <ThemeToggleSwitch
            darkMode={darkMode}
            onToggle={toggleTheme}
            overHero={isTransparentHero}
          />

          <Link
            href="/#contact"
            className={`rounded-full border px-5 py-2 text-xs font-bold uppercase tracking-wider transition ${
              isTransparentHero
                ? "border-white/15 bg-white/5 text-white backdrop-blur-md hover:border-[#FF4D00] hover:bg-[#FF4D00]"
                : "border-neutral-950 bg-neutral-950 text-white hover:border-[#FF4D00] hover:bg-[#FF4D00] dark:border-white/15 dark:bg-zinc-900 dark:hover:border-[#FF4D00] dark:hover:bg-[#FF4D00]"
            }`}
          >
            Start Build
          </Link>
        </div>

        {/* Mobile Controls: Round Switch + Menu Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggleSwitch
            darkMode={darkMode}
            onToggle={toggleTheme}
            overHero={isTransparentHero}
          />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-bold uppercase ${
              isTransparentHero
                ? "border-white/15 bg-white/5 text-white"
                : "border-neutral-200 text-neutral-800 dark:border-white/15 dark:text-zinc-200"
            }`}
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-6 py-6 text-neutral-950 md:hidden dark:border-white/10 dark:bg-black dark:text-white">
          <div className="flex flex-col space-y-4 text-sm font-semibold">
            <Link
              href="/#work"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-neutral-700 hover:text-[#FF4D00] dark:text-zinc-300"
            >
              <span>Work</span>
              <span className="font-mono text-xs text-[#FF4D00]">→</span>
            </Link>
            <Link
              href="/services/web-engineering"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-neutral-700 hover:text-[#FF4D00] dark:text-zinc-300"
            >
              <span>Services</span>
              <span className="font-mono text-xs text-[#FF4D00]">→</span>
            </Link>
            <Link
              href="/founder"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-neutral-700 hover:text-[#FF4D00] dark:text-zinc-300"
            >
              <span>Founder</span>
              <span className="font-mono text-xs text-[#FF4D00]">→</span>
            </Link>
            <Link
              href="/school"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between text-neutral-700 hover:text-[#FF4D00] dark:text-zinc-300"
            >
              <span>School</span>
              <span className="font-mono text-xs text-[#FF4D00]">→</span>
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block rounded-full bg-[#FF4D00] py-3 text-center font-mono text-xs font-bold uppercase tracking-widest text-white"
            >
              Start Build →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
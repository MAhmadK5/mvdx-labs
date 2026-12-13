"use client";

import React from "react";

type TechLogoItem = {
  label: string;
  icon: React.ReactNode;
};

const TECH_LOGOS: TechLogoItem[] = [
  {
    label: "AI & LLMs",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2L14.4 8.6L21 11L14.4 13.4L12 20L9.6 13.4L3 11L9.6 8.6L12 2ZM19 16L19.9 18.1L22 19L19.9 19.9L19 22L18.1 19.9L16 19L18.1 18.1L19 16Z" />
      </svg>
    ),
  },
  {
    label: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c2.25 0 4.33-.74 6-2l-7.2-9.2v6.2H9.3V7.5h1.5l7.9 10.1A9.96 9.96 0 0022 12c0-5.52-4.48-10-10-10zm3.6 5.5h1.5v6.4l-1.5-1.9V7.5z" />
      </svg>
    ),
  },
  {
    label: "Data Science",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="3" />
        <circle cx="5" cy="6" r="2" />
        <circle cx="19" cy="6" r="2" />
        <circle cx="5" cy="18" r="2" />
        <circle cx="19" cy="18" r="2" />
        <path d="M9.8 10.2L6.6 7.4M14.2 10.2l3.2-2.8M9.8 13.8l-3.2 2.8M14.2 13.8l3.2 2.8" />
      </svg>
    ),
  },
  {
    label: "React",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        className="h-5 w-5"
      >
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <ellipse cx="12" cy="12" rx="10" ry="4.2" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    label: "Python",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M11.9 2C8.5 2 8.8 3.5 8.8 3.5V5.2H12V5.8H7.2S5 5.5 5 8.9c0 3.4 1.9 3.3 1.9 3.3h1.1v-1.7s-.1-1.9 1.9-1.9h3.3s1.8.1 1.8-1.7V3.9S15.3 2 11.9 2zm-1.8 1.1c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7zm2 18.9c3.4 0 3.1-1.5 3.1-1.5v-1.7H12v-.6h4.8s2.2.3 2.2-3.1c0-3.4-1.9-3.3-1.9-3.3H16v1.7s.1 1.9-1.9 1.9h-3.3s-1.8-.1-1.8 1.7v3s-.3 1.9 3.1 1.9zm1.8-1.1c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" />
      </svg>
    ),
  },
  {
    label: "Node & MERN",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 2L3.5 6.9v10.2L12 22l8.5-4.9V6.9L12 2zm0 2.3l6.5 3.8v7.8L12 19.7l-6.5-3.8V8.1L12 4.3z" />
      </svg>
    ),
  },
  {
    label: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M3 5a2 2 0 012-2h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5zm4.5 5.2v1.6h2.4V18h1.9v-6.2h2.4v-1.6H7.5zm9.9 2.3c-.9 0-1.5.4-1.5 1.1 0 .6.4.9 1.3 1.2l.6.2c.5.2.7.3.7.6 0 .3-.3.5-.8.5-.6 0-1.1-.2-1.5-.6l-.9 1.2c.6.6 1.4.9 2.4.9 1.5 0 2.5-.8 2.5-2 0-.9-.5-1.5-1.6-1.8l-.6-.2c-.4-.1-.6-.2-.6-.5 0-.3.3-.4.7-.4.4 0 .9.2 1.3.4l.8-1.1c-.5-.4-1.1-.5-1.8-.5z" />
      </svg>
    ),
  },
  {
    label: "Vector & Cloud",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.5 2L4 14h7.5l-1 8L20 10h-7.5l1-8z" />
      </svg>
    ),
  },
];

export default function MarqueeBanner() {
  return (
    <div
      className="relative w-full overflow-hidden bg-transparent py-7 text-neutral-600 dark:text-zinc-400"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <div className="mvdx-marquee-track flex w-max items-center">
        {[...Array(4)].map((_, loopIndex) => (
          <div key={loopIndex} className="flex shrink-0 items-center">
            {TECH_LOGOS.map((item) => (
              <div
                key={`${loopIndex}-${item.label}`}
                className="group flex cursor-default items-center gap-2.5 px-8 opacity-65 transition-all duration-300 hover:opacity-100"
              >
                <span className="text-neutral-800 transition-colors duration-300 group-hover:text-[#FF4D00] dark:text-zinc-200 dark:group-hover:text-[#FF4D00]">
                  {item.icon}
                </span>
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-neutral-700 uppercase transition-colors duration-300 group-hover:text-neutral-950 dark:text-zinc-300 dark:group-hover:text-white">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .mvdx-marquee-track {
              animation: mvdx-infinite-scroll 36s linear infinite;
            }
            .mvdx-marquee-track:hover {
              animation-play-state: paused;
            }
            @keyframes mvdx-infinite-scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `,
        }}
      />
    </div>
  );
}
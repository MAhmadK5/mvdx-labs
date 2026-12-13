import type { Metadata } from "next";
import { Jost, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import AbstractAurora from "../components/AbstractAurora";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MVDX Labs — Web & AI Engineering Studio",
  description:
    "Where logic meets craft. Engineered MERN, Next.js, and applied AI systems that scale.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jost.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-black font-[family-name:var(--font-jost)] text-white antialiased">
        {children}
<AbstractAurora/>
        
      </body>
    </html>
  );
}
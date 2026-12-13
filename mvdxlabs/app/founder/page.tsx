import Link from "next/link";
import Header from "../../components/Header";
import FounderSection from "../../components/FounderSection";
import MarqueeBanner from "../../components/MarqueeBanner";
import Footer from "../../components/Footer";

export const metadata = {
  title: "Founder & Principal Engineer — MVDX Labs",
  description:
    "Muhammad Ahmad Khalid — Founder & Principal Full-Stack MERN & Next.js Engineer at MVDX Labs.",
};

export default function FounderPage() {
  return (
    <main className="min-h-screen bg-white text-neutral-950 transition-colors selection:bg-[#FF4D00] selection:text-white dark:bg-neutral-950 dark:text-white">
      <Header />

      {/* Top Breadcrumb Bar */}
      <div className="border-b border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-neutral-500">
            <Link href="/" className="transition hover:text-[#FF4D00]">
              MVDX.LABS
            </Link>
            <span>/</span>
            <span className="font-bold text-neutral-950 dark:text-white">
              FOUNDER
            </span>
          </div>

          <Link
            href="/"
            className="font-bold uppercase tracking-widest text-neutral-700 transition hover:text-[#FF4D00] dark:text-neutral-300"
          >
            ← Back to Studio
          </Link>
        </div>
      </div>

      {/* Main Founder Dossier */}
      <FounderSection />

      {/* Moving Studio Ticker */}
      <MarqueeBanner />

      <Footer />
    </main>
  );
}
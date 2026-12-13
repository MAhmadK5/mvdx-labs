import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import MarqueeBanner from "../components/MarqueeBanner";
import SelectedWork from "../components/SelectedWork";
import Capabilities from "../components/Capabilities";
import FaqSection from "../components/FaqSection";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-950 transition-colors selection:bg-[#FF4D00] selection:text-white dark:bg-neutral-950 dark:text-white">
      <Header />
      <HeroSection />
      <MarqueeBanner />
      <SelectedWork />
      <Capabilities />
      <FaqSection />

      {/* Contact / Initiate Build Section */}
      <section id="contact" className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
                03 // Initiate Build
              </span>
              <h2 className="text-3xl font-black tracking-tight uppercase sm:text-5xl">
                Start a Project
              </h2>
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                Share your product scope, target timeline, and technical goals.
                Your brief writes directly to our MongoDB pipeline and we
                respond within 24 hours.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
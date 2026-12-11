import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import ContactForm from "../components/ContactForm";

interface ServiceItem {
  num: string;
  title: string;
  desc: string;
}

const services: ServiceItem[] = [
  {
    num: "01",
    title: "Full-Stack Web Platforms",
    desc: "Production SaaS apps, internal dashboards, and REST APIs built with Next.js, Node, Express, and MongoDB.",
  },
  {
    num: "02",
    title: "Custom E-Commerce",
    desc: "High-converting storefronts engineered for instant page loads, clean architecture, and frictionless checkout.",
  },
  {
    num: "03",
    title: "AI-Powered MVPs",
    desc: "Rapidly shipped AI tools and custom LLM workflows designed to validate and scale fast.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-950 transition-colors selection:bg-[#FF4D00] selection:text-white dark:bg-neutral-950 dark:text-white">
      <Header />
      <HeroSection />

      {/* Capabilities Grid */}
      <section
        id="capabilities"
        className="border-b border-neutral-200 bg-neutral-50/50 transition-colors dark:border-neutral-800 dark:bg-neutral-900/40"
      >
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="mb-14 flex items-baseline justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-neutral-950 dark:text-white">
              Core Capabilities
            </h2>
            <span className="font-mono text-xs text-neutral-400">01 — 03</span>
          </div>

          <div className="grid divide-y divide-neutral-200 border border-neutral-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-950">
            {services.map((item) => (
              <div
                key={item.num}
                className="group p-8 transition hover:bg-neutral-50 dark:hover:bg-neutral-900/60"
              >
                <span className="mb-6 block font-mono text-xs font-bold text-[#FF4D00]">
                  {item.num}
                </span>
                <h3 className="mb-3 text-xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-6xl px-6 py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              Initiate Build
            </span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
              Have a product in mind?
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              Share your scope and target timeline. Every inquiry goes straight
              to our engineering team—no account managers, no middlemen.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-xs text-neutral-500 sm:flex-row">
          <span className="font-semibold uppercase tracking-widest text-neutral-950 dark:text-white">
            © 2026 MVDX LABS
          </span>
          <span className="font-mono">NEXT.JS / EXPRESS / MONGODB</span>
        </div>
      </footer>
    </main>
  );
}
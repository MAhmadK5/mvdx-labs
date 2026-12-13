import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import MarqueeBanner from "../../../components/MarqueeBanner";
import Footer from "../../../components/Footer";
import { SERVICES_DATA } from "../../../data/servicesData";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found — MVDX Labs" };

  return {
    title: `${service.title} — MVDX Labs`,
    description: service.headline,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-neutral-950 transition-colors selection:bg-[#FF4D00] selection:text-white dark:bg-neutral-950 dark:text-white">
      <Header />

      {/* Top Breadcrumb & Service Switcher */}
      <div className="border-b border-neutral-200 bg-neutral-50/70 dark:border-neutral-800 dark:bg-neutral-900/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-neutral-500">
            <Link href="/" className="transition hover:text-[#FF4D00]">
              MVDX.LABS
            </Link>
            <span>/</span>
            <span>SERVICES</span>
            <span>/</span>
            <span className="font-bold text-neutral-950 uppercase dark:text-white">
              {service.shortTitle}
            </span>
          </div>

          {/* Quick Discipline Switcher Pills */}
          <div className="flex flex-wrap gap-1.5">
            {SERVICES_DATA.map((item) => {
              const active = item.slug === service.slug;
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className={`border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition ${
                    active
                      ? "border-[#FF4D00] bg-[#FF4D00] text-white"
                      : "border-neutral-300 text-neutral-600 hover:border-neutral-950 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-white"
                  }`}
                >
                  {item.code}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Discipline Hero */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="space-y-5 lg:col-span-8">
              <span className="inline-block bg-neutral-950 px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00] dark:bg-neutral-900">
                DISCIPLINE {service.code} // EST. SPRINT: {service.timeline}
              </span>
              <h1 className="text-4xl font-black tracking-tight uppercase sm:text-6xl">
                {service.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
                {service.description}
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center bg-[#FF4D00] px-7 py-4 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-neutral-950 dark:hover:bg-white dark:hover:text-neutral-950"
              >
                Initiate {service.shortTitle} Build →
              </Link>
            </div>
          </div>

          {/* Deliverables Matrix */}
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((del, idx) => (
              <div
                key={del}
                className="border border-neutral-200 bg-neutral-50/60 p-5 dark:border-neutral-800 dark:bg-neutral-900/30"
              >
                <div className="font-mono text-[10px] font-bold text-[#FF4D00]">
                  SPEC // 0{idx + 1}
                </div>
                <div className="mt-2 text-sm font-extrabold">{del}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shipped Work in This Field */}
      <section className="border-b border-neutral-200 py-20 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              FIELD PROOF // DEPLOYED SYSTEMS
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-4xl">
              Shipped {service.shortTitle} Work
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {service.projects.map((proj) => (
              <article
                key={proj.title}
                className="flex flex-col justify-between border border-neutral-200 bg-white p-8 transition hover:border-[#FF4D00] dark:border-neutral-800 dark:bg-neutral-950"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500">
                      {proj.clientOrType}
                    </span>
                    <span className="bg-neutral-100 px-2.5 py-1 font-mono text-[11px] font-bold text-[#FF4D00] dark:bg-neutral-900">
                      {proj.metrics}
                    </span>
                  </div>

                  <h3 className="text-2xl font-black tracking-tight">
                    {proj.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {proj.summary}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-neutral-200 px-2.5 py-1 font-mono text-[11px] font-semibold dark:border-neutral-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 border-t border-neutral-100 pt-5 dark:border-neutral-900">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-neutral-950 transition hover:text-[#FF4D00] dark:text-white dark:hover:text-[#FF4D00]"
                  >
                    Inspect Live System <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engineer Behind This Discipline */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-10">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF4D00]">
              LEADERSHIP // ARCHITECT DOSSIER
            </span>
            <h2 className="mt-2 text-3xl font-black tracking-tight uppercase sm:text-4xl">
              The Engineer Behind These Builds
            </h2>
          </div>

          <div className="grid gap-8 border border-neutral-950 bg-neutral-950 p-8 text-white sm:p-12 lg:grid-cols-12 dark:border-neutral-800">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-[#FF4D00] font-mono text-base font-black text-[#FF4D00]">
                  {service.engineer.initials}
                </div>
                <div>
                  <h3 className="text-xl font-black uppercase tracking-tight">
                    {service.engineer.name}
                  </h3>
                  <p className="font-mono text-xs text-neutral-400">
                    {service.engineer.role}
                  </p>
                </div>
              </div>

              <div className="border-t border-neutral-800 pt-4 font-mono text-xs text-[#FF4D00]">
                FOCUS: {service.engineer.focus}
              </div>

              <p className="text-sm leading-relaxed text-neutral-300">
                {service.engineer.bio}
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-6 border-t border-neutral-800 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <div className="mb-3 font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-500">
                  Verified Credentials & Track Record
                </div>
                <ul className="space-y-2.5">
                  {service.engineer.credentials.map((cred) => (
                    <li
                      key={cred}
                      className="flex items-center gap-3 border border-neutral-800 bg-neutral-900/60 px-4 py-3 font-mono text-xs"
                    >
                      <span className="h-2 w-2 shrink-0 bg-[#FF4D00]" />
                      <span>{cred}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/founder"
                  className="border border-neutral-700 px-5 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:border-[#FF4D00] hover:text-[#FF4D00]"
                >
                  Full Founder Dossier →
                </Link>
                <Link
                  href="/#contact"
                  className="bg-[#FF4D00] px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-white transition hover:bg-white hover:text-neutral-950"
                >
                  Book Technical Scope
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeBanner />
      <Footer />
    </main>
  );
}
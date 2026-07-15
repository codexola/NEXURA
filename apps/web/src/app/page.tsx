import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Star } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";
import { Icon } from "@/components/icon";
import {
  company,
  services,
  stats,
  values,
  process,
  projects,
  techStack,
} from "@/lib/content";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="mesh-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate [background-size:44px_44px] opacity-40" />
        <Image
          src="/images/tokyo-hero.jpg"
          alt="Tokyo skyline at dusk"
          fill
          priority
          className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
        />
        <div className="container relative grid items-center gap-12 py-24 lg:grid-cols-2 lg:py-32">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-200 backdrop-blur animate-fade-up">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Tokyo, Japan · Global delivery
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl animate-fade-up">
              We build <span className="text-gradient">AI & software</span> with a
              borderless team.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300 animate-fade-up">
              {company.name} is a {company.location}-based development company. We
              assemble senior engineers worldwide and ship production-grade
              products on transparent, milestone-based contracts.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 animate-fade-up">
              <Link href="/contact" className="btn-primary">
                Start a project <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-ghost">
                Explore services
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              Trusted by founders and enterprises across 3 continents
            </div>
          </div>

          {/* Hero stat card */}
          <Reveal className="lg:justify-self-end">
            <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-2 shadow-glow backdrop-blur">
              <div className="rounded-2xl bg-ink-800/80 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    Delivery snapshot
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-medium text-emerald-300">
                    On track
                  </span>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-4">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl border border-white/5 bg-white/5 p-4"
                    >
                      <div className="text-2xl font-extrabold text-white">
                        {s.value}
                      </div>
                      <div className="mt-1 text-xs leading-snug text-slate-400">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  {["Milestone 1 · Discovery", "Milestone 2 · MVP build", "Milestone 3 · Launch"].map(
                    (m, i) => (
                      <div key={m} className="flex items-center gap-3">
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full ${
                            i < 2 ? "bg-brand-500 text-white" : "bg-white/10 text-slate-400"
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm text-slate-300">{m}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Tech marquee */}
        <div className="relative border-t border-white/10 bg-ink-900/60 py-6">
          <div className="container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
            {techStack.map((t) => (
              <span key={t} className="whitespace-nowrap">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="One team for the full product lifecycle"
          description="From AI research to shipping and maintenance, our service lines cover everything modern software teams need."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <div className="card card-hover h-full">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {s.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {s.points.map((p) => (
                    <li
                      key={p}
                      className="flex items-center gap-2 text-sm text-slate-600"
                    >
                      <Check className="h-4 w-4 text-brand-500" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className="btn-outline">
            See all services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      {/* Values / Why us */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Why NEXURA"
              title="A development partner built for how modern teams actually work"
              description="We combine Japanese operational discipline with a distributed, AI-native engineering culture."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {values.map((v, i) => (
                <Reveal key={v.title} delay={i * 60}>
                  <div className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-brand-600 shadow-soft">
                      <Icon name={v.icon} className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">
                        {v.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                        {v.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="lg:justify-self-end">
            <div className="relative">
              <div className="overflow-hidden rounded-3xl shadow-glow">
                <Image
                  src="/images/team-office.jpg"
                  alt="Distributed team collaborating"
                  width={640}
                  height={720}
                  className="h-[420px] w-full object-cover sm:h-[520px]"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-soft sm:block">
                <div className="text-3xl font-extrabold text-slate-900">18</div>
                <div className="text-sm text-slate-500">countries, one team</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process */}
      <Section>
        <SectionHeading
          eyebrow="How we work"
          title="Milestone-based delivery, end to end"
          description="Client payments and developer payouts are both tied to reviewed, approved work — so incentives stay aligned."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 60}>
              <div className="card h-full">
                <span className="font-mono text-sm font-bold text-brand-500">
                  {p.step}
                </span>
                <h3 className="mt-3 text-base font-bold text-slate-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured work */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Selected work"
              title="Products we've shipped"
            />
            <Link href="/portfolio" className="btn-outline">
              View portfolio <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <article className="group card card-hover h-full overflow-hidden p-0">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700 backdrop-blur">
                      {p.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {p.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.results.map((r) => (
                        <span
                          key={r}
                          className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

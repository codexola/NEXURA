import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { company, jobs, perks } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join NEXURA's global network of independent engineers. Remote-first, milestone-based contracts, modern stack.",
};

const steps = [
  "Register & verify email",
  "Complete your profile",
  "Add resume & portfolio",
  "List technical skills",
  "Register wallet & bank",
  "Upload documents",
  "Review & approval",
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Join a borderless engineering network"
        description="We work with senior engineers, designers, and delivery leads worldwide as long-term independent contractors — paid on completed milestones, in the currency you choose."
      >
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        />
      </PageHero>

      {/* Perks + image */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Why join</span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Meaningful work, on your terms
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Work with a vetted community on real products for real clients.
              No timezone politics, no bureaucracy — just great engineering and
              transparent pay.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  <span className="text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="lg:justify-self-end">
            <div className="overflow-hidden rounded-3xl shadow-glow">
              <Image
                src="/images/team-highfive.jpg"
                alt="Team celebrating together"
                width={640}
                height={520}
                className="h-[440px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Onboarding steps */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="How to join"
            title="A clear path from application to first project"
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s} delay={i * 50}>
                <div className="card flex h-full items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm font-semibold text-slate-800">
                    {s}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <Section>
        <SectionHeading
          eyebrow="Open roles"
          title="Where we're hiring now"
          description="Don't see a perfect fit? We're always meeting exceptional engineers — introduce yourself."
        />
        <div className="mx-auto mt-12 max-w-4xl space-y-4">
          {jobs.map((j, i) => (
            <Reveal key={j.title} delay={i * 50}>
              <a
                href={`mailto:${company.careersEmail}?subject=${encodeURIComponent(
                  `Application: ${j.title}`
                )}`}
                className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-glow sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900">
                      {j.title}
                    </h3>
                    <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                      {j.team}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-600">{j.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" /> {j.location}
                    </span>
                    <span>{j.type}</span>
                  </div>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-700">
                  Apply <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="py-20">
        <div className="container">
          <Reveal>
            <div className="mesh-hero relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-16">
              <div className="absolute inset-0 bg-grid-slate [background-size:40px_40px] opacity-30" />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  Ready to apply?
                </h2>
                <p className="mt-4 text-lg text-slate-300">
                  Send your resume and portfolio and tell us what you love to
                  build. We review every application.
                </p>
                <a
                  href={`mailto:${company.careersEmail}?subject=${encodeURIComponent(
                    "Developer application"
                  )}`}
                  className="btn-primary mt-8"
                >
                  Email {company.careersEmail} <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

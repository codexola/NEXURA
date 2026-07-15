import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";
import { Icon } from "@/components/icon";
import { services, process } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI development, software engineering, SaaS, mobile, cloud & DevOps, and IT consulting — delivered by NEXURA's global team.",
};

const detailPages = new Set(["ai-development", "software-development"]);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to design, build, and scale"
        description="Six service lines, one accountable partner. Engage us for a single project or as your long-term product engineering team."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      </PageHero>

      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const hasPage = detailPages.has(s.slug);
            return (
              <Reveal key={s.slug} delay={i * 60}>
                <div className="card card-hover flex h-full flex-col">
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
                  {hasPage && (
                    <Link
                      href={`/services/${s.slug}`}
                      className="link-underline mt-6 inline-flex items-center gap-1.5 text-sm"
                    >
                      Learn more <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      {/* Engagement models */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Engagement models"
            title="Work with us the way that fits"
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Fixed-scope project",
                desc: "A defined deliverable with a fixed quote and milestone plan. Ideal for MVPs and well-scoped builds.",
                best: "Best for launches",
              },
              {
                name: "Dedicated team",
                desc: "A cross-functional squad embedded with your team for ongoing product development.",
                best: "Best for scale-ups",
                featured: true,
              },
              {
                name: "Staff augmentation",
                desc: "Senior engineers who plug into your existing team and processes on flexible contracts.",
                best: "Best for gaps",
              },
            ].map((m, i) => (
              <Reveal key={m.name} delay={i * 70}>
                <div
                  className={`card h-full ${
                    m.featured ? "ring-2 ring-brand-500" : ""
                  }`}
                >
                  {m.featured && (
                    <span className="rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {m.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {m.desc}
                  </p>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-brand-600">
                    {m.best}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process recap */}
      <Section>
        <SectionHeading
          eyebrow="Our process"
          title="Predictable delivery in five steps"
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

      <CTA />
    </>
  );
}

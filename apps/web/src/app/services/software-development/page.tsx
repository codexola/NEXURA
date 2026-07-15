import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";
import { techStack } from "@/lib/content";

export const metadata: Metadata = {
  title: "Software Development",
  description:
    "Web platforms, APIs, SaaS, and mobile apps engineered for scale and reliability by NEXURA's senior team.",
};

const capabilities = [
  {
    title: "Web platforms",
    body: "Fast, accessible front-ends in Next.js and React, backed by well-structured APIs and design systems.",
  },
  {
    title: "APIs & back-end",
    body: "REST and GraphQL services in NestJS and Node, with clean domain models and robust testing.",
  },
  {
    title: "Multi-tenant SaaS",
    body: "Tenant isolation, RBAC, billing, and analytics — the foundations that let a product scale to many customers.",
  },
  {
    title: "Mobile apps",
    body: "Cross-platform iOS and Android with React Native, sharing logic with your web stack where it helps.",
  },
  {
    title: "Data & integrations",
    body: "PostgreSQL data modeling, event pipelines, and integrations with the tools your business already uses.",
  },
  {
    title: "Modernization",
    body: "Incremental refactoring and re-platforming of legacy systems without risky big-bang rewrites.",
  },
];

const pillars = [
  {
    title: "Engineered for reliability",
    body: "Typed end to end, tested, and observable. We treat operability as a first-class feature, not an afterthought.",
  },
  {
    title: "Built to scale",
    body: "Architecture that grows with your users — from first launch to millions of events per day.",
  },
  {
    title: "Owned by you",
    body: "Clean, documented code and full IP transfer. No lock-in, no black boxes.",
  },
];

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Software Development"
        title="Robust software, engineered to last"
        description="From greenfield products to modernizing critical systems, we build web, API, SaaS, and mobile software that teams can rely on and scale."
      >
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Software Development" },
          ]}
        />
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-glow">
              <Image
                src="/images/code-blue.jpg"
                alt="Source code on screen"
                width={640}
                height={520}
                className="h-[440px] w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80} className="order-1 lg:order-2">
            <span className="eyebrow">Why teams choose us</span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Senior engineering, without the overhead
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              You work directly with experienced engineers who care about the
              craft. We keep teams small, communication tight, and code quality
              high — so you get more product per sprint.
            </p>
            <div className="mt-8 space-y-6">
              {pillars.map((p) => (
                <div key={p.title}>
                  <h3 className="text-base font-bold text-slate-900">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="What we build"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <div className="card card-hover h-full">
                  <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <SectionHeading
          eyebrow="Our stack"
          title="Modern, proven technologies"
          description="We favor a focused, battle-tested toolchain so your product is easy to maintain and hire for."
        />
        <div className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
          {techStack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-soft"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services/ai-development" className="btn-outline">
            Explore AI development <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTA
        title="Ready to build?"
        description="Share your requirements and we'll come back with a proposal, quotation, and milestone plan."
      />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";

export const metadata: Metadata = {
  title: "AI Development",
  description:
    "LLM applications, RAG pipelines, computer vision, and MLOps — NEXURA builds production AI systems from prototype to scale.",
};

const capabilities = [
  {
    title: "LLM & generative AI",
    body: "Chatbots, copilots, and content systems built on OpenAI, Anthropic, and open models — with guardrails and evaluation baked in.",
  },
  {
    title: "Retrieval-augmented generation",
    body: "Grounded AI over your own data using vector search, hybrid retrieval, and citation-backed responses.",
  },
  {
    title: "Computer vision",
    body: "Detection, classification, and OCR pipelines deployed to cloud or edge for real-time inference.",
  },
  {
    title: "Predictive ML",
    body: "Forecasting, recommendation, and scoring models with reproducible training and monitoring.",
  },
  {
    title: "Model fine-tuning",
    body: "Domain adaptation, instruction tuning, and evaluation harnesses to maximize accuracy and safety.",
  },
  {
    title: "MLOps & inference",
    body: "Scalable serving, cost-optimized GPUs, versioning, and observability for models in production.",
  },
];

const workflow = [
  "Use-case discovery & feasibility",
  "Data assessment & pipeline design",
  "Prototype & evaluation harness",
  "Production hardening & guardrails",
  "Deployment, monitoring & iteration",
];

export default function AIDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="AI Development"
        title="Ship AI that works in production — not just in demos"
        description="We take AI initiatives from idea to reliable, measurable systems: LLM apps, RAG, computer vision, and predictive models, with evaluation and monitoring throughout."
      >
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "AI Development" },
          ]}
        />
      </PageHero>

      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Our approach</span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Rigorous, evaluation-first AI engineering
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Great AI products are more than a model call. We design evaluation
              from day one, ground models in your data, and engineer the
              surrounding system so results are accurate, safe, and cost-effective
              at scale.
            </p>
            <ul className="mt-6 space-y-3">
              {workflow.map((w, i) => (
                <li key={w} className="flex items-start gap-3 text-slate-700">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="lg:justify-self-end">
            <div className="overflow-hidden rounded-3xl shadow-glow">
              <Image
                src="/images/ai-matrix.jpg"
                alt="Abstract AI data visualization"
                width={640}
                height={520}
                className="h-[440px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="Capabilities"
            title="Full-spectrum AI engineering"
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
        <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-soft sm:grid-cols-3 sm:p-12">
          {[
            { k: "Weeks", v: "4–8", d: "Typical time to a working prototype" },
            { k: "Eval", v: "100%", d: "Systems ship with an evaluation suite" },
            { k: "Deploy", v: "Any", d: "Cloud, on-prem, or edge inference" },
          ].map((s) => (
            <Reveal key={s.k}>
              <div className="text-center">
                <div className="text-4xl font-extrabold text-brand-600">
                  {s.v}
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {s.k}
                </div>
                <div className="mt-1 text-sm text-slate-500">{s.d}</div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services/software-development" className="btn-outline">
            Explore software development <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Section>

      <CTA
        title="Have an AI use case?"
        description="Send us the problem you're trying to solve. We'll assess feasibility and propose a path to production."
      />
    </>
  );
}

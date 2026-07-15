import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section, SectionHeading } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";
import { Icon } from "@/components/icon";
import { company, values, stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NEXURA is a Tokyo-based AI and software development company operating a distributed global team on milestone-based contracts.",
};

const timeline = [
  {
    phase: "Foundation",
    title: "A Japanese corporation, built for global work",
    body: "Established in Tokyo as a K.K. with broad business purposes spanning AI, SaaS, cloud, and international software outsourcing — governed by transparent Japanese corporate and tax practices.",
  },
  {
    phase: "Infrastructure",
    title: "Operations that clients can trust",
    body: "Corporate banking, accounting, invoicing, and cloud document management so every payment and record flows cleanly from client to company to contractor.",
  },
  {
    phase: "Network",
    title: "A vetted, worldwide talent pool",
    body: "Engineers are screened through interviews, skill assessments, portfolio review, and identity verification, then added to our internal talent database.",
  },
  {
    phase: "Delivery",
    title: "Milestone-based projects at scale",
    body: "Standardized contracts, NDAs, and IP assignment let us onboard clients and contractors fast and deliver predictable, high-quality outcomes.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Building an international AI company from Tokyo"
        description="We started NEXURA to prove that world-class software can be delivered by a distributed team — with the discipline, transparency, and reliability of a Japanese corporation."
      >
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
      </PageHero>

      {/* Mission */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow">Our mission</span>
            <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              High-quality software, delivered by the best people — wherever they
              are
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              {company.name} develops AI and software solutions for clients who
              pay in Japanese Yen, while compensating a global team of independent
              engineers based on completed milestones. This model lets us access
              exceptional talent, keep delivery predictable, and align everyone
              around finished, reviewed work.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Clients contract with a stable Japanese company",
                "Engineers work as long-term independent contractors",
                "Every project is milestone-based and fully documented",
              ].map((p) => (
                <li key={p} className="flex items-start gap-3 text-slate-700">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-500" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="lg:justify-self-end">
            <div className="overflow-hidden rounded-3xl shadow-glow">
              <Image
                src="/images/tokyo-buildings.jpg"
                alt="Tokyo business district"
                width={640}
                height={640}
                className="h-[440px] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Stats band */}
      <section className="bg-ink-900 py-16">
        <div className="container grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 60}>
              <div className="text-center">
                <div className="text-4xl font-extrabold text-white">
                  {s.value}
                </div>
                <div className="mt-2 text-sm text-slate-400">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow="What we value"
          title="Principles that guide every engagement"
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 60}>
              <div className="card card-hover h-full">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={v.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-base font-bold text-slate-900">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Timeline */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="container">
          <SectionHeading
            eyebrow="How we're built"
            title="From incorporation to global delivery"
            description="The foundations that let us operate reliably across borders."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {timeline.map((t, i) => (
              <Reveal key={t.phase} delay={i * 70}>
                <div className="card h-full">
                  <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                    {t.phase}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">
                    {t.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Let's build something together"
        description="Whether you're a client with a project or an engineer who wants to join the network, we'd love to hear from you."
        primary={{ label: "Start a project", href: "/contact" }}
        secondary={{ label: "Join as a developer", href: "/careers" }}
      />
    </>
  );
}

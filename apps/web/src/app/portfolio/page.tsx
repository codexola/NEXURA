import type { Metadata } from "next";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Section } from "@/components/site/section";
import { Reveal } from "@/components/site/reveal";
import { CTA } from "@/components/site/cta";
import { PortfolioGrid } from "@/components/site/portfolio-grid";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected AI, SaaS, mobile, cloud, and web projects delivered by NEXURA's global engineering team.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Work that ships and scales"
        description="A selection of products we've designed, built, and delivered for founders and enterprises. Every engagement is milestone-based and outcome-driven."
      >
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
        />
      </PageHero>

      <Section>
        <PortfolioGrid />
      </Section>

      <section className="bg-slate-50 py-16">
        <div className="container">
          <Reveal>
            <figure className="mx-auto max-w-3xl text-center">
              <blockquote className="text-xl font-medium leading-relaxed text-slate-800 sm:text-2xl">
                &ldquo;NEXURA felt like an in-house team from day one. The
                milestone model kept everyone honest, and the quality was
                exceptional. We shipped our MVP weeks ahead of plan.&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-sm text-slate-500">
                <span className="font-semibold text-slate-900">
                  Product Lead
                </span>{" "}
                · Fintech client, Singapore
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CTA
        title="Want results like these?"
        description="Tell us about your project and we'll show you how we'd approach it."
      />
    </>
  );
}

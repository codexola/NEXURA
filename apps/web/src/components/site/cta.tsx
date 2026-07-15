import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";

export function CTA({
  title = "Have a project in mind?",
  description = "Tell us what you're building. We'll reply within one business day with next steps.",
  primary = { label: "Start a project", href: "/contact" },
  secondary = { label: "View our work", href: "/portfolio" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="py-20">
      <div className="container">
        <Reveal>
          <div className="mesh-hero relative overflow-hidden rounded-3xl px-8 py-14 text-center sm:px-16">
            <div className="absolute inset-0 bg-grid-slate [background-size:40px_40px] opacity-30" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 text-lg text-slate-300">{description}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href={primary.href} className="btn-primary">
                  {primary.label} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href={secondary.href} className="btn-ghost">
                  {secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

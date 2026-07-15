import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { company, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with NEXURA to start a project or ask a question. We reply within one business day.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk about your project"
        description="Tell us what you're building. We'll get back to you within one business day with clear next steps."
      >
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        />
      </PageHero>

      <section className="py-20">
        <div className="container grid gap-12 lg:grid-cols-5">
          {/* Info */}
          <Reveal className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900">
              Contact details
            </h2>
            <p className="mt-3 text-slate-600">
              Prefer email? Reach us directly and we&apos;ll route your message
              to the right team.
            </p>
            <ul className="mt-8 space-y-6">
              <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                <a
                  href={`mailto:${company.email}`}
                  className="link-underline"
                >
                  {company.email}
                </a>
              </InfoRow>
              <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone">
                {company.phone}
              </InfoRow>
              <InfoRow icon={<MapPin className="h-5 w-5" />} label="Office">
                {company.address.line1}
                <br />
                {company.address.line2}
              </InfoRow>
              <InfoRow icon={<Clock className="h-5 w-5" />} label="Hours">
                Mon–Fri, 9:00–18:00 JST
                <br />
                <span className="text-sm text-slate-500">
                  Global coverage via distributed team
                </span>
              </InfoRow>
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={80} className="lg:col-span-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20">
        <div className="container max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-4">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 50}>
                <details className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-soft [&_summary]:cursor-pointer">
                  <summary className="flex list-none items-center justify-between text-base font-semibold text-slate-900">
                    {f.q}
                    <span className="ml-4 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-slate-300 text-slate-500 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
        {icon}
      </span>
      <div>
        <div className="text-sm font-semibold text-slate-900">{label}</div>
        <div className="mt-0.5 text-slate-600">{children}</div>
      </div>
    </li>
  );
}

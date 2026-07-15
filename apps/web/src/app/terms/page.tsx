import type { Metadata } from "next";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `The terms that govern use of the ${company.name} website and services.`,
};

const updated = "July 15, 2026";

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
        />
      </PageHero>

      <section className="py-16">
        <div className="container max-w-3xl prose-legal">
          <p className="text-sm text-slate-500">Last updated: {updated}</p>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to
            and use of the {company.name} website and services provided by{" "}
            {company.legalName}. By using our website, you agree to these Terms.
          </p>

          <h2>1. Services</h2>
          <p>
            {company.name} provides AI and software development services,
            including consulting, engineering, and related deliverables. The
            specific scope, fees, and timeline of any engagement are defined in a
            separate written agreement (such as a Master Service Agreement or
            Software Development Agreement).
          </p>

          <h2>2. Proposals and quotations</h2>
          <p>
            Proposals and quotations are valid for the period stated within them.
            Work begins after a signed agreement and any required initial payment
            are received.
          </p>

          <h2>3. Payments</h2>
          <ul>
            <li>Client fees are invoiced in Japanese Yen unless otherwise agreed.</li>
            <li>
              Engagements are typically milestone-based; payment is due according
              to the schedule set out in the applicable agreement.
            </li>
            <li>Late payments may incur interest as permitted by law.</li>
          </ul>

          <h2>4. Intellectual property</h2>
          <p>
            Unless otherwise agreed in writing, upon full payment for a
            deliverable, ownership of the associated work product transfers to
            the client, subject to any third-party or open-source components,
            which remain governed by their respective licenses.
          </p>

          <h2>5. Confidentiality</h2>
          <p>
            Each party agrees to protect the other&apos;s confidential
            information and to use it solely for the purpose of the engagement,
            as further described in any signed non-disclosure agreement.
          </p>

          <h2>6. Contractor relationships</h2>
          <p>
            Engineers in our network act as independent contractors. Nothing in
            these Terms creates an employment, partnership, or agency
            relationship between a client and any individual contractor.
          </p>

          <h2>7. Warranties and disclaimers</h2>
          <p>
            We perform services with reasonable skill and care. Except as
            expressly stated in a signed agreement, the website and any content
            are provided &ldquo;as is&rdquo; without warranties of any kind, to
            the maximum extent permitted by law.
          </p>

          <h2>8. Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, {company.name} shall not be
            liable for any indirect, incidental, or consequential damages. Our
            total liability for any claim is limited to the amounts paid for the
            services giving rise to the claim.
          </p>

          <h2>9. Termination</h2>
          <p>
            Either party may terminate an engagement as set out in the applicable
            agreement. Fees for work performed up to the date of termination
            remain payable.
          </p>

          <h2>10. Governing law</h2>
          <p>
            These Terms are governed by the laws of Japan. Any disputes shall be
            subject to the exclusive jurisdiction of the courts located in Tokyo,
            Japan.
          </p>

          <h2>11. Changes to these Terms</h2>
          <p>
            We may update these Terms from time to time. Continued use of the
            website after changes take effect constitutes acceptance of the
            revised Terms.
          </p>

          <h2>12. Contact</h2>
          <p>
            Questions about these Terms? Email{" "}
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

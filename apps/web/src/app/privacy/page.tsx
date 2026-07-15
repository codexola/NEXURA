import type { Metadata } from "next";
import { PageHero, Breadcrumbs } from "@/components/site/page-hero";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${company.name} collects, uses, and protects personal information.`,
};

const updated = "July 15, 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy">
        <Breadcrumbs
          items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        />
      </PageHero>

      <section className="py-16">
        <div className="container max-w-3xl prose-legal">
          <p className="text-sm text-slate-500">Last updated: {updated}</p>
          <p>
            {company.legalName} (&ldquo;{company.name},&rdquo; &ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy. This
            Privacy Policy explains what information we collect, how we use it,
            and the choices you have. It applies to our website and related
            services.
          </p>

          <h2>1. Information we collect</h2>
          <p>We collect the following categories of information:</p>
          <ul>
            <li>
              <strong>Information you provide:</strong> name, email, company,
              and message content when you contact us or apply to our network.
            </li>
            <li>
              <strong>Contractor onboarding data:</strong> for engineers who
              join our network, this may include resume, portfolio, skills,
              identity documents, tax information, and payment details (bank or
              wallet address).
            </li>
            <li>
              <strong>Usage data:</strong> log data, device and browser
              information, and analytics about how our website is used.
            </li>
          </ul>

          <h2>2. How we use information</h2>
          <ul>
            <li>To respond to inquiries and provide our services.</li>
            <li>To evaluate applications and manage contractor relationships.</li>
            <li>To process payments and maintain accurate financial records.</li>
            <li>To operate, secure, and improve our website and services.</li>
            <li>To comply with legal, tax, and regulatory obligations in Japan.</li>
          </ul>

          <h2>3. Legal bases</h2>
          <p>
            Where applicable, we process personal data on the basis of your
            consent, the performance of a contract, our legitimate business
            interests, and compliance with legal obligations.
          </p>

          <h2>4. Sharing of information</h2>
          <p>
            We do not sell your personal information. We may share it with
            trusted service providers (such as cloud hosting, payment, and
            accounting providers) who process it on our behalf, and with
            authorities where required by law. Clients and contractors only
            access the information necessary for their engagement.
          </p>

          <h2>5. Data retention</h2>
          <p>
            We retain personal information for as long as necessary to fulfill
            the purposes described here and to meet legal and accounting
            requirements, after which it is securely deleted or anonymized.
          </p>

          <h2>6. Security</h2>
          <p>
            We apply technical and organizational measures — including access
            controls, encryption in transit, and audit logging — to protect
            personal information. No system is perfectly secure, but we work
            continuously to safeguard your data.
          </p>

          <h2>7. International transfers</h2>
          <p>
            As a company operating a global team, information may be processed in
            countries other than your own. Where we transfer data
            internationally, we take steps to ensure it remains protected.
          </p>

          <h2>8. Your rights</h2>
          <p>
            Depending on your jurisdiction, you may have the right to access,
            correct, delete, or restrict the processing of your personal data,
            and to object to certain uses. To exercise these rights, contact us
            using the details below.
          </p>

          <h2>9. Cookies</h2>
          <p>
            Our website may use essential and analytics cookies to function and
            to understand usage. You can control cookies through your browser
            settings.
          </p>

          <h2>10. Changes to this policy</h2>
          <p>
            We may update this Privacy Policy from time to time. Material changes
            will be reflected by updating the &ldquo;Last updated&rdquo; date
            above.
          </p>

          <h2>11. Contact</h2>
          <p>
            For privacy questions or requests, email{" "}
            <a href={`mailto:${company.email}`} className="link-underline">
              {company.email}
            </a>{" "}
            or write to us at {company.address.line1}, {company.address.line2}.
          </p>
        </div>
      </section>
    </>
  );
}

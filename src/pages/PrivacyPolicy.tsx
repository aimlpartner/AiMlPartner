import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { BUSINESS_EMAIL } from '../data/blueprintData';

export function PrivacyPolicy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const sections = [
    {
      title: '1. Information Collected Through Forms',
      body: 'When you submit a project inquiry or book a call on our website, we collect the details you provide—such as your full name, business email address, company name, website URL, role, selected service interest, approximate budget, preferred timeline, and project notes.',
    },
    {
      title: '2. Business Contact Information',
      body: 'We collect and use business contact details solely to respond to your inquiries, prepare project scopes or proposals, schedule consultations, and deliver agreed services.',
    },
    {
      title: '3. Website Analytics and Cookies',
      body: 'We may use basic website telemetry and essential session technologies to monitor site reliability and understand general visitor engagement. You may manage or disable cookies through your browser settings.',
    },
    {
      title: '4. How Submitted Information Is Used',
      body: 'Submitted information is used to evaluate your request, send calendar invitations or confirmation emails, communicate regarding proposed work, and maintain internal records of client inquiries. We do not sell your personal or business contact information.',
    },
    {
      title: '5. Third-Party Service Providers',
      body: 'We rely on trusted infrastructure providers for hosting, email delivery, database storage, and scheduling notifications. Those providers process information only as needed to operate our website and communications.',
    },
    {
      title: '6. Data Retention',
      body: 'We retain inquiry and client communication records only as long as reasonably necessary to respond to requests, perform active agreements, or comply with legal and accounting obligations.',
    },
    {
      title: '7. Security Practices',
      body: 'We apply reasonable administrative and technical safeguards to protect submitted information against unauthorized access, loss, or misuse. No method of internet transmission is completely immune from risk.',
    },
    {
      title: '8. User Rights and State Privacy Requirements',
      body: 'Depending on your jurisdiction, you may request access to, correction of, or deletion of personal information we hold about you, subject to applicable legal exceptions.',
    },
    {
      title: '9. Contact Details for Privacy Requests',
      body: `To ask questions about this Privacy Policy or request updates or deletion of your information, email us at ${BUSINESS_EMAIL}. Final third-party vendor disclosures should be confirmed prior to production legal sign-off.`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Privacy Policy | AIML Partner"
        description="How AIML Partner collects, uses and protects business contact and project inquiry information."
        url="https://aimlpartner.com/privacy-policy"
      />

      <article className="max-w-[780px] mx-auto px-6 sm:px-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-4">
          Legal
        </p>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F2F4F3] mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#6C7572] mb-12">
          Last updated: 2026 · AIML Partner
        </p>

        <div className="space-y-9 border-t border-white/[0.08] pt-10">
          {sections.map((section) => (
            <section key={section.title} className="space-y-2.5">
              <h2 className="text-xl font-medium text-[#F2F4F3]">
                {section.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9BA3A0] leading-[1.75]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

export default PrivacyPolicy;

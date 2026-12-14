import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { BUSINESS_EMAIL } from '../data/blueprintData';

export function Terms() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const provisions = [
    {
      title: '1. Service Descriptions and Proposals',
      body: 'Website descriptions and starting prices summarize common engagement packages. Binding scope, pricing, and deliverables for any project are governed by the written proposal or statement of work accepted by both parties.',
    },
    {
      title: '2. Project Scope and Deliverables',
      body: 'Each fixed-scope engagement includes only the deliverables expressly stated in the accepted proposal. Features, systems, or integrations outside that scope require written approval.',
    },
    {
      title: '3. Deposits and Payment Milestones',
      body: 'Project work commences upon written approval, payment of the agreed deposit, and receipt of required client materials. Remaining fees are due according to the milestones set out in the proposal. All prices are in USD and applicable taxes are additional.',
    },
    {
      title: '4. Client Responsibilities',
      body: 'Clients are responsible for providing timely feedback, accurate business information, account access, brand assets, and approvals needed to keep the project on schedule.',
    },
    {
      title: '5. Revision Limits',
      body: 'Where revision rounds are specified (such as two revision rounds on video packages or agreed review cycles on web and automation builds), revisions apply within the existing scope. Additional rounds are billed separately.',
    },
    {
      title: '6. Project Timelines and Dependencies',
      body: 'Estimated timelines begin after proposal approval, deposit receipt, and delivery of all required client assets, credentials, and third-party approvals. Delays in client feedback or external APIs extend delivery timelines accordingly.',
    },
    {
      title: '7. Change Requests',
      body: 'Requests for major new features, additional integrations, or changes to approved direction are scoped and quoted separately before implementation.',
    },
    {
      title: '8. Intellectual Property and Ownership Transfer',
      body: 'Upon full payment, custom deliverables created specifically for the client transfer to the client as specified in the project agreement, excluding pre-existing frameworks, licensed third-party tools, or open-source components.',
    },
    {
      title: '9. Third-Party Licenses and API Expenses',
      body: 'Hosting, cloud infrastructure, paid plugins, AI model usage, API subscriptions, stock licensing, and third-party software fees are billed separately unless expressly included in a written agreement.',
    },
    {
      title: '10. AI Limitations and Human Review',
      body: 'AI systems assist workflows and information processing but can produce imperfect outputs. Solutions involving regulated, financial, legal, medical, or high-impact business decisions require appropriate human oversight and review.',
    },
    {
      title: '11. Confidentiality and Data Handling',
      body: 'Both parties agree to keep non-public business, technical, and customer information confidential and use it solely for evaluating or delivering the engagement.',
    },
    {
      title: '12. Maintenance and Support',
      body: 'Ongoing support plans (Essential Care, Business Care, and Growth Care) operate month-to-month. Monthly support hours do not roll over and unused hours have no cash value.',
    },
    {
      title: '13. Cancellation and Termination',
      body: 'Either party may terminate an engagement in accordance with the written agreement. Work completed and non-cancelable third-party expenses incurred prior to termination remain payable.',
    },
    {
      title: '14. Warranties and Liability Limitations',
      body: 'Services are provided professionally in accordance with agreed specifications. We do not guarantee specific search rankings, AI search citations, or revenue outcomes, and total liability is limited to fees paid for the applicable engagement to the fullest extent permitted by law.',
    },
    {
      title: '15. Dispute Resolution and Governing Law',
      body: `These Terms are governed by the laws of the State of New Jersey, United States, without regard to conflict-of-law principles. For contract or legal inquiries, contact ${BUSINESS_EMAIL}. Final terms should be reviewed by a US attorney alongside customer contracts.`,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Terms & Conditions | AIML Partner"
        description="Terms and conditions governing AIML Partner services, fixed-scope projects, deliverables and maintenance plans."
        url="https://aimlpartner.com/terms"
      />

      <article className="max-w-[780px] mx-auto px-6 sm:px-10 pt-36 pb-24 lg:pt-44 lg:pb-32">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-4">
          Legal
        </p>
        <h1 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] text-[#F2F4F3] mb-4">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-[#6C7572] mb-12">
          Last updated: 2026 · AIML Partner
        </p>

        <div className="space-y-9 border-t border-white/[0.08] pt-10">
          {provisions.map((item) => (
            <section key={item.title} className="space-y-2.5">
              <h2 className="text-xl font-medium text-[#F2F4F3]">
                {item.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9BA3A0] leading-[1.75]">
                {item.body}
              </p>
            </section>
          ))}
        </div>
      </article>
    </div>
  );
}

export default Terms;

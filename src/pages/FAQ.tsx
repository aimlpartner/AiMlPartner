import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { ALL_FAQS } from '../data/blueprintData';

export function FAQ() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ALL_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Frequently Asked Questions About AI, Automation & Development | AIML Partner"
        description="Answers to common questions about AIML Partner's fixed-price AI implementations, automation timelines, MCP integrations, pricing and ongoing support."
        url="https://aimlpartner.com/faq"
        schema={faqSchema}
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[820px] mx-auto text-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            FAQ
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Frequently asked questions.
          </h1>
          <p className="text-base sm:text-lg text-[#9BA3A0] max-w-[600px] mx-auto leading-[1.6] text-balance">
            Clear answers about what we build, how pricing works, timelines and ongoing support.
          </p>
        </div>
      </section>

      {/* Scannable 2-Column Q&A Grid */}
      <section className="py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {ALL_FAQS.map((item, idx) => (
            <div
              key={item.question}
              className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-7 sm:p-8"
            >
              <span className="text-xs font-medium text-[#6EC1A5] block mb-2.5">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <h2 className="text-lg sm:text-xl font-medium text-[#F2F4F3] mb-3 leading-snug">
                {item.question}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.65]">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <USIntakeCTA source="FAQ Page" />
    </div>
  );
}

export default FAQ;

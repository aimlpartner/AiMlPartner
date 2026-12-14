import React, { useEffect } from 'react';
import { Check, Clock } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { AUDIT_OFFER } from '../data/blueprintData';

export function AIOpportunityAudit() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToIntake = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI Readiness & Business Automation Audit | $500 | AIML Partner"
        description="Discover where AI can save time and improve business operations. Get a practical AI opportunity assessment and implementation roadmap for $500."
        url="https://aimlpartner.com/ai-opportunity-audit"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            AI Opportunity Audit
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Find out where AI can actually help your business.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-7">
            You don’t need to automate everything. You need to identify the right opportunities, understand their value and know what to implement first. Our AI Opportunity Audit gives you a practical starting point.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
            <span className="px-4 py-2 rounded-full bg-[#1A2822] border border-[#6EC1A5]/30 text-sm text-[#6EC1A5] font-medium">
              Fixed price: {AUDIT_OFFER.fixedPrice}
            </span>
            <span className="px-4 py-2 rounded-full bg-[#13161B] border border-white/[0.08] text-sm text-[#D7DDD9] inline-flex items-center gap-2">
              <Clock size={14} className="text-[#6EC1A5]" />
              Delivery: {AUDIT_OFFER.timeline}
            </span>
          </div>

          <PillButton
            label="Book Your $500 AI Audit"
            size="lg"
            variant="primary"
            onClick={scrollToIntake}
          />
        </div>
      </section>

      {/* What We Review + What You Receive */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Scope
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3] mb-6">
              What we review
            </h2>
            <ul className="space-y-3.5">
              {AUDIT_OFFER.whatWeReview.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-[#D7DDD9]">
                  <Check size={15} className="text-[#6EC1A5] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-7 sm:p-9">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Deliverables
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3] mb-6">
              What you receive
            </h2>
            <ol className="space-y-3.5">
              {AUDIT_OFFER.whatYouReceive.map((item, idx) => (
                <li key={item} className="flex items-start gap-3.5 text-sm sm:text-base text-[#F2F4F3]">
                  <span className="w-6 h-6 rounded-md bg-[#6EC1A5]/15 text-[#6EC1A5] text-xs font-medium flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Who Should Purchase + How It Works */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto space-y-20">
          <div>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
                Best fit
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
                Who should purchase this?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {AUDIT_OFFER.whoShouldPurchase.map((who) => (
                <div
                  key={who}
                  className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-6 flex items-start gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-[#6EC1A5] shrink-0 mt-2" />
                  <p className="text-sm sm:text-base text-[#F2F4F3] leading-relaxed">{who}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="max-w-2xl mx-auto text-center mb-12">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
                5 simple steps
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
                How it works
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {AUDIT_OFFER.howItWorks.map((step, idx) => (
                <div
                  key={step}
                  className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-6"
                >
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-3">
                    Step 0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base font-medium text-[#F2F4F3] leading-snug">
                    {step}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-[#13161B] border border-[#6EC1A5]/25 p-6 text-center">
              <p className="text-sm sm:text-base font-medium text-[#6EC1A5]">
                {AUDIT_OFFER.creditNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      <USIntakeCTA
        source="AI Opportunity Audit Page"
        defaultScope="AI Opportunity Audit ($500)"
        eyebrow="Fixed price · $500"
        heading="Book your $500 AI Opportunity Audit."
        subheading="Delivered in 3–5 business days. The $500 audit fee is credited toward an eligible implementation purchased within 30 days."
      />
    </div>
  );
}

export default AIOpportunityAudit;

import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { FOUNDER_TO_CONTENT_OFFER } from '../data/blueprintData';

export function FounderToContent() {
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
        title="Founder Personal Branding & LinkedIn Content Service | AIML Partner"
        description="Turn founder interviews into LinkedIn posts, blogs, newsletters and short-form content. Founder-to-Content by AIML Partner."
        url="https://aimlpartner.com/founder-to-content"
      />

      {/* Hero */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Founder-to-Content
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            Your experience is your content advantage.
          </h1>
          <div className="space-y-3 text-base sm:text-lg text-[#9BA3A0] max-w-[640px] leading-[1.6] mb-7">
            <p>
              You have ideas worth sharing. Lessons worth teaching. Industry opinions worth discussing. But running a business leaves little time to consistently turn those ideas into content.
            </p>
            <p className="text-[#F2F4F3]">
              Founder-to-Content changes that. You spend 60 minutes per month sharing your experience in a recorded interview. We turn your thinking into a consistent content engine that sounds like you.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-9">
            <span className="px-4 py-2 rounded-full bg-[#13161B] border border-white/[0.08] text-sm text-[#D7DDD9]">
              Initial setup: <strong className="text-[#6EC1A5] font-medium">{FOUNDER_TO_CONTENT_OFFER.setupPrice} one-time</strong>
            </span>
            <span className="px-4 py-2 rounded-full bg-[#1A2822] border border-[#6EC1A5]/30 text-sm text-[#6EC1A5] font-medium">
              Monthly partnership: {FOUNDER_TO_CONTENT_OFFER.monthlyPrice}/month
            </span>
          </div>

          <PillButton
            label="Build Your Content Engine"
            size="lg"
            variant="primary"
            onClick={scrollToIntake}
          />
        </div>
      </section>

      {/* Monthly Content System + Setup + Monthly Partnership */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-2">
                Your monthly content system
              </span>
              <h2 className="text-2xl font-medium text-[#F2F4F3] mb-5">
                One founder interview becomes:
              </h2>
              <ul className="space-y-3">
                {FOUNDER_TO_CONTENT_OFFER.monthlySystemSummary.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm sm:text-base text-[#F2F4F3]">
                    <Check size={15} className="text-[#6EC1A5] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-8">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] block mb-2">
              Initial setup
            </span>
            <div className="text-2xl font-medium text-[#6EC1A5] mb-2">
              {FOUNDER_TO_CONTENT_OFFER.setupPrice} one-time
            </div>
            <p className="text-sm text-[#9BA3A0] mb-5">Includes:</p>
            <ul className="space-y-2.5">
              {FOUNDER_TO_CONTENT_OFFER.setupPageList.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                  <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] block mb-2">
                Monthly partnership
              </span>
              <div className="text-2xl font-medium text-[#6EC1A5] mb-3">
                {FOUNDER_TO_CONTENT_OFFER.monthlyPrice}/month
              </div>
              <p className="text-sm sm:text-base text-[#9BA3A0] leading-relaxed mb-6">
                Includes monthly content production and preparation from your 60-minute recorded interview.
              </p>

              <div className="pt-5 border-t border-white/[0.06]">
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-3">
                  Formats produced
                </div>
                <ul className="space-y-2 text-sm text-[#D7DDD9]">
                  {FOUNDER_TO_CONTENT_OFFER.conversationOutputs.slice(0, 6).map((out) => (
                    <li key={out}>· {out}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works (6 Stages) */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3] mb-3">
              This is not a generic AI content factory.
            </h2>
            <p className="text-base text-[#9BA3A0]">
              Your voice, experience and perspective remain at the center.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOUNDER_TO_CONTENT_OFFER.howItWorks.map((item, idx) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7"
              >
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-3">
                  0{idx + 1}
                </span>
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-2">
                  {item.step}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA
        source="Founder-to-Content Page"
        defaultScope="Founder-to-Content System"
        eyebrow="Setup $2,500 · $1,800/month"
        heading="Build your Founder-to-Content System."
        subheading="Spend 60 minutes a month sharing your perspective—we turn it into consistent LinkedIn posts, articles, and short-form scripts in your voice."
      />
    </div>
  );
}

export default FounderToContent;

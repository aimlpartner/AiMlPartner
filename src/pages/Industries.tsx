import React, { useEffect } from 'react';
import { Check, Shield } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { INDUSTRY_TRACKS } from '../data/blueprintData';

export function Industries() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI Solutions for Small Businesses, Startups & Professional Firms | AIML Partner"
        description="Practical AI, automation, application development and brand solutions for professional services, SMBs, SaaS startups and technology businesses."
        url="https://aimlpartner.com/industries"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Industries
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Different businesses. Different challenges. Practical solutions.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-9">
            We work with businesses that want to improve their operations, modernize their technology and communicate their value more effectively.
          </p>
          <PillButton
            label="Discuss Your Industry Needs"
            size="lg"
            variant="primary"
            to="/contact"
          />
        </div>
      </section>

      {/* 5 Industry Groups */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {INDUSTRY_TRACKS.map((cat, idx) => (
              <div
                key={cat.title}
                className={`${idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-3">
                    0{idx + 1}
                  </span>
                  <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3] mb-2.5">
                    {cat.title}
                  </h2>
                  <p className="text-sm text-[#9BA3A0] leading-relaxed mb-6">
                    {cat.audience}
                  </p>

                  <div className="pt-5 border-t border-white/[0.06]">
                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-3.5">
                      Potential solutions
                    </div>
                    <ul className="space-y-2.5">
                      {cat.solutions.map((sol) => (
                        <li key={sol} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                          <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance & Human Oversight Notice */}
          <div className="mt-12 rounded-2xl bg-[#181C22] border border-white/[0.08] p-6 sm:p-8 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center shrink-0">
              <Shield size={18} />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5]">
                Human review &amp; compliance
              </div>
              <p className="text-sm sm:text-base text-[#D7DDD9] leading-relaxed">
                Solutions involving regulated or sensitive decisions require additional compliance and human review. AI is not positioned as an autonomous substitute for professional judgment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <USIntakeCTA source="Industries Page" />
    </div>
  );
}

export default Industries;

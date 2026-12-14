import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { HOW_WE_WORK_STEPS, DELIVERY_PRINCIPLES } from '../data/blueprintData';

export function HowWeWork() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Our AI Implementation & Software Development Process | AIML Partner"
        description="Learn how AIML Partner takes projects from discovery and planning through development, testing, deployment and support."
        url="https://aimlpartner.com/how-we-work"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            How we work
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Clear scope. Clear milestones. No unnecessary complexity.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-9">
            Every engagement starts with understanding what you need to accomplish.
          </p>
          <PillButton
            label="Start Your Project"
            size="lg"
            variant="primary"
            to="/contact"
          />
        </div>
      </section>

      {/* 6 Steps */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HOW_WE_WORK_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-8 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-4">
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block">
                  {item.step}
                </span>
                <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.description}
                </p>
                {item.bullets && (
                  <ul className="space-y-2 pt-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                        <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery Principles */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Our delivery principles
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DELIVERY_PRINCIPLES.map((principle, idx) => (
              <div
                key={principle}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 flex items-start gap-4"
              >
                <span className="text-xs font-medium text-[#6EC1A5] mt-1 shrink-0">
                  0{idx + 1}
                </span>
                <p className="text-base sm:text-lg font-medium text-[#F2F4F3] leading-snug">
                  {principle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="How We Work Page" />
    </div>
  );
}

export default HowWeWork;

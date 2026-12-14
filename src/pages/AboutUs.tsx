import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { TEAM_MEMBERS } from '../data/siteData';
import { ABOUT_BELIEFS } from '../data/blueprintData';

export function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="About AIML Partner | Practical AI & Technology Implementation"
        description="Meet AIML Partner, a practical AI implementation and technology partner helping businesses build, automate and grow."
        url="https://aimlpartner.com/about"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[880px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            About AIML Partner
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            We believe technology should make business better.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-9">
            AI is creating enormous opportunities, but adopting technology without understanding the business problem often creates more complexity. We started AIML Partner around a simple belief: the value of technology is not in what it can do—it is in what it helps people and businesses accomplish.
          </p>
          <PillButton
            label="Work With AIML Partner"
            size="lg"
            variant="primary"
            to="/contact"
          />
        </div>
      </section>

      <LogoMarquee />

      {/* Core Belief & What We Do Differently */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-8 sm:p-10 space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              Our focus
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] leading-[1.2] text-[#F2F4F3]">
              “The value of technology is not in what it can do. It is in what it helps people and businesses accomplish.”
            </h2>
            <p className="text-sm sm:text-base text-[#D7DDD9] leading-[1.65]">
              Our focus is on practical implementation. We work across AI, software development, business automation, integrations, branding and content distribution to help businesses move from ideas to real outcomes.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-5 text-base sm:text-[17px] text-[#9BA3A0] leading-[1.7]">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              What we do differently
            </p>
            <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
              One partner across technology, automation and growth.
            </h3>
            <p>
              We bring business understanding, product thinking, technical implementation and market communication together.
            </p>
            <p>
              This means you can work with one partner across multiple stages of your business journey.
            </p>
            <p className="text-[#F2F4F3]">
              From modernizing your website to automating operations, developing a product and building market visibility, we help connect the pieces.
            </p>
          </div>
        </div>
      </section>

      {/* What We Believe (5 Cards) */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              What we believe
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Principles behind every implementation.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {ABOUT_BELIEFS.map((belief, idx) => (
              <div
                key={belief.title}
                className={`${idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} rounded-2xl bg-[#13161B] border border-white/[0.06] p-7`}
              >
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-2.5">
                  {belief.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {belief.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Team */}
      <section id="crew" className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              The team
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] text-[#F2F4F3] mb-3">
              Meet the builders.
            </h2>
            <p className="text-base text-[#9BA3A0]">
              Engineering, design, video and strategy working together on every engagement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 text-[#6EC1A5] font-medium text-sm flex items-center justify-center shrink-0">
                      {member.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-medium text-[#F2F4F3] truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6C7572] truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                    {member.bio}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/[0.06]">
                  {member.focus.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full bg-[#13161B] text-xs text-[#9BA3A0]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="About Page" />
    </div>
  );
}

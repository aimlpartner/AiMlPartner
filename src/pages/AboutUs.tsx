import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { TEAM_MEMBERS, WHY_AIML } from '../data/siteData';

export function AboutUs() {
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
        title="About Us | The People Behind AIML Partner"
        description="Meet the team at AIML Partner in Bedminster, New Jersey. We build AI automations, dental systems, websites, launch videos, and social content in plain English."
        url="https://aimlpartner.com/about"
      />

      {/* Hero */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            About AIML Partner · Bedminster, NJ
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            The people behind your work.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[630px] leading-[1.6] mb-9">
            We&apos;re a small, hands-on team of engineers, designers, and storytellers. When you hire us, you work directly with the people building your project—not account managers.
          </p>
          <PillButton
            label="Book a free call"
            size="lg"
            variant="primary"
            onClick={scrollToIntake}
          />
        </div>
      </section>

      <LogoMarquee />

      {/* Why We Keep Things Simple */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Our approach
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.1] text-[#F2F4F3]">
              Why we keep things simple.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base sm:text-[17px] text-[#9BA3A0] leading-[1.7]">
            <p>
              Most tech and agency websites hide behind complicated words. Visitors read five paragraphs and still cannot tell what the company actually sells or how it helps their day-to-day business.
            </p>
            <p>
              We learned the hard way that simple wins. Whether you run a dental practice, a growing B2B company, or a new brand launching a product, you just want to know what we do, see proof that we build real things, and talk to someone honest.
            </p>
            <p className="text-[#F2F4F3]">
              That is why we handle practical tech and practical creative under one roof: systems that save your team hours, websites anyone can understand, launch videos that explain your product fast, and weekly social posts that keep your brand visible.
            </p>
          </div>
        </div>
      </section>

      {/* Meet the Team (6 Typographic Cards with Sage Monogram Badges) */}
      <section id="crew" className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              The team
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] text-[#F2F4F3] mb-3">
              Meet the builders.
            </h2>
            <p className="text-base text-[#9BA3A0]">
              Engineering, design, video, and strategy working together on every project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 flex flex-col justify-between gap-6"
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
                      className="px-2.5 py-1 rounded-full bg-[#181C22] text-xs text-[#9BA3A0]"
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

      {/* How We Work */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              How we work
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Standards we stick to.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_AIML.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#181C22] p-7"
              >
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="About Page" />
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { BrandToPostPreview } from '../components/ui/BrandToPostPreview';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import {
  CORE_SERVICES,
  VENTURES,
  WHY_AIML,
  PROCESS_STEPS,
  COMMON_FAQS,
  ServiceIconKey,
} from '../data/siteData';

const SERVICE_ICONS: Record<ServiceIconKey, React.ComponentType<{ size?: number; className?: string }>> = {
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
};

export function HomeUS() {
  const scrollToIntake = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#0D0F12] text-[#F2F4F3] min-h-screen font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI Automations, Websites, Launch Videos & Social Media"
        description="AIML Partner helps dental clinics, founders, and growing businesses with AI automations, web design and development, product launch videos, and weekly social media."
        url="https://aimlpartner.com/"
      />

      {/* ===================================================================== */}
      {/* 1. HERO                                                               */}
      {/* ===================================================================== */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12] overflow-hidden">
        {/* Quiet top sage/forest ambient glow */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[160px] pointer-events-none"
          style={{ background: 'rgba(45, 95, 73, 0.16)' }}
        />

        <div className="max-w-[940px] mx-auto text-center relative z-10 flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-6">
            AIML Partner · Bedminster, NJ
          </p>

          <h1 className="text-[2.45rem] sm:text-[3.5rem] lg:text-[4.35rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            We build the systems, websites, and content that grow your business.
          </h1>

          <p className="text-base sm:text-lg lg:text-[1.2rem] text-[#9BA3A0] max-w-[630px] leading-[1.6] mb-10">
            Dental clinics, founders, and growing teams come to us for AI automations, clean websites, product launch videos, and weekly social media — all explained in plain English.
          </p>

          {/* Inline 4-Metric Strip (LeftClick style, no boxes) */}
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 mb-11">
            {[
              { value: '5', label: 'core services, one team' },
              { value: '3', label: 'in-house products live' },
              { value: '14 days', label: 'typical first launch' },
              { value: '100%', label: 'yours when we finish' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-[1.8rem] font-medium tracking-[-0.02em] text-[#F2F4F3]">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-[13px] text-[#6C7572] mt-0.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            <PillButton
              label="Book a free call"
              size="lg"
              variant="primary"
              onClick={scrollToIntake}
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors py-2"
            >
              <span>See all 5 services</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. VENTURES & CLIENTS MARQUEE                                         */}
      {/* ===================================================================== */}
      <LogoMarquee label="Our ventures & clients" />

      {/* ===================================================================== */}
      {/* 3. WHAT WE DO (5 CORE SERVICES)                                       */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              What we do
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] mb-4">
              Five things we do really well.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA3A0] leading-[1.6]">
              Everything you need to save time inside your business and show up clearly outside it.
            </p>
          </div>

          {/* Balanced 6-column layout: 3 cards on top row, 2 wider cards on bottom row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.icon];
              const colSpan = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className={`${colSpan} group rounded-2xl bg-[#181C22] hover:bg-[#1E232B] border border-white/[0.06] hover:border-[#6EC1A5]/30 p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center mb-6">
                      <Icon size={20} />
                    </div>

                    <h3 className="text-xl sm:text-[1.4rem] font-medium tracking-[-0.015em] text-[#F2F4F3] mb-2.5">
                      {service.title}
                    </h3>

                    <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6] mb-5">
                      {service.tagline}
                    </p>

                    <ul className="space-y-2 mb-7">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#9BA3A0]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] shrink-0 mt-1.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-sm font-medium text-[#F2F4F3] group-hover:text-[#6EC1A5] transition-colors">
                    <span>See how it works</span>
                    <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. PROJECTS UNDER AIML PARTNER                                        */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Projects under AIML Partner
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] mb-4">
              Projects we built ourselves.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA3A0] leading-[1.6] mb-5">
              We don&apos;t just build software for clients. We design, build, and run our own products and brands under AIML Partner.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F4F3] underline underline-offset-4 decoration-white/25 hover:decoration-[#6EC1A5] hover:text-[#6EC1A5] transition-colors"
            >
              <span>Explore all projects</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* 3-Column Bare-Card Showcase (LeftClick .case-studies-section pattern) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VENTURES.map((venture) => (
              <Link
                key={venture.id}
                to={`/work#${venture.id}`}
                className="group block"
              >
                {/* Clean 4:3 visual frame */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#181C22] mb-4">
                  {venture.id === 'brandtopost' ? (
                    <BrandToPostPreview className="h-full border-0 rounded-none transition-transform duration-300 group-hover:scale-[1.02]" />
                  ) : (
                    <>
                      <img
                        src={venture.image}
                        alt={venture.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F12]/80 via-[#0D0F12]/10 to-transparent" />
                    </>
                  )}

                  {/* Top-left real brand logo badge */}
                  {venture.id !== 'brandtopost' && (
                    <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-xl bg-[#0D0F12]/85 backdrop-blur-sm border border-white/[0.08] flex items-center">
                      <img
                        src={venture.logo}
                        alt={venture.logoAlt}
                        className={venture.id === 'knwn' ? 'h-4 w-auto object-contain' : 'h-7 w-auto object-contain'}
                      />
                    </div>
                  )}

                  {/* Bottom-left circular arrow badge (LeftClick signature) */}
                  <div className="absolute bottom-3.5 left-3.5 w-9 h-9 rounded-full bg-[#0D0F12]/90 border border-white/10 text-[#F2F4F3] group-hover:bg-[#6EC1A5] group-hover:text-[#0B0E0D] group-hover:border-[#6EC1A5] flex items-center justify-center transition-colors duration-200">
                    <ArrowUpRight size={15} />
                  </div>
                </div>

                {/* Bare title + 1-line plain outcome underneath */}
                <h3 className="text-lg sm:text-xl font-medium text-[#F2F4F3] group-hover:text-[#6EC1A5] transition-colors">
                  {venture.name}
                </h3>
                <p className="text-sm text-[#9BA3A0] mt-1 leading-relaxed">
                  {venture.oneLiner}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. WHY WORK WITH US (4-COLUMN EDITORIAL CARDS, ZERO ICONS)            */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Why AIML Partner
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
              No jargon. No fluff. Just real work.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_AIML.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#181C22] p-7 flex flex-col justify-between"
              >
                <h3 className="text-xl font-medium tracking-[-0.015em] text-[#F2F4F3] mb-3">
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

      {/* ===================================================================== */}
      {/* 6. HOW IT WORKS (4-STEP PROCESS)                                      */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
              From first call to launch.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 flex flex-col"
              >
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-4">
                  {step.step}
                </span>
                <h3 className="text-xl font-medium tracking-[-0.015em] text-[#F2F4F3] mb-3">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. COMMON QUESTIONS (SCANNABLE 3x2 GRID — ZERO ACCORDION FRICTION)    */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Questions
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
              Clear answers, no guesswork.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMON_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#181C22] p-7"
              >
                <h3 className="text-lg font-medium tracking-[-0.015em] text-[#F2F4F3] mb-3">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. DIRECT CALL BOOKING                                                */}
      {/* ===================================================================== */}
      <USIntakeCTA source="Homepage" />
    </div>
  );
}

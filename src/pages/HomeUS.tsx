import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  Workflow,
  Megaphone,
  Film,
  ArrowRight,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { BrandToPostPreview } from '../components/ui/BrandToPostPreview';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { VENTURES } from '../data/siteData';
import {
  PROBLEM_POINTS,
  SERVICE_PILLARS,
  WHO_WE_HELP,
  APPROACH_STEPS,
  WHY_AIML_PARTNER,
  AUDIT_OFFER,
} from '../data/blueprintData';

const PILLAR_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'build-modernize': Globe,
  'ai-automation': Workflow,
  'brand-distribution': Megaphone,
  'product-media': Film,
};

export function HomeUS() {
  return (
    <div className="bg-[#0D0F12] text-[#F2F4F3] min-h-screen font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI Implementation & Business Automation Agency | AIML Partner"
        description="AIML Partner helps US businesses implement AI, automate workflows, build websites and applications, and grow their brand. Fixed-price solutions."
        url="https://aimlpartner.com/"
      />

      {/* ===================================================================== */}
      {/* 1. HERO                                                               */}
      {/* ===================================================================== */}
      <section className="relative pt-28 pb-14 lg:pt-36 lg:pb-16 px-6 sm:px-10 lg:px-16 bg-[#0D0F12] overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full blur-[160px] pointer-events-none"
          style={{ background: 'rgba(45, 95, 73, 0.16)' }}
        />

        <div className="max-w-[960px] mx-auto text-center relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#13161B] border border-white/[0.08] text-xs font-medium tracking-[0.03em] text-[#D7DDD9] mb-7">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5]" />
            <span>Practical AI · Build. Automate. Grow.</span>
          </div>

          <h1 className="text-[2.5rem] sm:text-[3.75rem] lg:text-[4.75rem] font-medium tracking-[-0.035em] leading-[1.04] text-[#F2F4F3] text-balance mb-6">
            Make AI work for your business.
          </h1>

          <p className="text-base sm:text-lg lg:text-[1.1875rem] text-[#9BA3A0] max-w-[600px] leading-[1.6] text-balance mb-9">
            You don’t need another AI tool—you need solutions that actually work. We modernize websites, automate everyday workflows, and build practical AI for US businesses.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 mb-8">
            <PillButton
              label="Book an AI Opportunity Audit"
              size="lg"
              variant="primary"
              to="/ai-opportunity-audit"
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors py-2"
            >
              <span>Explore Our Services</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#8A9490]">
            {['Fixed-scope projects', 'Transparent pricing', 'Practical implementation'].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <Check size={13} className="text-[#6EC1A5]" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VENTURES & CLIENTS MARQUEE                                            */}
      {/* ===================================================================== */}
      <LogoMarquee label="Our ventures & clients" />

      {/* ===================================================================== */}
      {/* 2. THE PROBLEM                                                        */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              The problem
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
              Your business doesn’t need more technology. It needs technology that works together.
            </h2>
            <p className="text-base text-[#9BA3A0] leading-[1.6]">
              Running a business already requires enough time, people and resources.
            </p>
            <p className="text-base text-[#9BA3A0] leading-[1.6]">
              Your team is switching between applications, manually following up with customers, repeating administrative work, struggling to maintain consistent marketing, and trying to understand which AI tools are actually worth using.
            </p>
            <p className="text-base font-medium text-[#F2F4F3] pt-2">
              We help you solve the actual problem before recommending the technology.
            </p>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-[#181C22] border border-white/[0.06] p-7 sm:p-9">
            <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
              The result?
            </div>
            <ul className="divide-y divide-white/[0.06]">
              {PROBLEM_POINTS.map((problem) => (
                <li
                  key={problem}
                  className="py-4 first:pt-1 last:pb-1 flex items-start gap-3.5 text-sm sm:text-base text-[#D7DDD9] leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] shrink-0 mt-2.5" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. WHAT WE DO (4 PILLARS)                                             */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              What we do
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] text-balance">
              Four ways we help your business move forward.
            </h2>
            <p className="text-base text-[#9BA3A0] leading-[1.6] text-balance mt-4">
              From your first AI implementation to a connected, AI-powered business, we help you move from ideas to working solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.slug] || Globe;
              return (
                <div
                  key={pillar.slug}
                  className="rounded-2xl bg-[#13161B] border border-white/[0.07] hover:border-[#6EC1A5]/30 p-7 sm:p-9 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572]">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#6EC1A5] mb-3">
                      {pillar.headline}
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6] mb-6">
                      {pillar.description}
                    </p>

                    <div className="pt-5 border-t border-white/[0.06] mb-7">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-3">
                        What you get
                      </div>
                      <ul className="space-y-2">
                        {pillar.whatYouGet.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] shrink-0 mt-2" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm text-[#9BA3A0]">
                      {pillar.startingPrice}
                    </span>
                    <Link
                      to={pillar.url}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors shrink-0"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* PROJECTS BUILT UNDER AIML PARTNER                                     */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Projects under AIML Partner
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] mb-4">
              Products we built and run ourselves.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA3A0] leading-[1.6] mb-5">
              Alongside client implementations, we design, build, and operate our own ventures under AIML Partner.
            </p>
            <Link
              to="/work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F4F3] underline underline-offset-4 decoration-white/25 hover:decoration-[#6EC1A5] hover:text-[#6EC1A5] transition-colors"
            >
              <span>Explore all ventures</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VENTURES.map((venture) => (
              <Link key={venture.id} to={`/work#${venture.id}`} className="group block">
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

                  {venture.id !== 'brandtopost' && (
                    <div className="absolute top-3.5 left-3.5 px-3 py-1.5 rounded-xl bg-[#0D0F12]/85 backdrop-blur-sm border border-white/[0.08] flex items-center">
                      <img
                        src={venture.logo}
                        alt={venture.logoAlt}
                        className={venture.id === 'knwn' ? 'h-5 w-auto object-contain' : 'h-7 w-auto object-contain'}
                      />
                    </div>
                  )}

                  <div className="absolute bottom-3.5 left-3.5 w-9 h-9 rounded-full bg-[#0D0F12]/90 border border-white/10 text-[#F2F4F3] group-hover:bg-[#6EC1A5] group-hover:text-[#0B0E0D] group-hover:border-[#6EC1A5] flex items-center justify-center transition-colors duration-200">
                    <ArrowUpRight size={15} />
                  </div>
                </div>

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
      {/* 4. WHO WE HELP                                                        */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Who we help
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] mb-4">
              Built around the way modern businesses work.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {WHO_WE_HELP.map((item, idx) => (
              <div
                key={item.title}
                className={`${idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 sm:p-8`}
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

          <div className="text-center mt-10">
            <Link
              to="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors"
            >
              <span>Explore solutions by industry</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. OUR APPROACH                                                       */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Our approach
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3] mb-4">
              Start with the business problem. Build the right solution.
            </h2>
            <p className="text-base sm:text-lg text-[#9BA3A0] leading-[1.6]">
              We don’t start by selling you a tool, chatbot or AI agent. We start by understanding how your business works.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-7"
              >
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-3">
                  {item.step}
                </span>
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/how-we-work"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F4F3] hover:text-[#6EC1A5] transition-colors"
            >
              <span>See our detailed process</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. WHY AIML PARTNER?                                                  */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14 lg:mb-16">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Why AIML Partner?
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] font-medium tracking-[-0.025em] leading-[1.08] text-[#F2F4F3]">
              A practical partner, not another technology vendor.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_AIML_PARTNER.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#13161B] p-7"
              >
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-2.5">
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
      {/* 7. FEATURED OFFER — AI OPPORTUNITY AUDIT ($500)                       */}
      {/* ===================================================================== */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              Featured offer · Fixed price: {AUDIT_OFFER.fixedPrice}
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] leading-[1.1] text-[#F2F4F3]">
              Not sure where AI fits into your business? Start with an AI Opportunity Audit.
            </h2>
            <p className="text-base text-[#D7DDD9] leading-[1.6]">
              In {AUDIT_OFFER.timeline}, we review your business workflows, identify practical automation opportunities and give you a prioritized implementation roadmap.
            </p>
            <p className="text-sm text-[#6EC1A5] font-medium">
              {AUDIT_OFFER.creditNote}
            </p>
            <div className="pt-2">
              <PillButton
                label="Book Your AI Opportunity Audit"
                size="lg"
                variant="primary"
                to="/ai-opportunity-audit"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#0D0F12]/70 border border-white/[0.08] p-7">
            <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-4">
              You receive
            </div>
            <ul className="space-y-3">
              {AUDIT_OFFER.homeDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#F2F4F3]">
                  <span className="w-5 h-5 rounded-full bg-[#6EC1A5]/15 text-[#6EC1A5] flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. CLOSING CTA & CALL BOOKING                                         */}
      {/* ===================================================================== */}
      <USIntakeCTA source="Homepage" />
    </div>
  );
}

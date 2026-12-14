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

const HERO_PILLAR_SUMMARY: Record<string, { summary: string; price: string }> = {
  'build-modernize': {
    summary: 'Websites, MVPs, integrations & MCP',
    price: 'From $300',
  },
  'ai-automation': {
    summary: 'Workflows, lead routing & assistants',
    price: 'From $500',
  },
  'brand-distribution': {
    summary: 'Positioning, LinkedIn & content engines',
    price: 'From $1,800/mo',
  },
  'product-media': {
    summary: 'Product demos, explainers & launch kits',
    price: 'From $750',
  },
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
      {/* 1. HERO & VENTURES MARQUEE (Full-Viewport Editorial Split)            */}
      {/* ===================================================================== */}
      <section className="relative min-h-[100svh] pt-[76px] flex flex-col justify-between bg-[#0D0F12] overflow-hidden">
        {/* Subtle restrained ambient radial + hair-thin architectural grid */}
        <div
          className="absolute -top-24 right-[-10%] w-[680px] h-[520px] rounded-full blur-[160px] pointer-events-none"
          style={{ background: 'rgba(45, 95, 73, 0.14)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(242,244,243,0.7) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,244,243,0.7) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="flex-1 flex items-center w-full relative z-10">
          <div className="max-w-[1280px] mx-auto w-full px-6 sm:px-10 lg:px-16 py-8 lg:py-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Editorial Headline + CTAs */}
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3 mb-6">
                  <span className="w-7 h-[1px] bg-[#6EC1A5]" />
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#6EC1A5]">
                    Practical AI · Build. Automate. Grow.
                  </span>
                </div>

                <h1 className="text-[2.5rem] sm:text-[3.5rem] lg:text-[3.35rem] xl:text-[4.25rem] font-medium tracking-[-0.035em] leading-[1.03] text-[#F2F4F3] mb-6">
                  Make AI work
                  <br />
                  for your business<span className="text-[#6EC1A5]">.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#9BA3A0] max-w-[520px] leading-[1.6] mb-8">
                  You don’t need another AI tool. We modernize websites, automate everyday workflows, and build practical AI solutions with fixed scope and transparent pricing.
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <PillButton
                    label="Book an AI Opportunity Audit"
                    size="lg"
                    variant="primary"
                    to="/ai-opportunity-audit"
                  />
                  <Link
                    to="/services"
                    className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] hover:border-[#6EC1A5]/50 bg-white/[0.02] hover:bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#D7DDD9] hover:text-[#F2F4F3] transition-colors"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#7D8783]">
                  <span>Fixed-scope projects</span>
                  <span>Transparent USD pricing</span>
                  <span>Serving NYC, NJ &amp; US businesses</span>
                </div>
              </div>

              {/* Right Column: Interactive Capability & Pricing Directory */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#13161B] border border-white/[0.08] overflow-hidden shadow-2xl shadow-black/30">
                  <div className="px-5 sm:px-6 py-3.5 border-b border-white/[0.06] flex items-center justify-between gap-4">
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6C7572]">
                      What we deliver
                    </span>
                    <span className="text-[11px] font-medium text-[#6EC1A5]">
                      04 Core Pillars
                    </span>
                  </div>

                  <div className="divide-y divide-white/[0.06]">
                    {SERVICE_PILLARS.map((pillar) => {
                      const meta = HERO_PILLAR_SUMMARY[pillar.slug];
                      return (
                        <Link
                          key={pillar.slug}
                          to={pillar.url}
                          className="group flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 hover:bg-white/[0.025] transition-colors"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="text-xs font-medium text-[#6C7572] group-hover:text-[#6EC1A5] w-5 pt-0.5 shrink-0 transition-colors">
                              {pillar.num}
                            </span>
                            <div className="min-w-0">
                              <div className="text-sm sm:text-[15px] font-medium text-[#F2F4F3] group-hover:text-[#6EC1A5] transition-colors">
                                {pillar.title}
                              </div>
                              <div className="text-xs text-[#8A9490] truncate mt-0.5">
                                {meta?.summary || pillar.headline}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="text-xs font-medium text-[#9BA3A0] whitespace-nowrap">
                              {meta?.price || pillar.startingPrice}
                            </span>
                            <ArrowUpRight
                              size={15}
                              className="text-[#6C7572] group-hover:text-[#6EC1A5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                            />
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <Link
                    to="/ai-opportunity-audit"
                    className="group flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 bg-[#17231E] hover:bg-[#1B2A24] border-t border-[#6EC1A5]/20 transition-colors"
                  >
                    <div>
                      <div className="text-xs font-medium text-[#6EC1A5]">
                        Start with an AI Opportunity Audit
                      </div>
                      <div className="text-xs text-[#9BA3A0] mt-0.5">
                        Workflow review + 30–90 day roadmap · 3–5 days
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F2F4F3] shrink-0">
                      <span>$500</span>
                      <ArrowRight
                        size={14}
                        className="text-[#6EC1A5] group-hover:translate-x-0.5 transition-transform"
                      />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 shrink-0">
          <LogoMarquee label="Our ventures & clients" />
        </div>
      </section>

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

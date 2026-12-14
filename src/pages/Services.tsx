import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  Workflow,
  Megaphone,
  Film,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { SERVICE_PILLARS, AUDIT_OFFER } from '../data/blueprintData';

const PILLAR_ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  'build-modernize': Globe,
  'ai-automation': Workflow,
  'brand-distribution': Megaphone,
  'product-media': Film,
};

export function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI, Automation, Development & Growth Services | AIML Partner"
        description="Explore practical AI implementation, business automation, website development, AI applications, branding and product launch services."
        url="https://aimlpartner.com/services"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[880px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Services overview
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Solutions designed around your business needs.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-9">
            Whether you need a better website, an automated business process, an AI-powered application or a stronger market presence, we help you turn the requirement into a working solution.
          </p>
          <PillButton
            label="Find the Right Solution for Your Business"
            size="lg"
            variant="primary"
            to="/contact"
          />
        </div>
      </section>

      <LogoMarquee />

      {/* Choose What You Need to Accomplish */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Four service areas
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Choose what you need to accomplish.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.slug] || Globe;
              return (
                <div
                  key={pillar.slug}
                  className="rounded-2xl bg-[#181C22] border border-white/[0.06] hover:border-[#6EC1A5]/30 p-7 sm:p-9 flex flex-col justify-between transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-11 h-11 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center">
                        <Icon size={21} />
                      </div>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572]">
                        {pillar.num}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#9BA3A0] leading-[1.6] mb-6">
                      {pillar.overviewSummary}
                    </p>

                    <div className="pt-5 border-t border-white/[0.06] mb-8">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-3">
                        Services
                      </div>
                      <ul className="space-y-2.5">
                        {pillar.overviewServices.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-sm text-[#D7DDD9]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] shrink-0" />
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
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] text-sm font-medium transition-colors shrink-0"
                    >
                      <span>{pillar.ctaLabel}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audit Callout */}
      <section className="py-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              Fixed price · {AUDIT_OFFER.fixedPrice} · {AUDIT_OFFER.timeline}
            </p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
              Not sure which service to start with?
            </h2>
            <p className="text-sm sm:text-base text-[#D7DDD9] leading-relaxed">
              Start with our $500 AI Opportunity Audit. We review up to three workflows and deliver five prioritized opportunities plus a 30–90 day roadmap—credited toward an eligible build within 30 days.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-[#9BA3A0]">
              {['Workflow assessment', 'Five AI opportunities', 'Estimated costs', '30–90 day roadmap'].map((tag) => (
                <span key={tag} className="inline-flex items-center gap-1.5">
                  <Check size={13} className="text-[#6EC1A5]" />
                  <span>{tag}</span>
                </span>
              ))}
            </div>
          </div>

          <PillButton
            label="Book Your $500 AI Audit"
            size="lg"
            variant="primary"
            to="/ai-opportunity-audit"
          />
        </div>
      </section>

      <USIntakeCTA source="Services Overview Page" />
    </div>
  );
}

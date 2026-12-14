import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Globe,
  Workflow,
  Megaphone,
  Film,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import {
  SERVICE_PILLARS,
  BUILD_MODERNIZE_PACKAGES,
  AUTOMATION_CATEGORIES,
  AUTOMATION_PACKAGES,
  AUTOMATION_METRICS,
  BRAND_DISTRIBUTION_PACKAGES,
  FOUNDER_TO_CONTENT_OFFER,
  PRODUCT_MEDIA_PACKAGES,
  PackageDetail,
} from '../data/blueprintData';

const LEGACY_SLUG_MAP: Record<string, string> = {
  'web-design': 'build-modernize',
  'custom-engineering': 'build-modernize',
  'ai-automations': 'ai-automation',
  'dental-healthcare': 'ai-automation',
  'operations-automation': 'ai-automation',
  'sales-ai': 'ai-automation',
  'customer-agents': 'ai-automation',
  'social-media': 'brand-distribution',
  'product-launch-videos': 'product-media',
};

interface PillarPageMeta {
  seoTitle: string;
  seoDescription: string;
  heroH1: string;
  heroSubtitle: string;
  leadParagraphs: string[];
  pageCta: string;
  defaultScope: string;
  packages: PackageDetail[];
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const PILLAR_META: Record<string, PillarPageMeta> = {
  'build-modernize': {
    seoTitle: 'Website & AI Application Development Services | AIML Partner',
    seoDescription:
      'Build modern business websites, AI applications, MVPs, software integrations and MCP solutions with AIML Partner.',
    heroH1: 'Build better digital experiences. Modernize how your business works.',
    heroSubtitle:
      'We improve existing platforms, build websites and AI-native applications, and connect the tools your business relies on—with clear scope and deliverables.',
    leadParagraphs: [
      'Your website, software and digital systems should make business easier, not create additional work.',
      'We help businesses improve existing digital platforms, build new applications and connect the technology they depend on.',
      'Whether you need a professional website, an AI-powered application or an MVP to validate a business idea, we provide a clear scope, defined deliverables and a practical implementation plan.',
    ],
    pageCta: 'Discuss Your Project',
    defaultScope: 'Build & Modernize',
    packages: BUILD_MODERNIZE_PACKAGES,
    icon: Globe,
  },
  'ai-automation': {
    seoTitle: 'AI Business Automation Services for Small Businesses | AIML Partner',
    seoDescription:
      'Automate sales, customer service, finance, HR and business operations with practical AI workflow automation and assistants.',
    heroH1: 'Spend less time on repetitive work. Spend more time growing your business.',
    heroSubtitle:
      'We identify repetitive processes and build practical workflow automation using AI, APIs, and human approval steps inside your existing systems.',
    leadParagraphs: [
      'Your employees shouldn’t have to manually move information between applications, answer the same questions repeatedly or spend hours preparing routine reports.',
      'We help identify these repetitive processes and build practical automation that works with your existing business systems.',
      'Our approach combines AI, workflow automation, APIs and human approval wherever decisions require oversight.',
    ],
    pageCta: 'Find Your Automation Opportunities',
    defaultScope: 'AI & Business Automation',
    packages: AUTOMATION_PACKAGES,
    icon: Workflow,
  },
  'brand-distribution': {
    seoTitle: 'Branding, Personal Branding & Content Marketing Services | AIML Partner',
    seoDescription:
      'Build a stronger business brand and founder presence with positioning, personal branding, content strategy and multi-channel distribution.',
    heroH1: 'Your expertise deserves to be seen, understood and remembered.',
    heroSubtitle:
      'We turn founder knowledge and business expertise into a recognizable voice, LinkedIn presence, and repeatable distribution system—not generic AI slop.',
    leadParagraphs: [
      'You may have an excellent product, valuable industry knowledge or years of experience. But if your audience doesn’t consistently see your value, understand your difference or remember your brand, growth becomes harder.',
      'We help founders, consultants and businesses turn their knowledge, expertise and ideas into consistent content and market presence.',
      'This is not about publishing more generic AI-generated content. It’s about building a recognizable voice, communicating useful ideas and creating a repeatable distribution system.',
    ],
    pageCta: 'Build Your Founder-to-Content System',
    defaultScope: 'Brand & Distribution',
    packages: BRAND_DISTRIBUTION_PACKAGES,
    icon: Megaphone,
  },
  'product-media': {
    seoTitle: 'SaaS Product Demo Videos & Animated Explainers | AIML Partner',
    seoDescription:
      'Explain your software and technology products with product demo videos, animated explainers and launch video packages.',
    heroH1: 'Make your product easier to understand, trust and buy.',
    heroSubtitle:
      'We produce clear product intro videos, software demos, animated explainers, and launch kits that make complex technology easy to understand.',
    leadParagraphs: [
      'A good product can still be difficult to sell when customers don’t understand what it does, why it matters or how it works.',
      'We help technology businesses communicate their product value through clear product videos, demonstrations, animation and launch assets.',
      'Our focus is on making complex technology simple to understand.',
    ],
    pageCta: 'Tell Your Product Story',
    defaultScope: 'Product Launch & Media',
    packages: PRODUCT_MEDIA_PACKAGES,
    icon: Film,
  },
};

export function ServiceDetail() {
  const { slug = '' } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const resolvedSlug = LEGACY_SLUG_MAP[slug] || slug;
  const pillar = SERVICE_PILLARS.find((p) => p.slug === resolvedSlug);
  const meta = PILLAR_META[resolvedSlug];

  if (!pillar || !meta) {
    return (
      <div className="min-h-[75vh] bg-[#0D0F12] text-[#F2F4F3] pt-40 pb-24 px-6 sm:px-10 text-center flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight mb-4">
          Service not found.
        </h1>
        <p className="text-base text-[#9BA3A0] max-w-md mb-8">
          Explore our four core service areas to find the right solution for your business.
        </p>
        <PillButton label="Explore Our Services" to="/services" variant="primary" />
      </div>
    );
  }

  const Icon = meta.icon;
  const otherPillars = SERVICE_PILLARS.filter((p) => p.slug !== pillar.slug);

  const scrollToIntake = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title={meta.seoTitle}
        description={meta.seoDescription}
        url={`https://aimlpartner.com${pillar.url}`}
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[880px] mx-auto text-center flex flex-col items-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA3A0] hover:text-[#6EC1A5] transition-colors mb-7"
          >
            <ArrowLeft size={14} />
            <span>All services</span>
          </Link>

          <div className="w-12 h-12 rounded-2xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center mb-5">
            <Icon size={22} />
          </div>

          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-4">
            {pillar.num} · {pillar.title}
          </p>

          <h1 className="text-[2.3rem] sm:text-[3.35rem] lg:text-[4rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            {meta.heroH1}
          </h1>

          <p className="text-base sm:text-lg text-[#9BA3A0] max-w-[600px] leading-[1.6] text-balance mb-9">
            {meta.heroSubtitle}
          </p>

          <PillButton
            label={meta.pageCta}
            size="lg"
            variant="primary"
            onClick={scrollToIntake}
          />
        </div>
      </section>

      {/* AI Automation: 10 Domains ("What can we automate?") */}
      {pillar.slug === 'ai-automation' && (
        <section className="py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
                Automation scope
              </p>
              <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
                What can we automate?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {AUTOMATION_CATEGORIES.map((group) => (
                <div
                  key={group.name}
                  className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-6"
                >
                  <h3 className="text-base font-medium text-[#F2F4F3] mb-3.5">
                    {group.name}
                  </h3>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-[#9BA3A0] leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-[#6EC1A5] shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Packages Grid */}
      <section className={`py-24 lg:py-28 px-6 sm:px-10 lg:px-16 ${pillar.slug === 'ai-automation' ? 'bg-[#0D0F12]' : 'bg-[#13161B]'}`}>
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              {pillar.slug === 'ai-automation' ? 'Our automation packages' : 'Our services'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Fixed-scope packages &amp; deliverables.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {meta.packages.map((pkg) => (
              <div
                key={pkg.title}
                className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-9 flex flex-col justify-between gap-6"
              >
                <div className="space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                        {pkg.title}
                      </h3>
                      <div className="flex items-center gap-2 text-xs text-[#9BA3A0] mt-1.5">
                        <Clock size={13} className="text-[#6EC1A5]" />
                        <span>Timeline: {pkg.timeline}</span>
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full bg-[#6EC1A5]/15 border border-[#6EC1A5]/30 text-sm font-medium text-[#6EC1A5]">
                      {pkg.price}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#D7DDD9] leading-relaxed">
                    {pkg.summary}
                  </p>

                  {pkg.examples && pkg.examples.length > 0 && (
                    <div className="rounded-xl bg-[#13161B] border border-white/[0.06] p-5">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-3">
                        {pkg.examplesTitle || 'Examples'}
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {pkg.examples.map((ex) => (
                          <li key={ex} className="flex items-start gap-2 text-xs sm:text-sm text-[#9BA3A0]">
                            <span className="w-1 h-1 rounded-full bg-[#6EC1A5] shrink-0 mt-2" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-3">
                      {pkg.timeline.toLowerCase().includes('monthly') ? 'Monthly deliverables' : 'Deliverables'}
                    </div>
                    <ul className="space-y-2">
                      {pkg.deliverables.map((del) => (
                        <li key={del} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                          <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                          <span>{del}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pkg.extraNotes && pkg.extraNotes.length > 0 && (
                    <div className="pt-3 border-t border-white/[0.06] space-y-1.5 text-xs sm:text-sm text-[#9BA3A0]">
                      <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572]">
                        Pricing
                      </div>
                      {pkg.extraNotes.map((pn) => (
                        <p key={pn}>· {pn}</p>
                      ))}
                    </div>
                  )}
                </div>

                {(pkg.bestFor || pkg.note) && (
                  <div className="pt-4 border-t border-white/[0.06] space-y-2 text-xs sm:text-sm text-[#9BA3A0]">
                    {pkg.bestFor && (
                      <div>
                        <span className="text-[#F2F4F3] font-medium">Best for: </span>
                        {Array.isArray(pkg.bestFor) ? (
                          <ul className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                            {pkg.bestFor.map((b) => (
                              <li key={b}>· {b}</li>
                            ))}
                          </ul>
                        ) : (
                          <span>{pkg.bestFor}</span>
                        )}
                      </div>
                    )}
                    {pkg.note && (
                      <p className="text-[#6EC1A5] leading-relaxed">{pkg.note}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Build & Modernize: Delivery approach */}
          {pillar.slug === 'build-modernize' && (
            <div className="mt-16 rounded-2xl bg-[#13161B] border border-white/[0.07] p-8 sm:p-10 text-center">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
                Our delivery approach
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 text-base sm:text-xl font-medium text-[#F2F4F3] mb-4">
                {['Discover', 'Define', 'Design', 'Develop', 'Test', 'Launch'].map((step, i, arr) => (
                  <React.Fragment key={step}>
                    <span>{step}</span>
                    {i < arr.length - 1 && <ArrowRight size={16} className="text-[#6EC1A5]" />}
                  </React.Fragment>
                ))}
              </div>
              <p className="text-sm sm:text-base text-[#9BA3A0]">
                You know what is being built, what is included and what the next milestone looks like.
              </p>
            </div>
          )}

          {/* Brand & Distribution: Featured Offer Founder-to-Content System */}
          {pillar.slug === 'brand-distribution' && (
            <div className="mt-16 rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-8 sm:p-12 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
                    Featured Offer · {FOUNDER_TO_CONTENT_OFFER.title}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-medium text-[#F2F4F3]">
                    {FOUNDER_TO_CONTENT_OFFER.subtitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[#D7DDD9] leading-relaxed">
                    {FOUNDER_TO_CONTENT_OFFER.intro}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 shrink-0">
                  <span className="px-4 py-2 rounded-full bg-[#0D0F12]/80 border border-white/10 text-sm text-[#F2F4F3]">
                    Setup: <strong className="text-[#6EC1A5] font-medium">{FOUNDER_TO_CONTENT_OFFER.setupPrice}</strong>
                  </span>
                  <span className="px-4 py-2 rounded-full bg-[#0D0F12]/80 border border-white/10 text-sm text-[#F2F4F3]">
                    Monthly: <strong className="text-[#6EC1A5] font-medium">{FOUNDER_TO_CONTENT_OFFER.monthlyPrice}</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="rounded-xl bg-[#0D0F12]/70 border border-white/[0.06] p-6">
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-3">
                    Initial setup
                  </div>
                  <ul className="space-y-2 text-sm text-[#D7DDD9]">
                    {FOUNDER_TO_CONTENT_OFFER.initialSetup.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#0D0F12]/70 border border-white/[0.06] p-6">
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-3">
                    Every month
                  </div>
                  <ul className="space-y-2 text-sm text-[#D7DDD9]">
                    {FOUNDER_TO_CONTENT_OFFER.everyMonth.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-[#0D0F12]/70 border border-white/[0.06] p-6 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] mb-3">
                      Best for
                    </div>
                    <ul className="space-y-1.5 text-sm text-[#D7DDD9]">
                      {FOUNDER_TO_CONTENT_OFFER.bestFor.map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                  <PillButton
                    label="Explore Founder-to-Content"
                    size="md"
                    variant="primary"
                    to="/founder-to-content"
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Product Launch & Media: Production boundaries */}
          {pillar.slug === 'product-media' && (
            <div className="mt-14 rounded-2xl bg-[#13161B] border border-white/[0.07] p-7 sm:p-9 space-y-3">
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
                Production boundaries
              </div>
              <p className="text-sm sm:text-base text-[#D7DDD9] leading-relaxed">
                These packages are designed for post-production and animation using customer-supplied assets, screenshots, recordings, logos, approved brand materials and product access.
              </p>
              <p className="text-sm text-[#9BA3A0] leading-relaxed">
                Original filming, actors, studio production, stock licensing, extensive custom 3D animation, travel and extensive voiceover production are quoted separately.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* AI Automation: How we measure value */}
      {pillar.slug === 'ai-automation' && (
        <section className="py-20 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
                How we measure value
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                We establish a baseline before implementation.
              </h2>
              <p className="text-sm sm:text-base text-[#9BA3A0] leading-relaxed">
                The objective is to improve the process, not simply introduce automation.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AUTOMATION_METRICS.map((metric) => (
                <div
                  key={metric}
                  className="rounded-xl bg-[#181C22] border border-white/[0.06] p-4 flex items-center gap-3 text-sm text-[#F2F4F3]"
                >
                  <Check size={15} className="text-[#6EC1A5] shrink-0" />
                  <span>{metric}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cross-links to other pillars */}
      <section className="py-16 px-6 sm:px-10 lg:px-16 bg-[#0D0F12] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6C7572] mb-5 text-center">
            Explore other service areas
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {otherPillars.map((other) => (
              <Link
                key={other.slug}
                to={other.url}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#13161B] border border-white/[0.08] hover:border-[#6EC1A5]/40 text-sm text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
              >
                <span>{other.title}</span>
                <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA
        source={`Service - ${pillar.title}`}
        defaultScope={meta.defaultScope}
      />
    </div>
  );
}

export default ServiceDetail;

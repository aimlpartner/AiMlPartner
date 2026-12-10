import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import {
  CORE_SERVICES,
  LEGACY_SERVICE_SLUG_MAP,
  ServiceIconKey,
} from '../data/siteData';

const SERVICE_ICONS: Record<ServiceIconKey, React.ComponentType<{ size?: number; className?: string }>> = {
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
};

export function ServiceDetail() {
  const { slug = '' } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const resolvedSlug = LEGACY_SERVICE_SLUG_MAP[slug] || slug;
  const service = CORE_SERVICES.find((s) => s.slug === resolvedSlug);

  if (!service) {
    return (
      <div className="min-h-[75vh] bg-[#0D0F12] text-[#F2F4F3] pt-40 pb-24 px-6 sm:px-10 text-center flex flex-col items-center justify-center">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight mb-4">
          Service not found.
        </h1>
        <p className="text-base text-[#9BA3A0] max-w-md mb-8">
          Take a look at our five core services to find what you need.
        </p>
        <PillButton label="View all services" to="/services" variant="primary" />
      </div>
    );
  }

  const Icon = SERVICE_ICONS[service.icon];
  const otherServices = CORE_SERVICES.filter((s) => s.slug !== service.slug);

  const scrollToIntake = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title={`${service.title} | Services`}
        description={service.summary}
        url={`https://aimlpartner.com/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[840px] mx-auto text-center flex flex-col items-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9BA3A0] hover:text-[#6EC1A5] transition-colors mb-7"
          >
            <ArrowLeft size={14} />
            <span>All services</span>
          </Link>

          <div className="w-12 h-12 rounded-2xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center mb-6">
            <Icon size={22} />
          </div>

          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            {service.title}.
          </h1>

          <p className="text-base sm:text-lg lg:text-[1.2rem] text-[#9BA3A0] max-w-[640px] leading-[1.6] mb-6">
            {service.tagline}
          </p>

          <div className="inline-flex items-center gap-2 text-xs text-[#6EC1A5] mb-9">
            <Clock size={14} />
            <span>Typical timeline: {service.timeline}</span>
          </div>

          <PillButton
            label="Book a free call"
            size="lg"
            variant="primary"
            onClick={scrollToIntake}
          />
        </div>
      </section>

      {/* Plain-English Overview + 4 Deliverables (LeftClick Service Archetype E) */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-[780px] mx-auto text-center mb-16 space-y-4">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
              What it is
            </p>
            <p className="text-base sm:text-lg text-[#D7DDD9] leading-[1.65]">
              {service.summary}
            </p>
            <p className="text-sm text-[#6C7572]">
              Best for: <span className="text-[#9BA3A0]">{service.whoItsFor}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.deliverables.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#181C22] p-7 flex flex-col justify-between"
              >
                <h2 className="text-xl font-medium tracking-[-0.015em] text-[#F2F4F3] mb-3">
                  {item.title}
                </h2>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Everyday Before / After Examples */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Everyday examples
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              What changes in practice.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {service.examples.map((ex) => (
              <div
                key={ex.label}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 flex flex-col justify-between space-y-6"
              >
                <div>
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-4">
                    {ex.label}
                  </span>

                  <div className="space-y-4">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.1em] text-[#6C7572] mb-1">
                        Before
                      </div>
                      <p className="text-sm text-[#9BA3A0] leading-relaxed">
                        {ex.before}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-white/[0.06]">
                      <div className="text-[11px] uppercase tracking-[0.1em] text-[#6EC1A5] mb-1">
                        After
                      </div>
                      <p className="text-sm text-[#F2F4F3] leading-relaxed">
                        {ex.after}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quiet links to other services */}
          <div className="mt-16 pt-12 border-t border-white/[0.06]">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6C7572] mb-5 text-center">
              Other services we offer
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#13161B] border border-white/[0.08] hover:border-[#6EC1A5]/40 text-sm text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
                >
                  <span>{other.title}</span>
                  <ArrowRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <USIntakeCTA source={`Service - ${service.title}`} />
    </div>
  );
}

export default ServiceDetail;

import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { LogoMarquee } from '../components/ui/LogoMarquee';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { CORE_SERVICES, PROCESS_STEPS, ServiceIconKey } from '../data/siteData';

const SERVICE_ICONS: Record<ServiceIconKey, React.ComponentType<{ size?: number; className?: string }>> = {
  Stethoscope,
  Workflow,
  Globe,
  Film,
  Share2,
};

export function Services() {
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
        title="Services | Dental & Healthcare, AI Automations, Web Design, Videos & Social"
        description="Five clear services from AIML Partner: dental and healthcare systems, AI automations, web design and development, product launch videos, and social media handling."
        url="https://aimlpartner.com/services"
      />

      {/* Hero */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Services
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            Five ways we help your business.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] mb-9">
            Whether you run a dental practice, need manual busywork automated, want a clear new website, or need launch videos and weekly social posts—here is exactly what we do.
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

      {/* 5 Core Services Breakdown */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto space-y-8">
          {CORE_SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <div
                key={service.slug}
                className="rounded-2xl bg-[#181C22] border border-white/[0.06] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Left Info */}
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#6EC1A5]/10 text-[#6EC1A5] flex items-center justify-center shrink-0">
                      <Icon size={21} />
                    </div>
                    <div>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] block">
                        0{idx + 1} · Service
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-[#F2F4F3] font-medium leading-snug">
                    {service.tagline}
                  </p>

                  <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.65]">
                    {service.summary}
                  </p>

                  <div className="pt-2 space-y-2 text-xs sm:text-sm text-[#9BA3A0]">
                    <div>
                      <span className="text-[#6C7572]">Best for: </span>
                      <span>{service.whoItsFor}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6EC1A5]">
                      <Clock size={14} />
                      <span>Typical timeline: {service.timeline}</span>
                    </div>
                  </div>

                  <div className="pt-3 flex flex-wrap items-center gap-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6EC1A5] hover:bg-[#82D0B6] text-[#0B0E0D] text-sm font-medium transition-colors"
                    >
                      <span>See details &amp; examples</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>

                {/* Right Deliverables */}
                <div className="lg:col-span-6 rounded-2xl bg-[#13161B] border border-white/[0.06] p-6 sm:p-7">
                  <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-4">
                    What&apos;s included
                  </div>
                  <div className="divide-y divide-white/[0.06]">
                    {service.deliverables.map((item) => (
                      <div key={item.title} className="py-4 first:pt-1 last:pb-1">
                        <h3 className="text-base font-medium text-[#F2F4F3] mb-1">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#9BA3A0] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              How it works
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Simple from day one.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.step}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] p-7"
              >
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-4">
                  {step.step}
                </span>
                <h3 className="text-lg font-medium text-[#F2F4F3] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#9BA3A0] leading-[1.6]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="Services Page" />
    </div>
  );
}

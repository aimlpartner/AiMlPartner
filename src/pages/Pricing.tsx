import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { PRICING_TABLES, MAINTENANCE_PLANS, PRICING_NOTES } from '../data/blueprintData';

export function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="AI Agency & Automation Service Pricing | AIML Partner"
        description="Explore fixed-price AI implementation, automation, website development, branding and product video services."
        url="https://aimlpartner.com/pricing"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[860px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Pricing
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Know what you’re investing in before you start.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-9">
            We believe professional technology services should have clear pricing and defined deliverables. Our packages are designed around common business needs. Larger or more complex projects receive a custom scope and proposal.
          </p>
          <PillButton
            label="Request a Project Estimate"
            size="lg"
            variant="primary"
            to="/contact"
          />
        </div>
      </section>

      {/* 4 Fixed-Price Service Tables */}
      <section className="py-20 lg:py-24 px-6 sm:px-10 lg:px-16 bg-[#13161B] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PRICING_TABLES.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl bg-[#181C22] border border-white/[0.07] p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 mb-4 border-b border-white/[0.06]">
                  <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                    {cat.title}
                  </h2>
                  <Link
                    to={cat.to}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#6EC1A5] hover:text-[#82D0B6] transition-colors shrink-0"
                  >
                    <span>Details</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>

                {/* Table Header */}
                <div className="grid grid-cols-12 gap-3 pb-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#6C7572]">
                  <div className="col-span-6">Service</div>
                  <div className="col-span-3">Price</div>
                  <div className="col-span-3 text-right">Timeline</div>
                </div>

                {/* Rows */}
                <div className="divide-y divide-white/[0.06]">
                  {cat.rows.map((row) => (
                    <div
                      key={row.service}
                      className="grid grid-cols-12 gap-3 py-3.5 items-center text-sm"
                    >
                      <div className="col-span-6 text-[#F2F4F3] font-medium pr-2">
                        <Link to={row.to} className="hover:text-[#6EC1A5] transition-colors">
                          {row.service}
                        </Link>
                      </div>
                      <div className="col-span-3 text-[#6EC1A5] font-medium">
                        {row.price}
                      </div>
                      <div className="col-span-3 text-right text-xs sm:text-sm text-[#9BA3A0]">
                        {row.timeline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Monthly Maintenance */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Ongoing care
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              Monthly Maintenance
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MAINTENANCE_PLANS.map((plan, idx) => (
              <div
                key={plan.title}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between border ${
                  idx === 1
                    ? 'bg-[#181C22] border-[#6EC1A5]/35'
                    : 'bg-[#13161B] border-white/[0.06]'
                }`}
              >
                <div>
                  <h3 className="text-xl font-medium text-[#F2F4F3] mb-1">
                    {plan.title}
                  </h3>
                  <div className="text-2xl font-medium text-[#6EC1A5] mb-5">
                    {plan.price}
                  </div>

                  {plan.lead && (
                    <p className="text-sm text-[#D7DDD9] font-medium mb-3">
                      {plan.lead}
                    </p>
                  )}

                  <ul className="space-y-2.5 mb-8">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#9BA3A0]">
                        <Check size={14} className="text-[#6EC1A5] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <PillButton
                  label="Select Plan"
                  size="md"
                  variant={idx === 1 ? 'primary' : 'secondary'}
                  to="/contact"
                  className="w-full"
                />
              </div>
            ))}
          </div>

          {/* Pricing Notes */}
          <div className="mt-14 rounded-2xl bg-[#13161B] border border-white/[0.06] p-7 sm:p-9">
            <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-4">
              Pricing notes
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-[#9BA3A0]">
              {PRICING_NOTES.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5] shrink-0 mt-2" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <USIntakeCTA source="Pricing Page" />
    </div>
  );
}

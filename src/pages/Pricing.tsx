import React, { useEffect } from 'react';
import { Check } from 'lucide-react';
import { SEO } from '../components/SEO';
import { PillButton } from '../components/ui/PillButton';
import { USIntakeCTA } from '../components/us/USIntakeCTA';

export function Pricing() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrollToIntake = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth' });
  };

  const plans = [
    {
      label: 'Step 1',
      title: 'Free Discovery Call',
      price: 'Free · 30 min',
      description:
        'A quick, honest conversation about what you want to fix, build, or launch. You leave with clear ideas and a written plan.',
      items: [
        '30-minute video call directly with our team',
        'Plain-English breakdown of what makes sense first',
        'Exact fixed quote and timeline before you decide',
        'Zero obligation and zero hard sales pitch',
      ],
      cta: 'Book free call',
      featured: false,
    },
    {
      label: 'Most Popular',
      title: 'Fixed-Price Project',
      price: 'Flat Project Fee',
      description:
        'For websites, dental & healthcare systems, AI automations, or product launch videos. One agreed price, delivered fast.',
      items: [
        'Clear fixed scope—never hourly billing surprises',
        'Weekly working previews so you see real progress',
        'Built in your own accounts—you own 100% of everything',
        '30 days of free tweaks and support after launch',
      ],
      cta: 'Get a project quote',
      featured: true,
    },
    {
      label: 'Ongoing · Optional',
      title: 'Social, Video & Support',
      price: 'Simple Monthly Plan',
      description:
        'Keep your brand visible every week with founder posts, Instagram graphics, fresh product clips, and continuous automation care.',
      items: [
        'Weekly LinkedIn & X founder posts in your voice',
        'Custom Instagram posts, carousels, and short clips',
        'Five-minute weekly review before anything publishes',
        'Month-to-month—pause or cancel anytime',
      ],
      cta: 'Discuss monthly support',
      featured: false,
    },
  ];

  const comparisons = [
    {
      title: 'Hiring Full-Time',
      cost: '$150K+ / year per person',
      timeline: '3–6 months to hire',
      reality:
        'You have to recruit separate people for engineering, web design, video, and social—and wait months before anything ships.',
    },
    {
      title: 'Traditional Agencies',
      cost: 'Long retainers & hourly bills',
      timeline: 'Months of slide decks',
      reality:
        'You get passed to junior account managers, sit through weekly status meetings, and still wait forever for simple updates.',
    },
    {
      title: 'AIML Partner',
      cost: 'Clear fixed price per scope',
      timeline: '2–4 weeks to launch',
      reality:
        'One senior team handles your systems, website, launch video, and social content at an agreed price—and you own everything.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Pricing | Clear Fixed-Price Projects"
        description="Simple, transparent pricing with no hourly billing surprises. Start with a free 30-minute call and get a clear fixed price before work begins."
        url="https://aimlpartner.com/pricing"
      />

      {/* Hero */}
      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[820px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Pricing
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] mb-6">
            Simple, clear pricing.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[600px] leading-[1.6]">
            No hourly billing surprises and no confusing retainers. We agree on a plain-English scope and a flat price before any work starts.
          </p>
        </div>
      </section>

      {/* 3-Column Pricing Grid (Matches 3 cards to 3 columns cleanly) */}
      <section className="pb-24 lg:pb-32 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`rounded-2xl p-8 flex flex-col justify-between border ${
                plan.featured
                  ? 'bg-[#181C22] border-[#6EC1A5]/35'
                  : 'bg-[#13161B] border-white/[0.06]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <span
                    className={`text-xs font-medium uppercase tracking-[0.12em] ${
                      plan.featured ? 'text-[#6EC1A5]' : 'text-[#6C7572]'
                    }`}
                  >
                    {plan.label}
                  </span>
                </div>

                <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#F2F4F3] mb-1">
                  {plan.title}
                </h2>
                <div className="text-lg font-medium text-[#6EC1A5] mb-4">
                  {plan.price}
                </div>

                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6] mb-7">
                  {plan.description}
                </p>

                <ul className="space-y-3 pt-6 border-t border-white/[0.06] mb-8">
                  {plan.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#D7DDD9]">
                      <span className="w-5 h-5 rounded-full bg-[#6EC1A5]/15 text-[#6EC1A5] flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <PillButton
                  label={plan.cta}
                  variant={plan.featured ? 'primary' : 'secondary'}
                  size="md"
                  onClick={scrollToIntake}
                  className="w-full"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Honest Comparison */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#13161B]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3]">
              How working with us compares.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {comparisons.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-2xl p-7 sm:p-8 border ${
                  idx === 2
                    ? 'bg-[#181C22] border-[#6EC1A5]/30'
                    : 'bg-[#181C22]/70 border-white/[0.06]'
                }`}
              >
                <div className="text-xs font-medium uppercase tracking-[0.12em] text-[#6C7572] mb-2">
                  0{idx + 1}
                </div>
                <h3 className="text-xl font-medium text-[#F2F4F3] mb-3">
                  {item.title}
                </h3>
                <div className="text-sm font-medium text-[#6EC1A5] mb-1">
                  {item.cost}
                </div>
                <div className="text-xs text-[#6C7572] mb-5">
                  Timeline: {item.timeline}
                </div>
                <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.6]">
                  {item.reality}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="Pricing Page" />
    </div>
  );
}

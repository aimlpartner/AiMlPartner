import React, { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { BrandToPostPreview } from '../components/ui/BrandToPostPreview';
import { USIntakeCTA } from '../components/us/USIntakeCTA';
import { VENTURES, PARTNER_LOGOS } from '../data/siteData';

export function Products() {
  const [gymPhotoIndex, setGymPhotoIndex] = useState<0 | 1>(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0F12] text-[#F2F4F3] font-sans selection:bg-[#6EC1A5] selection:text-[#0B0E0D]">
      <SEO
        title="Our Work & Ventures | BrandToPost, KNWN & Superhero Gym"
        description="Explore real products built and operated under AIML Partner—BrandToPost, KNWN, and Superhero Gym—plus the brands we work with."
        url="https://aimlpartner.com/work"
      />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 sm:px-10 lg:px-16 bg-[#0D0F12]">
        <div className="max-w-[880px] mx-auto text-center flex flex-col items-center">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
            Our work
          </p>
          <h1 className="text-[2.4rem] sm:text-[3.5rem] lg:text-[4.25rem] font-medium tracking-[-0.03em] leading-[1.06] text-[#F2F4F3] text-balance mb-6">
            Our work &amp; ventures.
          </h1>
          <p className="text-base sm:text-lg lg:text-[1.175rem] text-[#9BA3A0] max-w-[620px] leading-[1.6] text-balance mb-10">
            Real products we built and operate under AIML Partner — plus the brands we&apos;ve partnered with.
          </p>

          {/* Quick Jump Pills with Real Venture Logos */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {VENTURES.map((venture) => (
              <a
                key={venture.id}
                href={`#${venture.id}`}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#13161B] hover:bg-[#181C22] border border-white/[0.08] hover:border-[#6EC1A5]/35 text-sm text-[#F2F4F3] transition-colors"
              >
                <img
                  src={venture.pillLogo || venture.logo}
                  alt={venture.logoAlt}
                  className={`h-5 w-auto max-w-[24px] object-contain rounded ${
                    venture.id === 'brandtopost' ? 'border border-white/10' : ''
                  }`}
                />
                <span>{venture.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Venture Case Study Sections (LeftClick Archetype C Split) */}
      {VENTURES.map((venture, idx) => {
        const isRecessed = idx % 2 === 0;
        const bandBg = isRecessed ? 'bg-[#13161B]' : 'bg-[#0D0F12]';
        const cardBg = isRecessed ? 'bg-[#181C22]' : 'bg-[#13161B]';

        return (
          <section
            key={venture.id}
            id={venture.id}
            className={`py-20 lg:py-28 px-6 sm:px-10 lg:px-16 ${bandBg} scroll-mt-20`}
          >
            <div className="max-w-[1280px] mx-auto space-y-6">
              {/* Top Row: Left 4-col Summary Card | Right 8-col Visual Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                <div
                  className={`lg:col-span-4 rounded-2xl ${cardBg} border border-white/[0.06] p-7 sm:p-8 flex flex-col justify-between gap-8`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-4">
                      <img
                        src={venture.logo}
                        alt={venture.logoAlt}
                        className={venture.logoClass}
                      />
                      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#6C7572]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <span className="text-xs font-medium uppercase tracking-[0.12em] text-[#6EC1A5] block mb-1.5">
                        {venture.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-[#F2F4F3]">
                        {venture.name}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.65]">
                      {venture.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {venture.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white/[0.06] text-xs text-[#D7DDD9]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Visual Frame */}
                <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-[#181C22] border border-white/[0.06] min-h-[320px] sm:min-h-[420px] relative">
                  {venture.id === 'brandtopost' ? (
                    <BrandToPostPreview className="h-full border-0" />
                  ) : venture.id === 'superhero-gym' && venture.secondaryImage ? (
                    <>
                      <img
                        src={gymPhotoIndex === 0 ? venture.image : venture.secondaryImage}
                        alt={`${venture.name} facility`}
                        className="w-full h-full object-cover min-h-[320px] sm:min-h-[420px]"
                      />
                      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#0D0F12]/85 backdrop-blur-md border border-white/10 rounded-full p-1">
                        <button
                          type="button"
                          onClick={() => setGymPhotoIndex(0)}
                          className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                            gymPhotoIndex === 0
                              ? 'bg-[#6EC1A5] text-[#0B0E0D] font-medium'
                              : 'text-[#9BA3A0] hover:text-[#F2F4F3]'
                          }`}
                        >
                          Gym floor
                        </button>
                        <button
                          type="button"
                          onClick={() => setGymPhotoIndex(1)}
                          className={`px-3 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                            gymPhotoIndex === 1
                              ? 'bg-[#6EC1A5] text-[#0B0E0D] font-medium'
                              : 'text-[#9BA3A0] hover:text-[#F2F4F3]'
                          }`}
                        >
                          Cardio &amp; bar
                        </button>
                      </div>
                    </>
                  ) : (
                    <img
                      src={venture.image}
                      alt={venture.name}
                      className="w-full h-full object-cover min-h-[320px] sm:min-h-[420px]"
                    />
                  )}
                </div>
              </div>

              {/* Bottom Row: Left 4-col Key Outcomes | Right 8-col Problem & What We Built */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* High-contrast sage-tinted Outcomes card */}
                <div className="lg:col-span-4 rounded-2xl bg-[#1A2822] border border-[#6EC1A5]/25 p-7 sm:p-8">
                  <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-5">
                    Key outcomes
                  </h3>
                  <ul className="divide-y divide-white/[0.08]">
                    {venture.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="py-3.5 first:pt-0 last:pb-0 text-sm text-[#F2F4F3] leading-relaxed"
                      >
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right 8-col Split: The Problem & What We Built */}
                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className={`rounded-2xl ${cardBg} border border-white/[0.06] p-7 sm:p-8`}>
                    <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#6C7572] mb-4">
                      The problem
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#9BA3A0] leading-[1.65]">
                      {venture.challenge}
                    </p>
                  </div>

                  <div className={`rounded-2xl ${cardBg} border border-white/[0.06] p-7 sm:p-8`}>
                    <h3 className="text-xs font-medium uppercase tracking-[0.14em] text-[#6C7572] mb-4">
                      What we built
                    </h3>
                    <ul className="divide-y divide-white/[0.06]">
                      {venture.whatWeBuilt.map((item) => (
                        <li
                          key={item}
                          className="py-3 first:pt-0 last:pb-0 text-sm text-[#D7DDD9] leading-relaxed"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Brands & Clients Wall */}
      <section className="py-24 lg:py-28 px-6 sm:px-10 lg:px-16 bg-[#0D0F12] border-t border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5] mb-3">
              Brands &amp; clients
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-[#F2F4F3] mb-3">
              Companies we&apos;ve built with.
            </h2>
            <p className="text-base text-[#9BA3A0]">
              Our in-house ventures alongside client businesses we&apos;ve helped automate, design, and grow.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {PARTNER_LOGOS.map((logo) => (
              <div
                key={logo.name}
                className="rounded-2xl bg-[#13161B] border border-white/[0.06] h-28 px-6 flex items-center justify-center gap-3"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={logo.imgClass}
                  loading="lazy"
                />
                {logo.showLabel && (
                  <span className="text-sm font-medium text-[#F2F4F3]">{logo.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <USIntakeCTA source="Work & Ventures Page" />
    </div>
  );
}

export default Products;

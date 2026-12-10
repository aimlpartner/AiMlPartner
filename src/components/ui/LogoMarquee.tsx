import React from 'react';
import { PARTNER_LOGOS } from '../../data/siteData';

interface LogoMarqueeProps {
  label?: string;
}

/**
 * Clean hairline-bordered marquee showcasing AIML Partner ventures and clients.
 */
export function LogoMarquee({ label = 'Our ventures & clients' }: LogoMarqueeProps) {
  return (
    <section className="w-full bg-[#0D0F12] border-y border-white/[0.06] py-5 overflow-hidden select-none">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6C7572] shrink-0">
          {label}
        </span>

        <div className="relative flex-1 overflow-hidden marquee-mask">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused] items-center gap-10 sm:gap-14 py-1">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
              <div
                key={`${logo.name}-${idx}`}
                className="flex items-center gap-2.5 shrink-0"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className={logo.imgClass}
                  loading="lazy"
                />
                {logo.showLabel && (
                  <span className="text-sm font-medium text-[#D7DDD9] tracking-tight">
                    {logo.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { PillButton } from '../ui/PillButton';
import { BUSINESS_EMAIL } from '../../data/blueprintData';

export function USFooter() {
  const columns = [
    {
      heading: 'Services',
      links: [
        { label: 'Build & Modernize', to: '/services/build-modernize' },
        { label: 'AI & Automation', to: '/services/ai-automation' },
        { label: 'Brand & Distribution', to: '/services/brand-distribution' },
        { label: 'Product Launch & Media', to: '/services/product-media' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About', to: '/about' },
        { label: 'How We Work', to: '/how-we-work' },
        { label: 'Industries', to: '/industries' },
        { label: 'Our Work', to: '/work' },
        { label: 'Insights', to: '/blog' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      heading: 'Resources',
      links: [
        { label: 'Pricing', to: '/pricing' },
        { label: 'AI Opportunity Audit', to: '/ai-opportunity-audit' },
        { label: 'Founder-to-Content', to: '/founder-to-content' },
        { label: 'FAQs', to: '/faq' },
      ],
    },
    {
      heading: 'Contact',
      links: [
        { label: BUSINESS_EMAIL, href: `mailto:${BUSINESS_EMAIL}` },
      ],
      note: 'Serving NYC, New Jersey and businesses across the United States.',
    },
  ];

  return (
    <footer className="bg-[#090B0E] text-[#F2F4F3] border-t border-white/[0.06] py-20 lg:py-24 px-6 sm:px-10 lg:px-16 font-sans">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex flex-col lg:flex-row justify-between gap-14 lg:gap-16">
          {/* Brand Summary & Primary Audit CTA */}
          <div className="max-w-sm space-y-4">
            <Link to="/" className="inline-block" aria-label="AIML Partner Home">
              <img
                src="/aimlpartner_logo.png"
                alt="AIML Partner"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <div className="space-y-1.5 pt-1">
              <div className="text-base font-medium text-[#F2F4F3]">
                Make AI work for your business.
              </div>
              <div className="text-xs font-medium uppercase tracking-[0.14em] text-[#6EC1A5]">
                Build. Automate. Grow.
              </div>
            </div>
            <p className="text-sm text-[#9BA3A0] leading-relaxed">
              Practical AI, technology and growth solutions for modern businesses.
            </p>
            <div className="pt-2">
              <PillButton
                label="Book an AI Opportunity Audit"
                size="md"
                variant="primary"
                to="/ai-opportunity-audit"
              />
            </div>
          </div>

          {/* 4-Column Sitemap */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 lg:gap-12">
            {columns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6C7572]">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {'to' in link && link.to ? (
                        <Link
                          to={link.to}
                          className="text-sm text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={'href' in link ? link.href : '#'}
                          className="text-sm text-[#6EC1A5] hover:text-[#82D0B6] transition-colors break-all"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
                {col.note && (
                  <p className="text-xs text-[#6C7572] leading-relaxed pt-1">
                    {col.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6C7572]">
          <p>© 2026 AIML Partner. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#F2F4F3] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#F2F4F3] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

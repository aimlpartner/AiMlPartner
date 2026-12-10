import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PillButton } from '../ui/PillButton';

export function USFooter() {
  const navigate = useNavigate();

  const handleBookCall = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    const el = document.getElementById('intake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#intake');
    }
  };

  const columns = [
    {
      heading: 'Services',
      links: [
        { label: 'Dental & Healthcare', to: '/services/dental-healthcare' },
        { label: 'AI Automations', to: '/services/ai-automations' },
        { label: 'Web Design & Dev', to: '/services/web-design' },
        { label: 'Product Launch Videos', to: '/services/product-launch-videos' },
        { label: 'Social Media Handling', to: '/services/social-media' },
        { label: 'All Services', to: '/services' },
      ],
    },
    {
      heading: 'Our Work',
      links: [
        { label: 'BrandToPost', to: '/work#brandtopost' },
        { label: 'KNWN', to: '/work#knwn' },
        { label: 'Superhero Gym', to: '/work#superhero-gym' },
        { label: 'All Projects', to: '/work' },
      ],
    },
    {
      heading: 'Company',
      links: [
        { label: 'About', to: '/about' },
        { label: 'Pricing', to: '/pricing' },
        { label: 'Blog', to: '/blog' },
        { label: 'Careers', to: '/careers' },
      ],
    },
    {
      heading: 'More',
      links: [
        { label: 'Free AI Auditor', to: '/analyzer' },
        { label: 'Industry Blueprints', to: '/what-we-automate' },
        { label: 'Book a Call', to: '/#intake' },
        { label: 'info@aimlpartner.com', href: 'mailto:info@aimlpartner.com' },
      ],
    },
  ];

  return (
    <footer className="bg-[#090B0E] text-[#F2F4F3] border-t border-white/[0.06] py-20 lg:py-24 px-6 sm:px-10 lg:px-16 font-sans">
      <div className="max-w-[1280px] mx-auto">
        {/* Top Row: Brand CTA + 4-Column Sitemap */}
        <div className="flex flex-col lg:flex-row justify-between gap-14 lg:gap-16">
          {/* Left CTA Column */}
          <div className="max-w-sm space-y-5">
            <Link to="/" className="inline-block" aria-label="AIML Partner Home">
              <img
                src="/aimlpartner_logo.png"
                alt="AIML Partner"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-sm sm:text-base text-[#9BA3A0] leading-relaxed">
              AI automations, websites, launch videos, and social media — built simply for real businesses.
            </p>
            <div className="pt-1">
              <PillButton
                label="Book a free call"
                size="md"
                variant="primary"
                onClick={handleBookCall}
              />
            </div>
          </div>

          {/* Right 4-Column Sitemap */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 lg:gap-12">
            {columns.map((col) => (
              <div key={col.heading} className="space-y-4">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#6C7572]">
                  {col.heading}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.to ? (
                        <Link
                          to={link.to}
                          className="text-sm text-[#9BA3A0] hover:text-[#F2F4F3] transition-colors"
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm text-[#6EC1A5] hover:text-[#82D0B6] transition-colors break-all"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6C7572]">
          <p>© {new Date().getFullYear()} AIML Partner Inc. · Bedminster, New Jersey</p>
          <a
            href="mailto:info@aimlpartner.com"
            className="hover:text-[#F2F4F3] transition-colors"
          >
            info@aimlpartner.com
          </a>
        </div>
      </div>
    </footer>
  );
}

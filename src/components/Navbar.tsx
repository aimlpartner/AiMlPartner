import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PillButton } from './ui/PillButton';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownTimerRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLDivElement | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleBookCall = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setServicesOpen(false);

    const el = document.getElementById('intake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact#intake');
    }
  };

  const handleMouseEnter = () => {
    if (dropdownTimerRef.current) clearTimeout(dropdownTimerRef.current);
    setServicesOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimerRef.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const serviceSubLinks = [
    { label: 'Build & Modernize', desc: 'Websites, integrations, MCP, MVPs & AI apps', to: '/services/build-modernize' },
    { label: 'AI & Business Automation', desc: 'Workflows, assistants & $500 Opportunity Audit', to: '/services/ai-automation' },
    { label: 'Brand & Distribution', desc: 'Positioning, founder brand & content engines', to: '/services/brand-distribution' },
    { label: 'Product Launch & Media', desc: 'Intro videos, software demos & animated explainers', to: '/services/product-media' },
  ];

  const featuredSubLinks = [
    { label: 'AI Opportunity Audit — $500', to: '/ai-opportunity-audit' },
    { label: 'Founder-to-Content System', to: '/founder-to-content' },
  ];

  const navItems = [
    { label: 'Work', to: '/work', match: (p: string) => p === '/work' || p === '/products' },
    { label: 'Industries', to: '/industries', match: (p: string) => p === '/industries' },
    { label: 'Pricing', to: '/pricing', match: (p: string) => p === '/pricing' },
    { label: 'About', to: '/about', match: (p: string) => p === '/about' || p === '/about-us' || p === '/team' },
    { label: 'Insights', to: '/blog', match: (p: string) => p.startsWith('/blog') || p === '/insights' },
  ];

  const servicesActive =
    location.pathname.startsWith('/services') ||
    location.pathname === '/ai-opportunity-audit' ||
    location.pathname === '/founder-to-content';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#0D0F12]/92 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-[#0D0F12]/75 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div
          ref={navRef}
          className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 h-[76px] flex items-center justify-between gap-6"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="AIML Partner Home"
          >
            <img
              src="/aimlpartner_logo.png"
              alt="AIML Partner"
              className="h-7 sm:h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Link
                to="/services"
                onClick={() => setServicesOpen(false)}
                className={`relative text-sm transition-colors duration-200 py-1 inline-flex items-center gap-1 ${
                  servicesActive
                    ? 'text-[#F2F4F3] font-medium'
                    : 'text-[#9BA3A0] hover:text-[#F2F4F3] font-normal'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180 text-[#6EC1A5]' : 'opacity-65'}`}
                />
                {servicesActive && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#6EC1A5]" />
                )}
              </Link>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.16, ease: 'easeOut' }}
                    className="absolute top-full left-0 mt-3 w-[340px] rounded-2xl bg-[#13161B] border border-white/[0.08] p-2.5 shadow-2xl z-50"
                  >
                    <div className="space-y-1">
                      {serviceSubLinks.map((sub) => (
                        <Link
                          key={sub.to}
                          to={sub.to}
                          onClick={() => setServicesOpen(false)}
                          className={`block p-3 rounded-xl transition-colors ${
                            location.pathname === sub.to
                              ? 'bg-[#181C22] border border-[#6EC1A5]/30'
                              : 'hover:bg-[#181C22] border border-transparent'
                          }`}
                        >
                          <div className="text-sm font-medium text-[#F2F4F3] flex items-center justify-between">
                            <span>{sub.label}</span>
                            <ArrowRight size={13} className="text-[#6EC1A5]" />
                          </div>
                          <div className="text-xs text-[#9BA3A0] mt-0.5">{sub.desc}</div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-2 pt-2 border-t border-white/[0.06] space-y-1 px-1">
                      <div className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6C7572] px-2 py-1">
                        Featured offers
                      </div>
                      {featuredSubLinks.map((feat) => (
                        <Link
                          key={feat.to}
                          to={feat.to}
                          onClick={() => setServicesOpen(false)}
                          className="flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs text-[#6EC1A5] hover:bg-[#181C22] transition-colors"
                        >
                          <span>{feat.label}</span>
                          <ArrowRight size={12} />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItems.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-sm transition-colors duration-200 py-1 ${
                    active
                      ? 'text-[#F2F4F3] font-medium'
                      : 'text-[#9BA3A0] hover:text-[#F2F4F3] font-normal'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#6EC1A5]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <PillButton
                label="Start a conversation"
                size="sm"
                variant="primary"
                onClick={handleBookCall}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.05] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-x-4 top-[84px] z-50 bg-[#13161B] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-1 lg:hidden shadow-2xl max-h-[82vh] overflow-y-auto"
          >
            {/* Services Accordion */}
            <div className="pb-2 border-b border-white/[0.06]">
              <div className="flex items-center justify-between px-3 py-2.5">
                <Link
                  to="/services"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-[#F2F4F3]"
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  className="p-1 text-[#9BA3A0]"
                  aria-label="Toggle services submenu"
                >
                  <ChevronDown
                    size={16}
                    className={`transition-transform ${mobileServicesOpen ? 'rotate-180 text-[#6EC1A5]' : ''}`}
                  />
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="pl-4 space-y-1 pb-2">
                  {serviceSubLinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.04]"
                    >
                      {sub.label}
                    </Link>
                  ))}
                  {featuredSubLinks.map((feat) => (
                    <Link
                      key={feat.to}
                      to={feat.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm text-[#6EC1A5] hover:bg-white/[0.04]"
                    >
                      {feat.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {[...navItems, { label: 'How We Work', to: '/how-we-work', match: (p: string) => p === '/how-we-work' }, { label: 'Contact', to: '/contact', match: (p: string) => p === '/contact' }].map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-base transition-colors flex items-center justify-between ${
                    active
                      ? 'text-[#F2F4F3] bg-[#181C22] font-medium'
                      : 'text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="w-1.5 h-1.5 rounded-full bg-[#6EC1A5]" />}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-white/[0.06]">
              <PillButton
                label="Start a conversation"
                size="md"
                variant="primary"
                onClick={handleBookCall}
                className="w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

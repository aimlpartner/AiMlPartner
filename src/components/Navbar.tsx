import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { PillButton } from './ui/PillButton';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const handleBookCall = (e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    const el = document.getElementById('intake');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#intake');
    }
  };

  const navItems = [
    { label: 'Services', to: '/services', match: (p: string) => p.startsWith('/services') },
    { label: 'Work', to: '/work', match: (p: string) => p === '/work' || p === '/products' },
    { label: 'About', to: '/about', match: (p: string) => p === '/about' || p === '/about-us' || p === '/team' },
    { label: 'Pricing', to: '/pricing', match: (p: string) => p === '/pricing' },
    { label: 'Blog', to: '/blog', match: (p: string) => p.startsWith('/blog') },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          isScrolled
            ? 'bg-[#0D0F12]/90 backdrop-blur-md border-b border-white/[0.06]'
            : 'bg-[#0D0F12]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 h-[76px] flex items-center justify-between gap-6">
          {/* Logo in natural sage/forest colors */}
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

          {/* Calm 5-link Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Main navigation">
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

          {/* Primary CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <PillButton
                label="Book a call"
                size="sm"
                variant="primary"
                onClick={handleBookCall}
              />
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-[#9BA3A0] hover:text-[#F2F4F3] hover:bg-white/[0.05] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="fixed inset-x-4 top-[84px] z-50 bg-[#13161B] border border-white/[0.08] rounded-2xl p-6 flex flex-col gap-1 md:hidden shadow-2xl"
          >
            {navItems.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-3 rounded-xl text-base transition-colors flex items-center justify-between ${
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
                label="Book a call"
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

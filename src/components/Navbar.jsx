import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Crown } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolioData';

export default function Navbar({ activeSection, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0908]/90 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-[0_10px_35px_rgba(0,0,0,0.75)]'
            : 'bg-gradient-to-b from-[#0A0908]/95 via-[#0A0908]/60 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Royal Monogram Brand */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('hero');
            }}
            className="group flex items-center gap-3 shrink-0"
          >
            <div className="w-10 h-10 rounded-full border border-[#D4AF37]/50 bg-[#14110D] flex items-center justify-center shadow-[0_0_18px_rgba(212,175,55,0.18)] group-hover:border-[#F3E5AB] transition-colors">
              <span className="font-blackletter text-2xl text-[#D4AF37] leading-none pt-0.5">
                S
              </span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="font-royal text-sm tracking-[0.22em] text-[#F3E5AB] leading-none">
                SURIYA
              </p>
              <p className="font-cinzel text-[9px] tracking-[0.3em] text-[#C0C5CE]/80 uppercase mt-1">
                Royal Decree
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Royal Navigation" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative px-3.5 py-2 font-cinzel text-xs tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[#F3E5AB]'
                      : 'text-[#C0C5CE]/80 hover:text-[#F4ECD8]'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="text-[9px] text-[#D4AF37]/75 font-serif-body italic">
                      {item.folio}.
                    </span>
                    {item.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeRoyalNav"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-[#D4AF37]/10 border border-[#D4AF37]/40 shadow-[0_0_20px_rgba(212,175,55,0.12)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Quick CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contact');
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#D4AF37]/50 bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 font-cinzel text-[11px] tracking-[0.2em] uppercase text-[#F3E5AB] transition-all"
            >
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Summon</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close Royal Menu' : 'Open Royal Menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2.5 rounded-sm border border-[#D4AF37]/40 bg-[#14110D]/90 text-[#F3E5AB] hover:border-[#F3E5AB] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Gilded Reading Progress Bar */}
        <div className="h-[2px] w-full bg-[#D4AF37]/10">
          <div
            className="h-full bg-gradient-to-r from-[#8A6518] via-[#F3E5AB] to-[#D4AF37] transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      {/* Mobile & Tablet Illuminated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-40 lg:hidden bg-[#0A0908]/97 backdrop-blur-xl parchment-overlay pt-24 pb-10 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              <p className="font-cinzel text-[11px] tracking-[0.35em] uppercase text-[#D4AF37] text-center mb-6">
                Table of Royal Folios
              </p>
              <nav aria-label="Mobile Royal Navigation" className="space-y-3 max-w-md mx-auto">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.id);
                      }}
                      className={`flex items-center justify-between px-5 py-4 rounded-sm border transition-all ${
                        isActive
                          ? 'border-[#D4AF37] bg-[#D4AF37]/12 text-[#F3E5AB]'
                          : 'border-[#D4AF37]/25 bg-[#14110D]/75 text-[#F4ECD8]/90 hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-cinzel text-xs text-[#D4AF37] w-6">
                          {item.folio}.
                        </span>
                        <span className="font-royal text-base tracking-[0.14em] uppercase">
                          {item.label}
                        </span>
                      </span>
                      <span className="h-2 w-2 rotate-45 border border-[#D4AF37] bg-[#D4AF37]/30" />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="text-center pt-8 border-t border-[#D4AF37]/20 max-w-md mx-auto w-full">
              <p className="font-serif-body italic text-[#D6C8AA] text-base">
                &ldquo;Sealed in Craft, Engineered for the Future.&rdquo;
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

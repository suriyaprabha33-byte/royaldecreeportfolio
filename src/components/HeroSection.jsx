import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowDownRight, Mail, Sparkles } from 'lucide-react';
import { HERO_DATA } from '../data/portfolioData';
import { CornerFiligree, RoyalDivider, RoyalWaxSeal } from './RoyalOrnaments';

export default function HeroSection({ onNavigate, onReplaySeal }) {
  const heroRef = useRef(null);
  const [imgStatus, setImgStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.to('.hero-halo-orbit', {
        rotation: 360,
        duration: 50,
        repeat: -1,
        ease: 'none',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen pt-28 pb-20 md:pt-32 md:pb-24 flex items-center overflow-hidden"
    >
      {/* Ambient Radial Royal Backlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_35%,rgba(212,175,55,0.13),transparent_52%),radial-gradient(circle_at_78%_65%,rgba(192,197,206,0.06),transparent_45%)]"
      />

      {/* Outer Manuscript Frame */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="relative royal-manuscript-card rounded-sm p-6 sm:p-10 lg:p-14 overflow-hidden">
          {/* Ornate Corner Filigrees */}
          <CornerFiligree position="top-left" className="absolute top-3 left-3 w-11 h-11 sm:w-14 sm:h-14" />
          <CornerFiligree position="top-right" className="absolute top-3 right-3 w-11 h-11 sm:w-14 sm:h-14" />
          <CornerFiligree position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11 sm:w-14 sm:h-14" />
          <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11 sm:w-14 sm:h-14" />

          {/* Top Decree Header Strip */}
          <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 pb-5 mb-8 lg:mb-12">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-cinzel text-[10px] sm:text-xs tracking-[0.3em] uppercase text-[#D4AF37]">
                {HERO_DATA.decreeNumber}
              </span>
            </div>
            <span className="font-mono-meta text-[11px] tracking-[0.2em] text-[#C0C5CE]/80">
              FOLIO I • PROCLAMATION
            </span>
          </div>

          {/* Main Grid: Portrait on Left, Royal Typography on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Gilded Royal Portrait Medallion */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <motion.div
                whileHover={{ rotateY: 5, rotateX: -3, scale: 1.015 }}
                transition={{ type: 'spring', stiffness: 220, damping: 20 }}
                style={{ perspective: 1000 }}
                className="hero-stagger relative w-64 sm:w-76 md:w-80 aspect-[3/4] flex items-center justify-center"
              >
                {/* Rotating Golden Astrolabe Ring */}
                <svg
                  viewBox="0 0 360 360"
                  aria-hidden="true"
                  className="hero-halo-orbit pointer-events-none absolute -inset-7 w-[calc(100%+3.5rem)] h-[calc(100%+3.5rem)] opacity-35"
                >
                  <circle
                    cx="180"
                    cy="180"
                    r="168"
                    fill="none"
                    stroke="#D4AF37"
                    strokeWidth="0.8"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="180"
                    cy="180"
                    r="150"
                    fill="none"
                    stroke="#C0C5CE"
                    strokeWidth="0.6"
                    strokeDasharray="1 10"
                  />
                </svg>

                {/* Gilded Royal Portrait Plaque */}
                <div className="relative w-full h-full rounded-md p-2.5 bg-gradient-to-b from-[#F3E5AB]/60 via-[#D4AF37]/40 to-[#6B4F15]/50 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                  <div className="relative w-full h-full rounded-sm overflow-hidden bg-[#12100E] border border-[#D4AF37]/45">
                    {imgStatus === 'loading' && (
                      <div className="absolute inset-0 animate-pulse bg-gradient-to-b from-[#1F1A14] to-[#0E0C0A]" />
                    )}

                    {imgStatus !== 'error' ? (
                      <img
                        src={HERO_DATA.portraitSrc}
                        alt="Suriya — Future-Focused Developer"
                        onLoad={() => setImgStatus('loaded')}
                        onError={() => setImgStatus('error')}
                        className={`w-full h-full object-cover object-top transition-opacity duration-700 ${
                          imgStatus === 'loaded' ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#1D1812] to-[#0A0908]">
                        <span className="font-blackletter text-8xl text-[#D4AF37]">S</span>
                        <span className="font-cinzel text-xs tracking-[0.28em] uppercase text-[#C0C5CE] mt-3">
                          Suriya • FDE
                        </span>
                      </div>
                    )}

                    {/* Subtle editorial vignette */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908]/80 via-transparent to-[#D4AF37]/10" />
                  </div>
                </div>

                {/* Overlapping Royal Wax Seal */}
                <div className="absolute -bottom-5 -right-3 sm:-right-5 z-20">
                  <RoyalWaxSeal
                    size={96}
                    variant="crimson"
                    monogram="S"
                    interactive
                    onClick={onReplaySeal}
                    title="Click to replay the royal seal animation"
                  />
                </div>
              </motion.div>

              <p className="hero-stagger mt-8 font-cinzel text-[11px] tracking-[0.24em] uppercase text-[#C0C5CE]/85 text-center">
                {HERO_DATA.portraitCaption}
              </p>
            </div>

            {/* Right Column: Monumental Royal Decree Typography */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div className="hero-stagger inline-flex items-center gap-3 px-4 py-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 mb-5">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span className="font-cinzel text-[11px] tracking-[0.28em] uppercase text-[#F3E5AB]">
                  {HERO_DATA.subtitle}
                </span>
              </div>

              <h1 className="hero-stagger font-royal text-5xl sm:text-7xl xl:text-8xl font-black tracking-[0.12em] leading-[1.02] mb-4">
                <span className="font-blackletter text-[#D4AF37] font-normal text-6xl sm:text-8xl xl:text-9xl mr-1 drop-shadow-[0_4px_20px_rgba(212,175,55,0.35)]">
                  S
                </span>
                <span className="text-gold-foil animate-foil-shimmer">URIYA</span>
              </h1>

              <div className="hero-stagger flex items-center justify-center lg:justify-start gap-4 my-5">
                <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37] lg:from-[#D4AF37] lg:to-transparent" />
                <span className="font-cinzel text-xs tracking-[0.35em] uppercase text-[#C0C5CE]">
                  Architect of Digital Experiences
                </span>
                <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>

              <p className="hero-stagger font-serif-body text-xl sm:text-2xl lg:text-[1.65rem] text-[#F4ECD8]/95 leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-9">
                {HERO_DATA.description}
              </p>

              {/* Two Primary Royal CTA Buttons */}
              <div className="hero-stagger flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5">
                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('creations')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-sm bg-gradient-to-r from-[#AA822C] via-[#E5C76B] to-[#C99E32] text-[#140F07] font-cinzel text-xs sm:text-sm font-bold tracking-[0.22em] uppercase shadow-[0_12px_32px_rgba(212,175,55,0.28)] hover:shadow-[0_16px_40px_rgba(243,229,171,0.4)] transition-shadow cursor-pointer"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-sm border border-[#C0C5CE]/45 bg-[#15120E]/90 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 text-[#F4ECD8] font-cinzel text-xs sm:text-sm font-semibold tracking-[0.22em] uppercase transition-all cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37]" />
                  <span>Contact Me</span>
                </motion.button>
              </div>

              {/* Subtle Interactive Hint */}
              <div className="hero-stagger mt-10 pt-6 border-t border-[#D4AF37]/20 flex flex-wrap items-center justify-center lg:justify-between gap-4 text-xs font-cinzel tracking-[0.2em] uppercase text-[#C0C5CE]/75">
                <span>Royal Archive • Est. MMXXVI</span>
                <button
                  type="button"
                  onClick={onReplaySeal}
                  className="text-[#D4AF37] hover:text-[#F3E5AB] transition-colors cursor-pointer"
                >
                  ↻ Replay Wax Seal Opening
                </button>
              </div>
            </div>
          </div>

          <RoyalDivider className="mt-10 hidden sm:flex" label="Scroll to Unfurl Manuscript" />
        </div>
      </div>
    </section>
  );
}

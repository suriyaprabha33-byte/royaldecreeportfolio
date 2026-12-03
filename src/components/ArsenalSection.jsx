import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Crown,
  Sparkles,
  Compass,
  Feather,
  Server,
  Database,
  Cpu,
  Shield,
  Gem,
} from 'lucide-react';
import { ARSENAL_CATEGORIES, SKILLS_DATA } from '../data/portfolioData';
import { CornerFiligree, SectionHeader } from './RoyalOrnaments';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  Crown,
  Sparkles,
  Compass,
  Feather,
  Server,
  Database,
  Cpu,
  Shield,
  Gem,
};

export default function ArsenalSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const sectionRef = useRef(null);

  const filteredSkills =
    selectedCategory === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.arsenal-header-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="arsenal" ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="arsenal-header-reveal">
          <SectionHeader
            folio="Folio III • Royal Arsenal"
            blackletterAccent="A"
            title="rsenal of Craft"
            subtitle="Forged instruments, frameworks, and architectural disciplines wielded to build resilient modern software."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by discipline"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12"
        >
          {ARSENAL_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category.id)}
                className={`relative px-5 py-2.5 rounded-sm font-cinzel text-xs tracking-[0.2em] uppercase transition-colors cursor-pointer border ${
                  isActive
                    ? 'text-[#140F07] border-[#F3E5AB]'
                    : 'text-[#C0C5CE] border-[#D4AF37]/25 bg-[#13110E]/85 hover:border-[#D4AF37]/60 hover:text-[#F4ECD8]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeArsenalTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 bg-gradient-to-r from-[#B68D2C] via-[#F3E5AB] to-[#D4AF37] rounded-sm"
                  />
                )}
                <span className="relative z-10 font-semibold">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => {
              const Icon = ICON_MAP[skill.ornament] || Crown;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  whileHover={{ y: -4 }}
                  className="group relative royal-manuscript-card rounded-sm p-6 sm:p-7 flex flex-col justify-between hover:border-[#D4AF37]/60 transition-colors"
                >
                  <CornerFiligree
                    position="top-right"
                    className="absolute top-2 right-2 w-7 h-7 opacity-35 group-hover:opacity-85 transition-opacity"
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-11 h-11 rounded-sm border border-[#D4AF37]/40 bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37]/20 transition-colors">
                        <Icon className="w-5 h-5 text-[#D4AF37]" />
                      </div>
                      <span className="px-2.5 py-1 rounded-sm border border-[#C0C5CE]/25 bg-[#1B1814] font-cinzel text-[10px] tracking-[0.22em] uppercase text-silver-foil">
                        {skill.rank}
                      </span>
                    </div>

                    <h3 className="font-royal text-lg sm:text-xl text-[#F3E5AB] mb-2.5">
                      {skill.name}
                    </h3>

                    <p className="font-serif-body text-base sm:text-[1.08rem] text-[#D6C8AA] leading-relaxed mb-6">
                      {skill.description}
                    </p>
                  </div>

                  {/* Engraved Mastery Bar */}
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-cinzel tracking-[0.2em] uppercase mb-2">
                      <span className="text-[#C0C5CE]/80">Mastery</span>
                      <span className="text-[#D4AF37] font-mono-meta">{skill.mastery}%</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-[#241E17] overflow-hidden border border-[#D4AF37]/20">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.mastery}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#8A6518] via-[#D4AF37] to-[#F3E5AB]"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Feather, Compass, Flame, Eye } from 'lucide-react';
import { STORY_CHAPTERS } from '../data/portfolioData';
import { CornerFiligree, SectionHeader } from './RoyalOrnaments';

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_ICONS = [Feather, Compass, Flame, Eye];

export default function AboutSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          folio="Folio II • My Story"
          blackletterAccent="M"
          title="y Story"
          subtitle="A chronicle of curiosity, disciplined engineering, and the pursuit of timeless digital craftsmanship."
        />

        {/* Illuminated Parchment Proclamation Banner */}
        <div className="story-card relative royal-manuscript-ivory rounded-sm p-7 sm:p-10 mb-10 max-w-5xl mx-auto">
          <CornerFiligree position="top-left" className="absolute top-2.5 left-2.5 w-10 h-10 opacity-75" />
          <CornerFiligree position="top-right" className="absolute top-2.5 right-2.5 w-10 h-10 opacity-75" />
          <CornerFiligree position="bottom-left" className="absolute bottom-2.5 left-2.5 w-10 h-10 opacity-75" />
          <CornerFiligree position="bottom-right" className="absolute bottom-2.5 right-2.5 w-10 h-10 opacity-75" />

          <div className="text-center max-w-3xl mx-auto">
            <p className="font-cinzel text-[11px] tracking-[0.34em] uppercase text-[#7C5916] mb-3">
              Illuminated Manuscript • Preamble
            </p>
            <p className="font-serif-body text-xl sm:text-2xl md:text-[1.6rem] text-[#1D150C] leading-relaxed font-medium">
              &ldquo;Technology reaches its highest nobility when engineered with empathy, sculpted with precision, and built to illuminate the future.&rdquo;
            </p>
            <p className="font-cinzel text-xs tracking-[0.26em] uppercase text-[#6B4F15] mt-4">
              — Suriya, Future-Focused Developer
            </p>
          </div>
        </div>

        {/* 4 Manuscript Chapters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {STORY_CHAPTERS.map((chapter, index) => {
            const Icon = CHAPTER_ICONS[index % CHAPTER_ICONS.length];
            return (
              <article
                key={chapter.id}
                className="story-card group relative royal-manuscript-card rounded-sm p-7 sm:p-9 transition-all duration-500 hover:border-[#D4AF37]/60"
              >
                <CornerFiligree
                  position="top-left"
                  className="absolute top-2.5 left-2.5 w-8 h-8 opacity-45 group-hover:opacity-90 transition-opacity"
                />
                <CornerFiligree
                  position="bottom-right"
                  className="absolute bottom-2.5 right-2.5 w-8 h-8 opacity-45 group-hover:opacity-90 transition-opacity"
                />

                <div className="flex items-center justify-between gap-4 border-b border-[#D4AF37]/20 pb-4 mb-5">
                  <div>
                    <span className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#D4AF37]">
                      {chapter.folio}
                    </span>
                    <h3 className="font-royal text-xl sm:text-2xl text-[#F3E5AB] mt-1">
                      {chapter.title}
                    </h3>
                  </div>
                  <div className="w-11 h-11 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 flex items-center justify-center shrink-0 group-hover:bg-[#D4AF37]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#D4AF37]" />
                  </div>
                </div>

                <p className="drop-cap font-serif-body text-lg sm:text-[1.18rem] text-[#F4ECD8]/90 leading-[1.78]">
                  {chapter.content}
                </p>

                <div className="mt-6 pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between">
                  <span className="font-cinzel text-[10px] tracking-[0.26em] uppercase text-[#C0C5CE]/80">
                    {chapter.sigil}
                  </span>
                  <span className="font-mono-meta text-[11px] text-[#D4AF37]/80">
                    0{index + 1} / 04
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

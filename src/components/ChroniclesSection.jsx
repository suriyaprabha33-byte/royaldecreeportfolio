import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Bookmark, Check } from 'lucide-react';
import { CHRONICLES_DATA } from '../data/portfolioData';
import { CornerFiligree, SectionHeader } from './RoyalOrnaments';

gsap.registerPlugin(ScrollTrigger);

export default function ChroniclesSection() {
  const sectionRef = useRef(null);
  const spineRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 68%',
              end: 'bottom 78%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.chronicle-entry', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="chronicles" ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          folio="Folio V • Royal Chronicles"
          blackletterAccent="C"
          title="hronicles of Growth"
          subtitle="Milestones inscribed across time—documenting the evolution of an engineer devoted to purpose and precision."
        />

        <div className="relative">
          {/* Background Spine Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-[#D4AF37]/20"
          />
          {/* Animated Golden Scroll Spine */}
          <div
            ref={spineRef}
            aria-hidden="true"
            className="origin-top absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#F3E5AB] via-[#D4AF37] to-[#8A6518]"
          />

          <div className="space-y-12 md:space-y-16">
            {CHRONICLES_DATA.map((entry, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={entry.id}
                  className={`chronicle-entry relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Heraldic Timeline Node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 md:left-1/2 top-7 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 w-10 h-10 rounded-full border-2 border-[#D4AF37] bg-[#0E0C0A] flex items-center justify-center shadow-[0_0_24px_rgba(212,175,55,0.45)]"
                  >
                    <Bookmark className="w-4 h-4 text-[#F3E5AB]" />
                  </div>

                  {/* Chronicle Card */}
                  <div
                    className={`w-full md:w-[calc(50%-2.75rem)] pl-14 md:pl-0 ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <article className="group relative royal-manuscript-card rounded-sm p-6 sm:p-8 hover:border-[#D4AF37]/60 transition-colors">
                      <CornerFiligree
                        position="top-left"
                        className="absolute top-2.5 left-2.5 w-7 h-7 opacity-40 group-hover:opacity-90 transition-opacity"
                      />
                      <CornerFiligree
                        position="bottom-right"
                        className="absolute bottom-2.5 right-2.5 w-7 h-7 opacity-40 group-hover:opacity-90 transition-opacity"
                      />

                      <span className="inline-block px-3 py-1 rounded-sm border border-[#D4AF37]/35 bg-[#D4AF37]/10 font-mono-meta text-[11px] tracking-[0.18em] text-[#F3E5AB] mb-3">
                        {entry.era}
                      </span>

                      <h3 className="font-royal text-xl sm:text-2xl text-[#F4ECD8] mb-1">
                        {entry.title}
                      </h3>
                      <p className="font-cinzel text-xs tracking-[0.2em] uppercase text-[#D4AF37] mb-4">
                        {entry.realm}
                      </p>

                      <p className="font-serif-body text-lg text-[#D6C8AA] leading-relaxed mb-5">
                        {entry.description}
                      </p>

                      <ul className="space-y-2 border-t border-[#D4AF37]/15 pt-4">
                        {entry.achievements.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 font-serif-body text-base text-[#F4ECD8]/90"
                          >
                            <Check className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

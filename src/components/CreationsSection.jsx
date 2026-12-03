import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ExternalLink,
  Github,
  X,
  CheckCircle2,
  Sparkles,
  ScrollText,
} from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { CornerFiligree, RoyalDivider, SectionHeader } from './RoyalOrnaments';

gsap.registerPlugin(ScrollTrigger);

function TiltProjectCard({ project, index, onInspect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  const [imgState, setImgState] = useState('loading');

  const handleMouseMove = (e) => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * 11;
    const rotateX = (0.5 - py) * 11;
    setTilt({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
  };

  return (
    <div style={{ perspective: 1200 }} className="project-card-reveal h-full">
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rotateX,
          rotateY: tilt.rotateY,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.6 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="group relative royal-manuscript-card rounded-sm overflow-hidden h-full flex flex-col justify-between transition-colors duration-300 hover:border-[#D4AF37]/70"
      >
        {/* Specular Golden Glare Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(243, 229, 171, 0.14), transparent 55%)`,
          }}
        />

        <div>
          {/* Project Artwork Frame */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E0C0A] border-b border-[#D4AF37]/30">
            {imgState === 'loading' && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#1F1A14] to-[#0B0907]" />
            )}

            {imgState !== 'error' ? (
              <img
                src={project.image}
                alt={project.title}
                onLoad={() => setImgState('loaded')}
                onError={() => setImgState('error')}
                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
                  imgState === 'loaded' ? 'opacity-100' : 'opacity-0'
                }`}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-[#13100C]">
                <ScrollText className="w-10 h-10 text-[#D4AF37] mb-2" />
                <span className="font-royal text-lg text-[#F3E5AB]">{project.title}</span>
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0908] via-transparent to-[#0A0908]/35" />

            {/* Top Badges */}
            <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-10">
              <span className="px-3 py-1 rounded-sm bg-[#0A0908]/85 backdrop-blur-sm border border-[#D4AF37]/45 font-cinzel text-[10px] tracking-[0.24em] uppercase text-[#F3E5AB]">
                {project.folio}
              </span>
              <span className="px-2.5 py-1 rounded-sm bg-[#0A0908]/85 backdrop-blur-sm border border-[#C0C5CE]/30 font-mono-meta text-[11px] text-[#C0C5CE]">
                {project.year}
              </span>
            </div>
          </div>

          {/* Card Content */}
          <div className="relative p-6 sm:p-7">
            <CornerFiligree
              position="top-right"
              className="absolute top-2.5 right-2.5 w-7 h-7 opacity-40 group-hover:opacity-90 transition-opacity"
            />

            <p className="font-cinzel text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] mb-1.5">
              {project.subtitle}
            </p>
            <h3 className="font-royal text-2xl text-[#F4ECD8] group-hover:text-[#F3E5AB] transition-colors mb-3">
              {project.title}
            </h3>
            <p className="font-serif-body text-base sm:text-[1.08rem] text-[#D6C8AA] leading-relaxed mb-5">
              {project.shortDescription}
            </p>

            {/* Technology Stack Pills */}
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-sm border border-[#D4AF37]/25 bg-[#18140F] font-mono-meta text-[11px] text-[#E6D9BC]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Actions Footer */}
        <div className="relative z-30 px-6 sm:px-7 pb-6 sm:pb-7 pt-4 border-t border-[#D4AF37]/15 flex items-center gap-3">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm bg-gradient-to-r from-[#A47E28] via-[#E5C76B] to-[#C89D32] text-[#140F07] font-cinzel text-xs font-bold tracking-[0.18em] uppercase hover:brightness-105 transition-all cursor-pointer"
          >
            <span>View Project</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>

          {project.hasGithub && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} on GitHub`}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-sm border border-[#C0C5CE]/40 bg-[#14110D] hover:border-[#D4AF37] hover:text-[#F3E5AB] text-[#E5E7EB] font-cinzel text-xs tracking-[0.16em] uppercase transition-colors"
            >
              <Github className="w-4 h-4 text-[#D4AF37]" />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export default function CreationsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.project-card-reveal', {
        y: 38,
        opacity: 0,
        duration: 0.85,
        stagger: 0.16,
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

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section id="creations" ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          folio="Folio IV • Royal Creations"
          blackletterAccent="R"
          title="oyal Creations"
          subtitle="Selected works engineered to solve tangible problems—blending structural clarity with elevated aesthetic execution."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <TiltProjectCard
              key={project.id}
              project={project}
              index={index}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Royal Project Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#050403]/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dossier-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl royal-manuscript-card rounded-sm overflow-hidden my-auto max-h-[90vh] overflow-y-auto"
            >
              <CornerFiligree position="top-left" className="absolute top-3 left-3 w-10 h-10 z-20" />
              <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3 w-10 h-10 z-20" />

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Royal Project Dossier"
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full border border-[#D4AF37]/50 bg-[#0A0908]/90 text-[#F3E5AB] hover:bg-[#D4AF37] hover:text-[#0A0908] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-56 sm:h-72 w-full overflow-hidden border-b border-[#D4AF37]/30">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B09] via-[#0D0B09]/30 to-transparent" />
                <div className="absolute bottom-5 left-6 right-16">
                  <span className="font-cinzel text-xs tracking-[0.28em] uppercase text-[#D4AF37]">
                    {selectedProject.folio} • {selectedProject.year}
                  </span>
                  <h3 id="dossier-title" className="font-royal text-3xl sm:text-4xl text-[#F3E5AB] mt-1">
                    {selectedProject.title}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-9 space-y-6">
                <div>
                  <p className="font-cinzel text-xs tracking-[0.22em] uppercase text-[#C0C5CE] mb-2">
                    {selectedProject.subtitle}
                  </p>
                  <p className="font-serif-body text-lg sm:text-xl text-[#F4ECD8]/95 leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                <RoyalDivider />

                <div>
                  <h4 className="font-cinzel text-xs tracking-[0.26em] uppercase text-[#D4AF37] mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    <span>Architectural Highlights</span>
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-serif-body text-lg text-[#E6D9BC]"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-sm border border-[#D4AF37]/30 bg-[#17130E]">
                  <p className="font-cinzel text-[10px] tracking-[0.25em] uppercase text-[#D4AF37] mb-1">
                    Decree Impact
                  </p>
                  <p className="font-serif-body italic text-lg text-[#F4ECD8]">
                    {selectedProject.impact}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-sm border border-[#D4AF37]/30 bg-[#14110D] font-mono-meta text-xs text-[#F3E5AB]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedProject.hasGithub && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3 rounded-sm bg-gradient-to-r from-[#A47E28] via-[#E5C76B] to-[#C89D32] text-[#140F07] font-cinzel text-xs font-bold tracking-[0.2em] uppercase"
                    >
                      <Github className="w-4 h-4" />
                      <span>Inspect on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

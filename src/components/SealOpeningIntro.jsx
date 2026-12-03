import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RoyalWaxSeal } from './RoyalOrnaments';

export default function SealOpeningIntro({ isOpen, onComplete }) {
  const [phase, setPhase] = useState('sealed'); // 'sealed' | 'cracking' | 'parting'

  useEffect(() => {
    if (!isOpen) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    setPhase('sealed');
    const crackTimer = setTimeout(() => setPhase('cracking'), 650);
    const partTimer = setTimeout(() => setPhase('parting'), 1250);
    const doneTimer = setTimeout(() => onComplete(), 2100);

    return () => {
      clearTimeout(crackTimer);
      clearTimeout(partTimer);
      clearTimeout(doneTimer);
    };
  }, [isOpen, onComplete]);

  const handleManualUnseal = () => {
    if (phase === 'parting') return;
    setPhase('cracking');
    setTimeout(() => setPhase('parting'), 280);
    setTimeout(() => onComplete(), 950);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="royal-seal-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Decree Unsealing"
        >
          {/* Left Parchment / Obsidian Curtain */}
          <motion.div
            animate={
              phase === 'parting'
                ? { x: '-102%' }
                : { x: '0%' }
            }
            transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 left-0 w-1/2 bg-[#090807] border-r border-[#D4AF37]/40 parchment-overlay"
          >
            <div className="absolute inset-y-8 right-3 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/45 to-transparent" />
          </motion.div>

          {/* Right Parchment / Obsidian Curtain */}
          <motion.div
            animate={
              phase === 'parting'
                ? { x: '102%' }
                : { x: '0%' }
            }
            transition={{ duration: 0.85, ease: [0.77, 0, 0.175, 1] }}
            className="absolute inset-y-0 right-0 w-1/2 bg-[#090807] border-l border-[#D4AF37]/40 parchment-overlay"
          >
            <div className="absolute inset-y-8 left-3 w-px bg-gradient-to-b from-transparent via-[#D4AF37]/45 to-transparent" />
          </motion.div>

          {/* Center Wax Seal & Decree Emblem */}
          <motion.div
            animate={
              phase === 'parting'
                ? { scale: 1.35, opacity: 0 }
                : phase === 'cracking'
                  ? { scale: 1.08, opacity: 1 }
                  : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center text-center px-6"
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-cinzel text-[11px] sm:text-xs tracking-[0.4em] uppercase text-[#D4AF37] mb-6"
            >
              By Royal Decree • Folio MMXXVI
            </motion.p>

            {/* Glowing halo behind wax seal */}
            <div className="relative flex items-center justify-center">
              <motion.div
                animate={{
                  scale: phase === 'cracking' ? [1, 1.45] : [1, 1.12, 1],
                  opacity: phase === 'cracking' ? [0.6, 0] : [0.25, 0.5, 0.25],
                }}
                transition={{
                  duration: phase === 'cracking' ? 0.6 : 2.4,
                  repeat: phase === 'cracking' ? 0 : Infinity,
                }}
                className="absolute w-44 h-44 rounded-full bg-radial from-[#D4AF37]/30 via-[#991B1B]/15 to-transparent blur-md pointer-events-none"
              />

              <RoyalWaxSeal
                size={136}
                variant="crimson"
                monogram="S"
                interactive
                onClick={handleManualUnseal}
              />
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="mt-6 font-blackletter text-3xl sm:text-4xl text-[#F3E5AB] tracking-wider"
            >
              Unsealing the Archive
            </motion.h2>

            <button
              type="button"
              onClick={handleManualUnseal}
              className="mt-5 font-cinzel text-[11px] tracking-[0.28em] uppercase text-[#C0C5CE] hover:text-[#F3E5AB] transition-colors border-b border-[#D4AF37]/30 pb-1 cursor-pointer"
            >
              Break Seal Now
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

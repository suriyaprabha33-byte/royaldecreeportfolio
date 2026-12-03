import React from 'react';
import { ArrowUp, Github, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { RoyalDivider } from './RoyalOrnaments';

export default function Footer({ onNavigate }) {
  return (
    <footer className="relative border-t border-[#D4AF37]/25 bg-[#070605] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center space-y-6">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 rounded-full border border-[#D4AF37]/50 bg-[#14110D] flex items-center justify-center mb-3 shadow-[0_0_24px_rgba(212,175,55,0.2)]">
            <span className="font-blackletter text-3xl text-[#D4AF37] leading-none pt-0.5">
              S
            </span>
          </div>
          <p className="font-royal text-lg tracking-[0.25em] text-[#F3E5AB]">
            SURIYA • ROYAL DECREE
          </p>
          <p className="font-serif-body italic text-base text-[#D6C8AA] mt-1">
            Future-Focused Developer — Crafted with React, Tailwind CSS, GSAP &amp; Framer Motion
          </p>
        </div>

        <RoyalDivider />

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-cinzel tracking-[0.2em] uppercase text-[#C0C5CE]">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="inline-flex items-center gap-2 hover:text-[#F3E5AB] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{CONTACT_INFO.email}</span>
          </a>

          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#F3E5AB] transition-colors"
          >
            <Github className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{CONTACT_INFO.githubHandle}</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#F3E5AB] transition-colors cursor-pointer"
          >
            <span>Return to Archive</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="font-mono-meta text-[11px] text-[#8E95A2]/75">
          &copy; {new Date().getFullYear()} SURIYA. ALL RIGHTS RESERVED BY ROYAL ARCHIVE.
        </p>
      </div>
    </footer>
  );
}

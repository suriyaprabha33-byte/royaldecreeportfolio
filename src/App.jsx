import React, { useCallback, useEffect, useState } from 'react';
import { NAV_ITEMS } from './data/portfolioData';
import SealOpeningIntro from './components/SealOpeningIntro';
import GoldParticles from './components/GoldParticles';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ArsenalSection from './components/ArsenalSection';
import CreationsSection from './components/CreationsSection';
import ChroniclesSection from './components/ChroniclesSection';
import SummonSection from './components/SummonSection';
import Footer from './components/Footer';

export default function App() {
  const [introOpen, setIntroOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleNavigate = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(id);
    }
  }, []);

  const handleCompleteIntro = useCallback(() => {
    setIntroOpen(false);
  }, []);

  const handleReplaySeal = useCallback(() => {
    setIntroOpen(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0A0908] text-[#F4ECD8] parchment-overlay">
      <CustomCursor />
      <GoldParticles />
      <SealOpeningIntro isOpen={introOpen} onComplete={handleCompleteIntro} />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-20">
        <HeroSection onNavigate={handleNavigate} onReplaySeal={handleReplaySeal} />
        <AboutSection />
        <ArsenalSection />
        <CreationsSection />
        <ChroniclesSection />
        <SummonSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

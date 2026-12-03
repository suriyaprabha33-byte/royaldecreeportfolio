import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Mail,
  Github,
  Copy,
  Check,
  Send,
  AlertCircle,
  Loader2,
  MapPin,
  ExternalLink,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { CornerFiligree, RoyalDivider, RoyalWaxSeal, SectionHeader } from './RoyalOrnaments';

gsap.registerPlugin(ScrollTrigger);

export default function SummonSection() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'sealing' | 'sent'
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.summon-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.9,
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Kindly inscribe your name or title.';
    if (!formData.email.trim()) {
      nextErrors.email = 'A return courier address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Specify the purpose of your decree.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Your missive must contain at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sealing');
    setTimeout(() => {
      setStatus('sent');
    }, 950);
  };

  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    formData.subject || 'Royal Summons — Collaboration Inquiry'
  )}&body=${encodeURIComponent(
    `From: ${formData.name || 'Visitor'} (${formData.email || ''})\n\n${formData.message || ''}`
  )}`;

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          folio="Folio VI • Summon Me"
          blackletterAccent="S"
          title="ummon the Architect"
          subtitle="Should your realm seek a Future-Focused Developer for visionary products, collaborations, or counsel—dispatch your sealed missive below."
        />

        {/* Royal Invitation Letter Container */}
        <div className="summon-reveal relative royal-manuscript-card rounded-sm p-6 sm:p-10 lg:p-12 overflow-hidden">
          <CornerFiligree position="top-left" className="absolute top-3 left-3 w-11 h-11" />
          <CornerFiligree position="top-right" className="absolute top-3 right-3 w-11 h-11" />
          <CornerFiligree position="bottom-left" className="absolute bottom-3 left-3 w-11 h-11" />
          <CornerFiligree position="bottom-right" className="absolute bottom-3 right-3 w-11 h-11" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Royal Invitation Letter */}
            <div className="lg:col-span-5 royal-manuscript-ivory rounded-sm p-7 sm:p-8 relative">
              <div className="flex items-center justify-between border-b border-[#7C5916]/30 pb-4 mb-6">
                <div>
                  <p className="font-cinzel text-[10px] tracking-[0.3em] uppercase text-[#7C5916]">
                    Royal Invitation
                  </p>
                  <h3 className="font-royal text-2xl text-[#1D150C] mt-1">
                    Court of Suriya
                  </h3>
                </div>
                <RoyalWaxSeal size={64} variant="gold" monogram="S" />
              </div>

              <p className="drop-cap font-serif-body text-lg text-[#241A0E] leading-relaxed mb-6">
                By royal privilege, the gates of this archive remain open to ambitious founders, engineering teams, and fellow builders crafting tomorrow’s web.
              </p>

              <div className="space-y-4 border-t border-[#7C5916]/25 pt-5">
                {/* Email Card */}
                <div className="p-3.5 rounded-sm bg-[#F8F1DE]/70 border border-[#8A6518]/35">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase text-[#6B4F15] flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5" />
                      Royal Post (Email)
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 font-cinzel text-[10px] tracking-[0.16em] uppercase text-[#5A3F0B] hover:text-[#1D150C] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-800" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-mono-meta text-xs sm:text-sm text-[#1D150C] hover:underline break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                {/* GitHub Card */}
                <a
                  href={CONTACT_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-3.5 rounded-sm bg-[#F8F1DE]/70 border border-[#8A6518]/35 hover:border-[#6B4F15] transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-cinzel text-[10px] tracking-[0.22em] uppercase text-[#6B4F15] flex items-center gap-1.5">
                      <Github className="w-3.5 h-3.5" />
                      Royal Repository
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#6B4F15] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                  <span className="font-mono-meta text-xs sm:text-sm text-[#1D150C] break-all">
                    {CONTACT_INFO.github}
                  </span>
                </a>

                <div className="flex items-center gap-2 text-[#4A3511] pt-1">
                  <MapPin className="w-4 h-4 text-[#7C5916] shrink-0" />
                  <span className="font-serif-body italic text-base">
                    {CONTACT_INFO.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Royal Missive Form */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="sent-state"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 px-6 text-center border border-[#D4AF37]/35 rounded-sm bg-[#120F0B]/90"
                  >
                    <motion.div
                      initial={{ scale: 1.5, rotate: -14, opacity: 0 }}
                      animate={{ scale: 1, rotate: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="inline-block mb-5"
                    >
                      <RoyalWaxSeal size={98} variant="gold" monogram="S" />
                    </motion.div>

                    <h3 className="font-royal text-2xl sm:text-3xl text-[#F3E5AB] mb-3">
                      Missive Sealed &amp; Recorded
                    </h3>
                    <p className="font-serif-body text-lg text-[#D6C8AA] max-w-md mx-auto leading-relaxed mb-7">
                      Thank you, <span className="text-[#F4ECD8] font-semibold">{formData.name}</span>. Your royal summons has been prepared. You may also transmit it directly via your mail courier below.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-gradient-to-r from-[#A47E28] via-[#E5C76B] to-[#C89D32] text-[#140F07] font-cinzel text-xs font-bold tracking-[0.2em] uppercase"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Mail Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ name: '', email: '', subject: '', message: '' });
                          setStatus('idle');
                        }}
                        className="px-6 py-3 rounded-sm border border-[#D4AF37]/40 text-[#F3E5AB] font-cinzel text-xs tracking-[0.2em] uppercase hover:bg-[#D4AF37]/10 cursor-pointer"
                      >
                        Compose Another
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form-state"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="summon-name"
                          className="block font-cinzel text-[11px] tracking-[0.22em] uppercase text-[#D4AF37] mb-2"
                        >
                          Your Name or Title
                        </label>
                        <input
                          id="summon-name"
                          type="text"
                          value={formData.name}
                          onChange={handleChange('name')}
                          placeholder="e.g., Lady Eleanor / Lead Architect"
                          className="w-full px-4 py-3 rounded-sm bg-[#120F0B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] focus:outline-none font-serif-body text-lg text-[#F4ECD8] placeholder:text-[#C0C5CE]/40 transition-colors"
                        />
                        {errors.name && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-serif-body">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="summon-email"
                          className="block font-cinzel text-[11px] tracking-[0.22em] uppercase text-[#D4AF37] mb-2"
                        >
                          Courier Email
                        </label>
                        <input
                          id="summon-email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange('email')}
                          placeholder="you@domain.com"
                          className="w-full px-4 py-3 rounded-sm bg-[#120F0B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] focus:outline-none font-serif-body text-lg text-[#F4ECD8] placeholder:text-[#C0C5CE]/40 transition-colors"
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-serif-body">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="summon-subject"
                        className="block font-cinzel text-[11px] tracking-[0.22em] uppercase text-[#D4AF37] mb-2"
                      >
                        Subject of Decree
                      </label>
                      <input
                        id="summon-subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleChange('subject')}
                        placeholder="Project Commission, Engineering Role, or Collaboration"
                        className="w-full px-4 py-3 rounded-sm bg-[#120F0B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] focus:outline-none font-serif-body text-lg text-[#F4ECD8] placeholder:text-[#C0C5CE]/40 transition-colors"
                      />
                      {errors.subject && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-serif-body">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="summon-message"
                        className="block font-cinzel text-[11px] tracking-[0.22em] uppercase text-[#D4AF37] mb-2"
                      >
                        Your Royal Missive
                      </label>
                      <textarea
                        id="summon-message"
                        rows={5}
                        value={formData.message}
                        onChange={handleChange('message')}
                        placeholder="Inscribe your vision, timeline, or invitation here..."
                        className="w-full px-4 py-3 rounded-sm bg-[#120F0B] border border-[#D4AF37]/30 focus:border-[#F3E5AB] focus:outline-none font-serif-body text-lg text-[#F4ECD8] placeholder:text-[#C0C5CE]/40 transition-colors resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400 font-serif-body">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <RoyalDivider className="py-1" />

                    {/* Golden Wax-Seal-Inspired Send Button */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="font-serif-body italic text-sm text-[#C0C5CE]/80">
                        Stamping the seal prepares and validates your royal dispatch.
                      </p>

                      <motion.button
                        type="submit"
                        disabled={status === 'sealing'}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        className="group relative inline-flex items-center gap-3.5 pl-3 pr-7 py-2.5 rounded-full gold-wax-seal-surface text-[#221604] border border-[#FFF4C7]/70 cursor-pointer disabled:opacity-75"
                      >
                        <span className="w-10 h-10 rounded-full bg-[#2B1D06]/90 border border-[#F3E5AB]/60 flex items-center justify-center text-[#F3E5AB] shrink-0">
                          {status === 'sealing' ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <span className="font-blackletter text-xl leading-none">S</span>
                          )}
                        </span>
                        <span className="font-cinzel text-xs sm:text-sm font-extrabold tracking-[0.2em] uppercase">
                          {status === 'sealing' ? 'Sealing Decree...' : 'Seal & Send Missive'}
                        </span>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

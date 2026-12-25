import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight, Compass } from 'lucide-react';
import { HeroScene, HeroFallback } from '../3d/HeroScene';
import { SceneViewport } from '../3d/SceneViewport';
import confetti from 'canvas-confetti';

interface HeroSectionProps {
  onOpenSurprise: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSurprise }) => {
  const [teddyMessage, setTeddyMessage] = useState<string | null>(null);

  const handleTeddyClick = () => {
    confetti({
      particleCount: 28,
      spread: 65,
      origin: { y: 0.5 },
      colors: ['#E07A5F', '#F2A679', '#84A98C', '#F9D5BD'],
    });

    const messages = [
      'Bear mail: Hope this makes your cheeks warm up with a smile 🧸🧡',
      'Official cuddle pass activated — valid anytime you want! ☁️',
      'You are allowed to take life super slowly today. 🍵',
      'Sending you golden-hour peace and a forehead kiss ✨',
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    setTeddyMessage(randomMsg);

    setTimeout(() => {
      setTeddyMessage(null);
    }, 3800);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FCF7F0] via-[#FDEEE1] to-[#EEF4F0]"
    >
      {/* Warm organic ambient shapes */}
      <div className="absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-[#F9D5BD]/45 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -left-16 w-[420px] h-[420px] rounded-full bg-[#CADBC8]/45 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#E07A5F]/10 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Arched 3D Teddy Frame (Flipped Layout!) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-2 lg:order-1 relative flex items-center justify-center"
          >
            <div className="absolute inset-2 rounded-t-[180px] rounded-b-[40px] bg-gradient-to-tr from-[#F2A679]/35 via-[#CADBC8]/30 to-[#FCF7F0]/70 blur-2xl pointer-events-none" />

            <div className="w-full relative z-10 glass-panel rounded-t-[170px] rounded-b-[36px] p-3 border-2 border-[#F2A679]/45 shadow-2xl overflow-hidden">
              <SceneViewport
                fallback={<HeroFallback onClick={handleTeddyClick} />}
                className="w-full min-h-[360px] sm:min-h-[450px] md:min-h-[510px]"
              >
                <HeroScene onTeddyClick={handleTeddyClick} />
              </SceneViewport>

              {/* Soft status pill */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#FFFDF8]/90 backdrop-blur-md border border-[#E07A5F]/25 text-[11px] font-semibold text-[#2D2422] shadow-sm flex items-center gap-1.5 whitespace-nowrap">
                <Heart size={12} className="text-[#E07A5F] fill-[#E07A5F] animate-pulse" />
                <span>Keeping a warm hug ready for you</span>
              </div>

              {/* Toast when clicking teddy */}
              {teddyMessage && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute top-12 left-5 right-5 p-3.5 rounded-2xl bg-[#FFFDF8]/95 border border-[#E07A5F]/60 shadow-lg text-center text-xs sm:text-sm font-semibold text-[#2D2422] z-20"
                >
                  {teddyMessage}
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Right Column: Editorial Headline & Actions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-1 lg:order-2 text-center lg:text-left space-y-6"
          >
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#E6EFE8]/90 border border-[#84A98C]/40 shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#5F8467] animate-ping" />
              <span className="text-xs sm:text-sm font-semibold text-[#2D2422] tracking-wide">
                A Fresh Little Hideaway • Made Again With Care 🍃
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-serif font-bold text-[#2D2422] leading-[1.1] tracking-tight">
              Take a soft breath,{' '}
              <span className="italic text-[#C85F45] font-normal">
                sweet soul.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg md:text-xl text-[#2D2422]/78 leading-relaxed font-sans max-w-xl mx-auto lg:mx-0">
              I rebuilt this cozy corner from scratch just so I could send you a fresh reminder: whenever the day feels heavy or loud, you always have a warm place right here to slow down and smile.
            </p>

            {/* Quick comfort chips */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span className="px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/80 border border-[#F2A679]/40 text-xs font-semibold text-[#2D2422]/80">
                ☕ Zero pressure zone
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/80 border border-[#84A98C]/40 text-xs font-semibold text-[#2D2422]/80">
                🧣 Blanket mode welcome
              </span>
              <span className="px-3.5 py-1.5 rounded-full bg-[#FFFDF8]/80 border border-[#E07A5F]/30 text-xs font-semibold text-[#2D2422]/80">
                🧡 Extra hugs stocked
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <button
                onClick={onOpenSurprise}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2.5 group"
              >
                <span>Read My New Note</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#world"
                className="w-full sm:w-auto px-7 py-4 rounded-full glass-panel text-[#2D2422] font-semibold text-sm sm:text-base hover:bg-[#FFFDF8] transition-all flex items-center justify-center gap-2 border border-[#84A98C]/40"
              >
                <Compass size={17} className="text-[#5F8467]" />
                <span>Explore Hug Haven</span>
              </a>
            </div>

            {/* Micro note */}
            <p className="text-xs text-[#2D2422]/60 flex items-center justify-center lg:justify-start gap-1.5 pt-1">
              <Sparkles size={13} className="text-[#E07A5F]" />
              <span>Psst — tap the teddy inside the arch for a little note!</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

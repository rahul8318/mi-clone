import React from 'react';
import { motion } from 'framer-motion';
import { Moon, ArrowUp } from 'lucide-react';
import { NightSkyScene, NightSkyFallback } from '../3d/NightSkyScene';
import { SceneViewport } from '../3d/SceneViewport';

export const FinalSection: React.FC = () => {
  const handleReplay = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="final"
      className="relative min-h-screen py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#132129] via-[#1B2E38] to-[#0E181E] text-[#FCF7F0] overflow-hidden flex items-center justify-center"
    >
      {/* 3D Night Sky */}
      <div className="absolute inset-0 z-0">
        <SceneViewport fallback={<NightSkyFallback />} className="w-full h-full">
          <NightSkyScene />
        </SceneViewport>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-[#0E181E] via-[#132129]/45 to-transparent pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10 text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#F9D5BD]/30 shadow-lg"
        >
          <Moon size={15} className="text-[#F9D5BD]" />
          <span className="text-xs sm:text-sm font-semibold text-[#F9D5BD] tracking-wide">
            Before You Put Your Phone Down 🌙
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-[#FCF7F0] tracking-tight text-glow"
        >
          Rest Easy Tonight,{' '}
          <span className="italic font-normal text-[#F2A679]">Okay?</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 22 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="glass-panel-dark rounded-[32px] p-8 sm:p-12 md:p-14 border border-[#F9D5BD]/25 shadow-2xl space-y-6 max-w-3xl mx-auto"
        >
          <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-[#F9D5BD] leading-relaxed">
            "Rough days fade, energy comes back, and you never have to carry the whole evening all by yourself."
          </p>

          <div className="w-16 h-0.5 bg-[#E07A5F]/60 mx-auto" />

          <p className="text-base sm:text-lg text-[#FCF7F0]/88 leading-relaxed font-sans">
            Whenever you feel like sending this page open again, it'll be right here waiting — same warmth, same gentle reminder, zero pressure.
          </p>

          <p className="text-2xl sm:text-3xl font-handwriting text-[#CADBC8] font-bold pt-2 leading-snug">
            "Drink some water, pull the blanket up to your chin, and let yourself drift off gently."
          </p>

          <p className="text-2xl sm:text-3xl font-serif font-bold text-[#F2A679] pt-2">
            Sending you all my warmth. 🧡
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="pt-4"
        >
          <button
            onClick={handleReplay}
            className="px-8 py-4 rounded-full bg-[#F2A679] hover:bg-[#E07A5F] text-[#1B1514] hover:text-[#FFFDF8] font-bold text-base shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-flex items-center gap-2.5 group"
          >
            <ArrowUp size={18} className="group-hover:-translate-y-1 transition-transform" />
            <span>Back To The Beginning</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

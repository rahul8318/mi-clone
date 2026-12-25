import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X, Droplets, Utensils } from 'lucide-react';
import confetti from 'canvas-confetti';

interface SurpriseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReopen: () => void;
}

export const SurpriseModal: React.FC<SurpriseModalProps> = ({ isOpen, onClose, onReopen }) => {
  if (!isOpen) return null;

  const handleCelebrate = () => {
    confetti({
      particleCount: 60,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#E07A5F', '#F2A679', '#84A98C', '#FCF7F0'],
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#132129]/75 backdrop-blur-lg">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        <motion.div
          initial={{ scale: 0.86, opacity: 0, y: 28 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.86, opacity: 0, y: 28 }}
          transition={{ type: 'spring', damping: 22, stiffness: 280 }}
          className="relative w-full max-w-xl paper-surface rounded-[34px] p-6 sm:p-10 shadow-2xl border-2 border-[#F2A679]/60 overflow-hidden z-10 max-h-[92vh] overflow-y-auto"
        >
          <div className="absolute -top-20 -left-20 w-56 h-56 rounded-full bg-[#F9D5BD]/40 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full bg-[#CADBC8]/40 blur-3xl pointer-events-none" />

          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#2D2422]/10 hover:bg-[#2D2422]/20 text-[#2D2422] flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
          >
            <X size={19} />
          </button>

          <div className="text-center relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FBE4DD] border border-[#E07A5F]/25 shadow-sm mb-4 text-3xl">
              🎁
            </div>

            <span className="text-xs font-bold tracking-widest uppercase text-[#5F8467] block mb-1">
              Ribbon Untied
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#2D2422] mb-6">
              A Fresh Little Promise
            </h2>

            <div className="bg-[#FFFDF8] p-6 sm:p-8 rounded-3xl border border-[#E07A5F]/25 shadow-inner mb-6 space-y-4 text-left">
              <p className="text-base sm:text-lg text-[#C85F45] leading-relaxed font-serif italic text-center">
                "If I could pack one thing inside this box, it would be an instant calm button for every heavy hour."
              </p>

              <div className="w-12 h-0.5 bg-[#84A98C]/50 mx-auto my-3" />

              <p className="text-sm sm:text-base text-[#2D2422]/88 leading-relaxed font-sans">
                Please promise you'll go softly on yourself today. Grab something warm to drink, eat something that genuinely makes you happy, and let yourself rest without guilt.
              </p>

              <p className="text-sm sm:text-base text-[#2D2422] font-semibold leading-relaxed font-sans">
                You're never a bother when you need a little extra care — not today, not ever. 🧡
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 mb-7">
              <div className="p-3 rounded-2xl bg-[#E6EFE8]/70 border border-[#84A98C]/35 flex flex-col items-center text-center">
                <Droplets size={20} className="text-[#5F8467] mb-1" />
                <span className="text-xs font-bold text-[#2D2422]">Warm Sips</span>
                <span className="text-[10px] text-[#2D2422]/65">Water or tea</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FDEEE1] border border-[#F2A679]/45 flex flex-col items-center text-center">
                <Utensils size={20} className="text-[#C85F45] mb-1" />
                <span className="text-xs font-bold text-[#2D2422]">Real Food</span>
                <span className="text-[10px] text-[#2D2422]/65">Whatever you crave</span>
              </div>
              <div className="p-3 rounded-2xl bg-[#FBE4DD] border border-[#E07A5F]/35 flex flex-col items-center text-center">
                <Heart size={20} className="text-[#E07A5F] fill-[#E07A5F] mb-1" />
                <span className="text-xs font-bold text-[#2D2422]">Slow Rest</span>
                <span className="text-[10px] text-[#2D2422]/65">Zero rush today</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  handleCelebrate();
                  onClose();
                }}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-sm shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart size={17} className="fill-[#FFFDF8] text-[#FFFDF8]" />
                Promise Kept 🧡
              </button>

              <button
                onClick={() => {
                  onReopen();
                  onClose();
                }}
                className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-[#EEF4F0] hover:bg-[#D8E6DC] border border-[#84A98C]/40 text-[#2D2422] font-semibold text-sm transition-colors"
              >
                Wrap It Again
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, Sparkles, Check, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

export type ComfortOptionType = 'hug' | 'chocolate' | 'appreciation' | 'music' | 'letter' | 'rest' | null;

interface ComfortModalProps {
  selectedOption: ComfortOptionType;
  onClose: () => void;
  onTriggerAudio?: () => void;
}

export const ComfortModal: React.FC<ComfortModalProps> = ({
  selectedOption,
  onClose,
  onTriggerAudio,
}) => {
  const [eatenChocolates, setEatenChocolates] = useState<number[]>([]);
  const [extraHugs, setExtraHugs] = useState<number>(1);
  const [hugGiven, setHugGiven] = useState<boolean>(false);

  if (!selectedOption) return null;

  const handleEatChocolate = (index: number) => {
    if (!eatenChocolates.includes(index)) {
      setEatenChocolates([...eatenChocolates, index]);
      confetti({
        particleCount: 22,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#B56E4A', '#F2A679', '#E07A5F', '#FCF7F0'],
      });
    }
  };

  const handleSendExtraHug = () => {
    setExtraHugs((prev) => prev + 1);
    setHugGiven(true);
    confetti({
      particleCount: 35,
      spread: 65,
      colors: ['#E07A5F', '#F2A679', '#84A98C', '#FCF7F0'],
    });
    setTimeout(() => setHugGiven(false), 2000);
  };

  const chocolatesList = [
    { name: 'Honey Caramel', icon: '🍯', note: 'Golden & sweet for tired afternoons' },
    { name: 'Dark Espresso', icon: '🍫', note: 'Deep cocoa wrapped in cozy warmth' },
    { name: 'Cinnamon Cream', icon: '🍪', note: 'Feels like a freshly baked hug' },
    { name: 'Toasted Almond', icon: '🌰', note: 'Gentle crunch, calm mood boost' },
    { name: 'Vanilla Sea Salt', icon: '✨', note: 'A balanced bite of quiet bliss' },
    { name: 'Warm Mocha Bite', icon: '☕', note: 'Saved specifically for you' },
  ];

  const appreciationPoints = [
    "You bring warmth into rooms without even trying — just by showing up as yourself.",
    "Even when you feel low-energy or messy, you're still someone I genuinely look forward to talking to.",
    "Your honesty and gentle heart are rare. Please never forget to be gentle with yourself too.",
    "I admire how softly you care about the little details that most people rush right past.",
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#132129]/65 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0"
        />

        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.88, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-lg paper-surface rounded-[32px] p-6 sm:p-8 shadow-2xl border-2 border-[#F2A679]/55 overflow-hidden z-10 max-h-[90vh] overflow-y-auto"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#2D2422]/10 hover:bg-[#2D2422]/20 text-[#2D2422] flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
          >
            <X size={19} />
          </button>

          {selectedOption === 'hug' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#FBE4DD] flex items-center justify-center text-3xl animate-bounce">
                🧸
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#C85F45] mb-1 block">
                Warm Hug Dispenser
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-3">
                A Giant Squeeze
              </h3>
              <p className="text-[#2D2422]/85 text-base sm:text-lg leading-relaxed mb-5 font-medium">
                "Pause for five seconds. Drop your shoulders, breathe out slowly, and pretend I'm right there wrapping you up in a warm hug."
              </p>

              <div className="p-4 rounded-2xl bg-[#EEF4F0] border border-[#84A98C]/35 mb-6 shadow-sm">
                <p className="text-sm text-[#2D2422]/80 italic">
                  "Wrap your arms around yourself and give a real squeeze — that one officially counts from me."
                </p>
              </div>

              <button
                onClick={handleSendExtraHug}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-sm shadow-md hover:shadow-lg transition-all hover:scale-105 active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <Heart size={17} className="fill-[#FFFDF8] text-[#FFFDF8]" />
                {hugGiven ? 'Extra Hug Sent! 🧡' : `Add Another Squeeze (${extraHugs})`}
              </button>
            </div>
          )}

          {selectedOption === 'chocolate' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#F9E8DA] flex items-center justify-center text-3xl">
                🍫
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#9B5C3A] mb-1 block">
                Midnight Snack Box
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-3">
                Pick Your Treat
              </h3>
              <p className="text-[#2D2422]/80 text-sm sm:text-base leading-relaxed mb-4">
                "If I could hand over a whole bakery box right now, you'd get first pick of every single piece."
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-5">
                {chocolatesList.map((choc, i) => {
                  const isEaten = eatenChocolates.includes(i);
                  return (
                    <button
                      key={i}
                      onClick={() => handleEatChocolate(i)}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        isEaten
                          ? 'bg-[#F5ECE0]/50 border-dashed border-[#E07A5F]/30 opacity-60'
                          : 'bg-[#FFFDF8] border-[#F2A679]/50 shadow-sm hover:scale-105 hover:border-[#E07A5F]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xl">{isEaten ? '✨' : choc.icon}</span>
                        {isEaten && <Check size={14} className="text-[#5F8467]" />}
                      </div>
                      <p className="text-xs font-bold text-[#2D2422] truncate">{choc.name}</p>
                      <p className="text-[10px] text-[#2D2422]/65 line-clamp-2">{choc.note}</p>
                    </button>
                  );
                })}
              </div>

              <div className="text-xs text-[#2D2422]/80 bg-[#E6EFE8] p-2.5 rounded-xl border border-[#84A98C]/35">
                {eatenChocolates.length === chocolatesList.length
                  ? "Box cleared! Next time I owe you the real chocolate version too 🧡"
                  : `You've picked ${eatenChocolates.length} of ${chocolatesList.length} cozy bites.`}
              </div>
            </div>
          )}

          {selectedOption === 'appreciation' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#E6EFE8] flex items-center justify-center text-3xl">
                🌻
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#5F8467] mb-1 block">
                Quiet Truths
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-4">
                Honest Reminders
              </h3>
              <p className="text-lg sm:text-xl font-handwriting text-[#2D2422] leading-relaxed mb-5 bg-[#FDEEE1] p-4 rounded-2xl border border-[#F2A679]/40">
                "Even on your quietest, lowest-energy days, you're still really easy to appreciate."
              </p>

              <div className="space-y-2.5 text-left mb-6">
                {appreciationPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#FFFDF8] border border-[#84A98C]/30"
                  >
                    <Sparkles size={16} className="text-[#E07A5F] shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-[#2D2422]/88">{point}</p>
                  </div>
                ))}
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#5F8467] hover:bg-[#4B6B52] text-[#FFFDF8] font-bold text-sm shadow hover:scale-[1.02] transition-all"
              >
                Okay, I'll Remember That 🧡
              </button>
            </div>
          )}

          {selectedOption === 'music' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#E6EFE8] flex items-center justify-center text-3xl">
                🎧
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#5F8467] mb-1 block">
                Gentle Ambience
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-3">
                Soft Lullaby Chimes
              </h3>
              <p className="text-[#2D2422]/80 text-sm sm:text-base mb-5">
                Light, warm chimes built right into this page to help the room feel calmer.
              </p>

              <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#84A98C]/35 mb-5 text-left space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h4 className="text-sm font-bold text-[#2D2422]">Evening Chime Loop</h4>
                    <p className="text-xs text-[#2D2422]/65">Soft pentatonic tones</p>
                  </div>
                  <button
                    onClick={onTriggerAudio}
                    className="px-4 py-2 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] text-xs font-bold shadow transition-transform hover:scale-105 active:scale-95 shrink-0"
                  >
                    Play / Pause
                  </button>
                </div>
                <div className="border-t border-[#E07A5F]/15 pt-3">
                  <p className="text-xs text-[#2D2422]/75">
                    Tip: Dim the screen, lean back against your pillow, and breathe slowly for a couple minutes.
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#EEF4F0] border border-[#84A98C]/40 text-[#2D2422] font-semibold text-sm hover:bg-[#D8E6DC] transition-colors"
              >
                Back To Treat Jar
              </button>
            </div>
          )}

          {selectedOption === 'letter' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#FBE4DD] flex items-center justify-center text-3xl">
                💌
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#C85F45] mb-1 block">
                Pocket Keepsake
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-3">
                A Short Note For You
              </h3>

              <div className="p-5 rounded-2xl bg-[#FDEEE1]/70 border border-[#E07A5F]/30 shadow-inner text-left font-handwriting text-xl sm:text-2xl text-[#2D2422] leading-relaxed mb-6">
                "Hey you,
                <br /><br />
                I really hope today treats you gently. If anything hurts or feels overwhelming, you don't have to act tough. Rest, snack, drink warm water, and know someone is quietly rooting for you right now.
                <br /><br />
                Always warmly yours 🧡"
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-sm shadow hover:scale-[1.02] transition-all"
              >
                Tuck This Note Away
              </button>
            </div>
          )}

          {selectedOption === 'rest' && (
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#F5ECE0] flex items-center justify-center text-3xl">
                🛌
              </div>
              <span className="text-xs font-bold tracking-wider uppercase text-[#5F8467] mb-1 block">
                Signed & Approved
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#2D2422] mb-3">
                Official Day-Off Pass
              </h3>

              <div className="p-6 rounded-2xl bg-[#FFFDF8] border-2 border-dashed border-[#84A98C]/60 mb-6 relative shadow-sm">
                <div className="absolute -top-3 right-4 px-3 py-0.5 rounded-full bg-[#5F8467] text-[#FFFDF8] text-[10px] font-bold uppercase tracking-wider">
                  Valid Today
                </div>

                <div className="flex items-center justify-center gap-2 mb-2 text-[#2D2422]">
                  <ShieldCheck size={22} className="text-[#5F8467]" />
                  <h4 className="font-serif font-bold text-lg">Zero-Guilt Rest Permit</h4>
                </div>

                <p className="text-sm sm:text-base font-medium text-[#2D2422]/88 mb-4">
                  "The bearer of this pass is excused from productivity, rushing, and pretending to have endless energy."
                </p>

                <div className="inline-block px-4 py-1.5 rounded-lg border-2 border-[#C85F45] text-[#C85F45] font-bold text-xs uppercase tracking-widest -rotate-2 shadow-sm">
                  ✓ APPROVED WITH WARMTH
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#5F8467] hover:bg-[#4B6B52] text-[#FFFDF8] font-bold text-sm shadow hover:scale-[1.02] transition-all"
              >
                Entering Blanket Mode Now ☁️
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

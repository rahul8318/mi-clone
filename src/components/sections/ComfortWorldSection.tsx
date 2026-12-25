import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Sun } from 'lucide-react';
import { ComfortWorldScene, ComfortWorldHandle, ComfortWorldFallback } from '../3d/ComfortWorldScene';
import { SceneViewport } from '../3d/SceneViewport';
import confetti from 'canvas-confetti';

export const ComfortWorldSection: React.FC = () => {
  const sceneRef = useRef<ComfortWorldHandle | null>(null);
  const hugBannerTimeoutRef = useRef<number | null>(null);
  const [hugMessageActive, setHugMessageActive] = useState<boolean>(false);
  const [interactiveToast, setInteractiveToast] = useState<string | null>(null);

  const showHugCelebration = useCallback(() => {
    setHugMessageActive(true);

    confetti({
      particleCount: 55,
      spread: 85,
      origin: { y: 0.65 },
      colors: ['#E07A5F', '#F2A679', '#84A98C', '#F9D5BD', '#FCF7F0'],
    });

    if (hugBannerTimeoutRef.current) {
      clearTimeout(hugBannerTimeoutRef.current);
    }
    hugBannerTimeoutRef.current = window.setTimeout(() => {
      setHugMessageActive(false);
    }, 6500);
  }, []);

  const handleVirtualHugClick = () => {
    sceneRef.current?.triggerVirtualHug();
    showHugCelebration();
  };

  const handleObjectClick = useCallback((type: string) => {
    if (type === 'teddy') {
      showHugCelebration();
    } else if (type === 'flower') {
      setInteractiveToast('🌼 A warm petal floated down just to say: take it easy today.');
      setTimeout(() => setInteractiveToast(null), 2700);
    } else if (type === 'butterfly') {
      setInteractiveToast('🦋 Butterfly note: You are doing way better than you think!');
      setTimeout(() => setInteractiveToast(null), 2700);
    }
  }, [showHugCelebration]);

  return (
    <section
      id="world"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#FDEEE1] via-[#FCF7F0] to-[#EEF4F0] overflow-hidden"
    >
      <div className="absolute top-1/4 -left-24 w-96 h-96 rounded-full bg-[#F9D5BD]/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-24 w-96 h-96 rounded-full bg-[#CADBC8]/40 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Split Header with Interactive Guide Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E6EFE8] border border-[#84A98C]/40">
              <Sun size={14} className="text-[#5F8467]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F8467]">
                Interactive 3D Sanctuary
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D2422] tracking-tight">
              Your Little <span className="italic font-normal text-[#C85F45]">Hug Haven</span> 🧸
            </h2>
          </div>

          <div className="space-y-3 lg:text-right max-w-md">
            <p className="text-sm sm:text-base text-[#2D2422]/75 font-sans leading-relaxed">
              Guide the glowing heart with your cursor and tap anything floating inside — everything here answers back gently.
            </p>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <span className="px-3 py-1 rounded-full bg-[#FFFDF8]/90 border border-[#E07A5F]/25 text-xs font-semibold text-[#2D2422]/80">
                🧸 Tap Bear
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FFFDF8]/90 border border-[#F2A679]/35 text-xs font-semibold text-[#2D2422]/80">
                🌼 Tap Flowers
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FFFDF8]/90 border border-[#84A98C]/35 text-xs font-semibold text-[#2D2422]/80">
                🦋 Tap Butterflies
              </span>
            </div>
          </div>
        </div>

        {/* 3D World Container */}
        <div className="relative glass-panel rounded-[36px] p-3 sm:p-4 border-2 border-[#F2A679]/40 shadow-2xl overflow-hidden">
          {/* Virtual Hug Button overlay at bottom */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-xs sm:max-w-sm px-4">
            <button
              onClick={handleVirtualHugClick}
              className="w-full py-4 px-6 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-base shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2.5 border-2 border-[#FFFDF8]/60 group"
            >
              <Heart size={19} className="fill-[#FFFDF8] text-[#FFFDF8] group-hover:scale-125 transition-transform" />
              <span>Wrap Me In A Hug 🤗</span>
            </button>
          </div>

          {/* Interactive Object Toast */}
          <AnimatePresence>
            {interactiveToast && (
              <motion.div
                initial={{ opacity: 0, y: -18, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 0.92 }}
                className="absolute top-6 left-1/2 -translate-x-1/2 z-20 px-5 py-2.5 rounded-full bg-[#FFFDF8]/95 border border-[#E07A5F]/40 shadow-lg text-xs sm:text-sm font-semibold text-[#2D2422] flex items-center gap-2 max-w-[90%]"
              >
                <Sparkles size={15} className="text-[#E07A5F] shrink-0" />
                <span>{interactiveToast}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Hug Activated Card */}
          <AnimatePresence>
            {hugMessageActive && (
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 28 }}
                transition={{ type: 'spring', damping: 22 }}
                className="absolute inset-x-4 top-6 sm:top-10 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-30 max-w-md p-6 rounded-3xl bg-[#FFFDF8]/95 backdrop-blur-md border-2 border-[#E07A5F]/50 shadow-2xl text-center"
              >
                <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#FBE4DD] flex items-center justify-center text-3xl">
                  🤗
                </div>
                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#2D2422] mb-2">
                  Big Warm Squeeze Delivered
                </h3>
                <p className="text-base font-serif italic text-[#2D2422]/90 leading-relaxed mb-3">
                  "Drop your shoulders, unclench your jaw, and imagine me holding you tight until the whole room feels peaceful."
                </p>
                <p className="text-xs text-[#5F8467] font-semibold">
                  Zero hurry • Unlimited refills • Always yours
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* WebGL Scene */}
          <SceneViewport
            fallback={<ComfortWorldFallback onHugClick={handleVirtualHugClick} />}
            className="w-full min-h-[400px] sm:min-h-[500px] md:min-h-[580px]"
          >
            <ComfortWorldScene
              ref={sceneRef}
              onHugTriggered={showHugCelebration}
              onObjectClicked={handleObjectClick}
            />
          </SceneViewport>
        </div>
      </div>
    </section>
  );
};

import React, { useState, useRef, useCallback } from 'react';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { GiftBoxScene, GiftBoxHandle, GiftBoxFallback } from '../3d/GiftBoxScene';
import { SceneViewport } from '../3d/SceneViewport';
import { SurpriseModal } from '../modals/SurpriseModal';

export const SurpriseSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const giftBoxHandleRef = useRef<GiftBoxHandle | null>(null);

  const handleBoxOpen = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleManualOpenClick = () => {
    if (giftBoxHandleRef.current) {
      giftBoxHandleRef.current.open();
    } else {
      setIsModalOpen(true);
    }
  };

  const handleReopen = () => {
    if (giftBoxHandleRef.current) {
      giftBoxHandleRef.current.reset();
      setTimeout(() => {
        giftBoxHandleRef.current?.open();
      }, 300);
    }
  };

  return (
    <section
      id="surprise"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#FDEEE1] via-[#FCF7F0] to-[#EEF4F0] overflow-hidden"
    >
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-[#F9D5BD]/40 via-[#CADBC8]/30 to-[#E07A5F]/15 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Side-by-side 2-Column Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6EFE8] border border-[#84A98C]/40">
              <Gift size={14} className="text-[#5F8467]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F8467]">
                Wrapped In Warm Satin
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D2422] tracking-tight leading-tight">
              I saved one more{' '}
              <span className="italic font-normal text-[#C85F45]">little gift</span> for you 🎁
            </h2>

            <p className="text-base sm:text-lg text-[#2D2422]/78 font-sans leading-relaxed">
              No wrapping paper to clean up — just untie the cream ribbon on the 3D box (or tap the button below) to open a fresh little promise.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center lg:items-start gap-3">
              <button
                onClick={handleManualOpenClick}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] font-bold text-base shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.03] active:scale-95 inline-flex items-center justify-center gap-2.5"
              >
                <Heart size={18} className="fill-[#FFFDF8] text-[#FFFDF8]" />
                <span>Untie The Ribbon</span>
              </button>
            </div>

            <p className="text-xs text-[#2D2422]/60 flex items-center justify-center lg:justify-start gap-1.5">
              <Sparkles size={13} className="text-[#E07A5F]" />
              <span>You can tap directly on the 3D gift box too!</span>
            </p>
          </div>

          {/* Right 3D Box Stage */}
          <div className="lg:col-span-7">
            <div className="relative glass-panel rounded-[36px] p-4 sm:p-6 border-2 border-[#84A98C]/35 shadow-2xl overflow-hidden">
              <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 px-4 py-1.5 rounded-full bg-[#FFFDF8]/90 backdrop-blur-sm border border-[#E07A5F]/25 text-xs font-semibold text-[#2D2422] shadow-sm flex items-center gap-1.5 pointer-events-none whitespace-nowrap">
                <Sparkles size={13} className="text-[#E07A5F]" />
                <span>Click the gift box to pop the lid!</span>
              </div>

              <SceneViewport
                fallback={<GiftBoxFallback onClick={handleBoxOpen} />}
                className="w-full min-h-[340px] sm:min-h-[420px] md:min-h-[460px]"
              >
                <GiftBoxScene ref={giftBoxHandleRef} onBoxOpen={handleBoxOpen} />
              </SceneViewport>
            </div>
          </div>
        </div>
      </div>

      <SurpriseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReopen={handleReopen}
      />
    </section>
  );
};

import React from 'react';
import { Sun } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0E181E] text-[#FCF7F0]/80 py-12 px-4 border-t border-[#F9D5BD]/15 text-center select-none relative z-10">
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5">
          <Sun size={14} className="text-[#F2A679]" />
          <span className="text-xs tracking-wider uppercase font-semibold text-[#F9D5BD]">
            Warmth & Quiet Magic
          </span>
        </div>

        <p className="text-base sm:text-lg font-serif italic text-[#FCF7F0]/90 max-w-lg mx-auto">
          "Rebuilt with a fresh look and the very same soft spot for you."
        </p>

        <p className="text-xs text-[#FCF7F0]/50 font-sans">
          Slow down, sip something warm, and be extra kind to yourself tonight. 🧡
        </p>
      </div>
    </footer>
  );
};

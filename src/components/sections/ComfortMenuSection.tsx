import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { ComfortModal, ComfortOptionType } from '../modals/ComfortModal';

interface ComfortMenuSectionProps {
  onTriggerAudio?: () => void;
}

export const ComfortMenuSection: React.FC<ComfortMenuSectionProps> = ({ onTriggerAudio }) => {
  const [selectedOption, setSelectedOption] = useState<ComfortOptionType>(null);

  const menuItems = [
    {
      id: 'hug' as ComfortOptionType,
      code: '01',
      title: 'A Giant Squeeze',
      icon: '🧸',
      tagline: 'Warm & Unhurried',
      preview: 'One click to borrow the tightest, calmest bear hug whenever your mind feels noisy.',
      badgeClass: 'bg-[#FBE4DD] text-[#C85F45]',
      accentBar: 'from-[#E07A5F] to-[#F2A679]',
    },
    {
      id: 'chocolate' as ComfortOptionType,
      code: '02',
      title: 'Midnight Snack Box',
      icon: '🍫',
      tagline: 'Guilt-Free Treats',
      preview: 'Six tiny virtual chocolates picked to match whatever cozy flavor you are craving right now.',
      badgeClass: 'bg-[#F9E8DA] text-[#9B5C3A]',
      accentBar: 'from-[#B56E4A] to-[#F2A679]',
    },
    {
      id: 'appreciation' as ComfortOptionType,
      code: '03',
      title: 'Honest Reminders',
      icon: '🌻',
      tagline: 'Always True',
      preview: "Little truths I've noticed about you that don't fade even when you're having an off day.",
      badgeClass: 'bg-[#E6EFE8] text-[#5F8467]',
      accentBar: 'from-[#84A98C] to-[#CADBC8]',
    },
    {
      id: 'music' as ComfortOptionType,
      code: '04',
      title: 'Soft Lullaby Chimes',
      icon: '🎧',
      tagline: 'Gentle Sound',
      preview: 'Quiet, floating pentatonic tones to slow your breathing and soften a tired evening.',
      badgeClass: 'bg-[#E6EFE8] text-[#5F8467]',
      accentBar: 'from-[#5F8467] to-[#84A98C]',
    },
    {
      id: 'letter' as ComfortOptionType,
      code: '05',
      title: 'A Pocket Love Note',
      icon: '💌',
      tagline: 'Sealed Warmly',
      preview: 'A shorter keepsake note to open whenever you just want to feel someone sitting beside you.',
      badgeClass: 'bg-[#FBE4DD] text-[#C85F45]',
      accentBar: 'from-[#E07A5F] to-[#E89B82]',
    },
    {
      id: 'rest' as ComfortOptionType,
      code: '06',
      title: 'Official Day-Off Pass',
      icon: '🛌',
      tagline: 'Signed & Approved',
      preview: 'Full permission to ignore the to-do list, wrap up in your favorite hoodie, and recharge.',
      badgeClass: 'bg-[#F5ECE0] text-[#4A3C38]',
      accentBar: 'from-[#8E7A72] to-[#F2A679]',
    },
  ];

  return (
    <section
      id="menu"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#EEF4F0] via-[#FCF7F0] to-[#FDEEE1] overflow-hidden"
    >
      <div className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-[#F9D5BD]/35 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 -left-20 w-80 h-80 rounded-full bg-[#CADBC8]/35 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Centered Header */}
        <div className="text-center mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE4DD] border border-[#E07A5F]/25">
            <Sparkles size={14} className="text-[#C85F45]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#C85F45]">
              Pick Whatever Feels Good
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D2422] tracking-tight">
            Open Your Cozy <span className="italic font-normal text-[#C85F45]">Treat Jar</span> 🫙
          </h2>

          <p className="text-base sm:text-lg text-[#2D2422]/75 max-w-xl mx-auto font-sans">
            Tap any drawer below — take one, take three, or open every single one.
          </p>
        </div>

        {/* Horizontal 2-Column Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {menuItems.map((item, index) => (
            <motion.button
              type="button"
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.07 }}
              whileHover={{ y: -4, transition: { duration: 0.18 } }}
              onClick={() => setSelectedOption(item.id)}
              className="text-left group relative rounded-3xl p-5 sm:p-6 glass-panel hover:glass-card shadow-sm hover:shadow-xl transition-all border border-[#E07A5F]/20 overflow-hidden flex items-start gap-4 sm:gap-5"
            >
              {/* Thin left gradient indicator */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b ${item.accentBar} opacity-75 group-hover:opacity-100 transition-opacity`}
              />

              {/* Icon tile */}
              <div className="shrink-0 w-16 h-16 rounded-2xl bg-[#FFFDF8] shadow-sm border border-[#F2A679]/35 flex items-center justify-center text-3xl group-hover:scale-105 group-hover:-rotate-3 transition-transform duration-300">
                {item.icon}
              </div>

              {/* Copy */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-bold text-[#2D2422]/45 font-mono">
                      {item.code}
                    </span>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${item.badgeClass} truncate`}>
                      {item.tagline}
                    </span>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="text-[#E07A5F] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </div>

                <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#2D2422] mb-1.5 group-hover:text-[#C85F45] transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-[#2D2422]/75 leading-relaxed font-sans">
                  {item.preview}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal Popup */}
      <ComfortModal
        selectedOption={selectedOption}
        onClose={() => setSelectedOption(null)}
        onTriggerAudio={onTriggerAudio}
      />
    </section>
  );
};

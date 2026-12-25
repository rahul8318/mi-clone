import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Feather, Play, Pause, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

export const LetterSection: React.FC = () => {
  const fullTextParagraphs = [
    "Hey you — yes, the one who deserves way more gentleness than she usually gives herself. I wanted to send this again in a fresh new wrapper, because caring about you isn't a one-time thing.",
    "Some days feel slow, tender, and a little heavier on your shoulders. On days like that, please don't feel like you have to keep up a bright smile or reply instantly to the world.",
    "You're completely allowed to curl up, feel moody, nap in the middle of the afternoon, vent about tiny things, or stay totally quiet. I'm glad to know every side of you, not just the easy ones.",
    "If I could teleport over right now, I'd show up with something warm to sip, your favorite snacks in a paper bag, a soft blanket straight from the dryer, and zero expectations.",
    "You never have to shrink yourself or apologize for needing rest. Watching you take care of yourself actually makes me so happy.",
    "Until I can give you a real hug in person, keep this little page tucked away — a quiet postcard from someone who's always cheering for your peace. 🧡"
  ];

  const allWords = fullTextParagraphs.join(' \n\n ').split(' ');
  const [revealedWordCount, setRevealedWordCount] = useState<number>(14);
  const [isTyping, setIsTyping] = useState<boolean>(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isTyping && revealedWordCount < allWords.length) {
      intervalRef.current = window.setInterval(() => {
        setRevealedWordCount((prev) => {
          if (prev >= allWords.length) {
            setIsTyping(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return prev;
          }
          return prev + 1;
        });
      }, 70);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isTyping, revealedWordCount, allWords.length]);

  const handleRevealAll = () => {
    setRevealedWordCount(allWords.length);
    setIsTyping(false);
    confetti({
      particleCount: 32,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#E07A5F', '#F2A679', '#84A98C', '#FCF7F0'],
    });
  };

  const handleRestart = () => {
    setRevealedWordCount(0);
    setIsTyping(true);
  };

  const currentText = allWords.slice(0, revealedWordCount).join(' ');
  const displayedParagraphs = currentText.split(' \n\n ');
  const progress = Math.round((revealedWordCount / allWords.length) * 100);

  return (
    <section
      id="letter"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#EEF4F0] via-[#FCF7F0] to-[#FDEEE1] overflow-hidden"
    >
      <div className="absolute top-16 left-8 w-80 h-80 rounded-full bg-[#CADBC8]/35 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-8 w-80 h-80 rounded-full bg-[#F9D5BD]/40 blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Split Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FBE4DD] border border-[#E07A5F]/25">
              <Feather size={14} className="text-[#C85F45]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#C85F45]">
                Freshly Written Note
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D2422] tracking-tight">
              A Postcard For Your{' '}
              <span className="italic font-normal text-[#C85F45]">Quiet Days</span> ✉️
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#2D2422]/75 max-w-sm font-sans leading-relaxed">
            Slow down while you read this. No rush at all — let each sentence land gently.
          </p>
        </div>

        {/* Editorial Journal Card */}
        <div className="relative rounded-[32px] overflow-hidden shadow-2xl border border-[#E07A5F]/25 paper-surface flex flex-col md:flex-row">
          {/* Left Vertical Metadata Ribbon */}
          <div className="md:w-56 shrink-0 bg-gradient-to-b from-[#E6EFE8] to-[#F5ECE0] p-6 sm:p-8 flex flex-row md:flex-col justify-between items-center md:items-start border-b md:border-b-0 md:border-r border-[#E07A5F]/20 gap-4">
            <div className="space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#E07A5F] text-[#FFFDF8] flex items-center justify-center text-2xl shadow-md">
                🧡
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#5F8467]">
                  Addressed To
                </p>
                <h3 className="font-serif font-bold text-xl text-[#2D2422]">
                  My Favorite Person
                </h3>
              </div>
            </div>

            <div className="flex flex-col items-end md:items-start gap-2">
              <div
                className="w-12 h-12 rounded-full bg-gradient-to-br from-[#C85F45] to-[#E07A5F] text-[#FFFDF8] flex items-center justify-center font-serif font-bold text-[10px] tracking-wider shadow-md border-2 border-[#FFFDF8] -rotate-6 select-none"
                title="Sealed with genuine warmth"
              >
                ALWAYS
              </div>
              <p className="text-[11px] text-[#2D2422]/60 font-medium hidden md:block">
                Postage: Unlimited hugs
              </p>
            </div>
          </div>

          {/* Right Handwritten Content */}
          <div className="flex-1 p-7 sm:p-11 md:p-14 flex flex-col justify-between">
            {/* Subtle reading progress bar */}
            <div className="w-full h-1.5 rounded-full bg-[#F5ECE0] overflow-hidden mb-8">
              <div
                className="h-full bg-gradient-to-r from-[#84A98C] via-[#F2A679] to-[#E07A5F] transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="space-y-5 min-h-[340px] font-handwriting text-xl sm:text-2xl text-[#2D2422] leading-relaxed">
              {displayedParagraphs.map((para, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {para}
                </motion.p>
              ))}

              {isTyping && revealedWordCount < allWords.length && (
                <span className="inline-block w-2 h-6 bg-[#E07A5F] rounded-full animate-pulse ml-1 align-middle" />
              )}
            </div>

            {/* Footer Signature + Controls */}
            <div className="border-t border-[#E07A5F]/20 pt-7 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="font-handwriting text-2xl sm:text-3xl text-[#C85F45] font-bold">
                Always in your corner, warm & steady 🍂
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {revealedWordCount < allWords.length ? (
                  <>
                    <button
                      onClick={() => setIsTyping(!isTyping)}
                      className="px-4 py-2 rounded-full bg-[#EEF4F0] hover:bg-[#D8E6DC] border border-[#84A98C]/40 text-xs font-semibold text-[#2D2422] transition-all flex items-center gap-1.5"
                    >
                      {isTyping ? <Pause size={13} /> : <Play size={13} />}
                      <span>{isTyping ? 'Pause' : 'Resume'}</span>
                    </button>
                    <button
                      onClick={handleRevealAll}
                      className="px-4 py-2 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] text-xs font-semibold transition-all shadow-sm"
                    >
                      Show All
                    </button>
                  </>
                ) : (
                  <button
                    onClick={handleRestart}
                    className="px-4 py-2 rounded-full bg-[#EEF4F0] hover:bg-[#D8E6DC] border border-[#84A98C]/40 text-xs font-semibold text-[#2D2422] transition-all flex items-center gap-1.5"
                  >
                    <RotateCcw size={13} />
                    <span>Read Again</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

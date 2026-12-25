import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Flame, Droplets, Coffee, Heart, Leaf, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export const CareKitSection: React.FC = () => {
  const [glassesDrank, setGlassesDrank] = useState<number>(1);
  const [presetMinutes, setPresetMinutes] = useState<number>(15);
  const [timerSeconds, setTimerSeconds] = useState<number>(15 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [selectedMoodId, setSelectedMoodId] = useState<string | null>(null);

  useEffect(() => {
    let interval: number | null = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = window.setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0) {
      setIsTimerRunning(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timerSeconds]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelectPreset = (mins: number) => {
    setIsTimerRunning(false);
    setPresetMinutes(mins);
    setTimerSeconds(mins * 60);
  };

  const handleAddWater = () => {
    if (glassesDrank < 6) {
      setGlassesDrank((prev) => prev + 1);
      confetti({
        particleCount: 22,
        spread: 50,
        colors: ['#84A98C', '#CADBC8', '#F9D5BD', '#FFFFFF'],
      });
    }
  };

  const moods = [
    {
      id: 'achy',
      label: 'Body feels achy 😣',
      reply: 'Wrap something warm around your tummy or back, stretch gently if it feels nice, and give yourself permission to move at half speed today.',
    },
    {
      id: 'drained',
      label: 'Low battery 🥱',
      reply: 'You do not have to earn rest. A cozy nap, a quiet show, or staring at the ceiling for twenty minutes all count as taking care of yourself.',
    },
    {
      id: 'sensitive',
      label: 'Feeling tender 🥺',
      reply: 'Every feeling gets a seat at the table here. You never have to explain it perfectly — I am just glad you exist exactly as you are.',
    },
    {
      id: 'hungry',
      label: 'Need snacks 🍪',
      reply: 'Please go grab something genuinely tasty and comforting. Warm meals and sweet bites count as real self-care.',
    },
    {
      id: 'hug',
      label: 'Want a hug 🧸',
      reply: 'Consider yourself officially tucked under the softest blanket with the biggest warm hug waiting with your name on it.',
    },
  ];

  const activeMood = moods.find((m) => m.id === selectedMoodId);

  return (
    <section
      id="carekit"
      className="relative py-24 px-4 sm:px-6 bg-gradient-to-b from-[#FDEEE1] via-[#FCF7F0] to-[#EEF4F0] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E6EFE8] border border-[#84A98C]/40">
            <Leaf size={14} className="text-[#5F8467]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F8467]">
              Little Practical Comforts
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#2D2422]">
            The Cozy <span className="italic font-normal text-[#C85F45]">Care Corner</span> 🍵
          </h2>
          <p className="text-sm sm:text-base text-[#2D2422]/75 max-w-lg mx-auto">
            Tiny tools to keep you warm, hydrated, and reminded that someone is looking out for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 1. Warmth Timer */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#E07A5F]/25 shadow-md flex flex-col">
            <div className="h-2 bg-gradient-to-r from-[#E07A5F] to-[#F2A679]" />
            <div className="p-6 flex-1 flex flex-col justify-between text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#FBE4DD] flex items-center justify-center text-[#C85F45]">
                  <Flame size={23} className={isTimerRunning ? 'animate-pulse text-[#C85F45]' : ''} />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#2D2422] mb-1">
                  Heat Pack Timer
                </h3>
                <p className="text-xs text-[#2D2422]/70 mb-4">
                  Pick a gentle pause and let the warmth soak in.
                </p>

                {/* Preset Pills */}
                <div className="flex items-center justify-center gap-1.5 mb-4">
                  {[10, 15, 20].map((m) => (
                    <button
                      key={m}
                      onClick={() => handleSelectPreset(m)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                        presetMinutes === m
                          ? 'bg-[#E07A5F] text-[#FFFDF8]'
                          : 'bg-[#F5ECE0] text-[#2D2422]/75 hover:bg-[#F9D5BD]/60'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>

                <div className="text-4xl font-mono font-bold text-[#2D2422] tracking-wider my-3">
                  {formatTime(timerSeconds)}
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 pt-3">
                <button
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className="px-6 py-2.5 rounded-full bg-[#E07A5F] hover:bg-[#C85F45] text-[#FFFDF8] text-xs font-bold transition-all shadow-sm"
                >
                  {isTimerRunning ? 'Pause Timer' : timerSeconds === 0 ? 'Done! Warmth Sent' : `Start ${presetMinutes}m Pause`}
                </button>
                <button
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(presetMinutes * 60);
                  }}
                  className="p-2.5 rounded-full bg-[#FFFDF8] hover:bg-[#FBE4DD] text-[#2D2422] transition-colors border border-[#E07A5F]/25"
                  title="Reset timer"
                >
                  <RefreshCw size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* 2. Warm Sip Tracker */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#84A98C]/35 shadow-md flex flex-col">
            <div className="h-2 bg-gradient-to-r from-[#5F8467] to-[#84A98C]" />
            <div className="p-6 flex-1 flex flex-col justify-between text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#E6EFE8] flex items-center justify-center text-[#5F8467]">
                  <Droplets size={23} />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#2D2422] mb-1">
                  Warm Water & Tea
                </h3>
                <p className="text-xs text-[#2D2422]/70 mb-4">
                  A few cozy sips help loosen tension and brighten your mood.
                </p>

                <div className="flex items-center justify-center gap-2 mb-3">
                  {[...Array(6)].map((_, i) => (
                    <span
                      key={i}
                      className={`w-8 h-10 rounded-xl border flex items-center justify-center text-sm transition-all ${
                        i < glassesDrank
                          ? 'bg-[#E6EFE8] border-[#84A98C] text-[#2D2422] shadow-sm scale-105'
                          : 'bg-[#FFFDF8]/60 border-dashed border-[#84A98C]/45 text-transparent'
                      }`}
                    >
                      🍵
                    </span>
                  ))}
                </div>
                <p className="text-[11px] font-semibold text-[#5F8467] mb-3">
                  {glassesDrank} of 6 cozy cups finished
                </p>
              </div>

              <button
                onClick={handleAddWater}
                disabled={glassesDrank >= 6}
                className={`w-full py-2.5 rounded-full text-xs font-bold transition-all shadow-sm flex items-center justify-center gap-1.5 border ${
                  glassesDrank >= 6
                    ? 'bg-[#E6EFE8] border-[#84A98C] text-[#5F8467] cursor-default'
                    : 'bg-[#5F8467] hover:bg-[#4B6B52] border-[#5F8467] text-[#FFFDF8]'
                }`}
              >
                <Coffee size={14} />
                <span>{glassesDrank >= 6 ? 'All Hydrated & Cozy 🌿' : 'Log a Warm Cup'}</span>
              </button>
            </div>
          </div>

          {/* 3. Check-in Mood Box */}
          <div className="glass-panel rounded-3xl overflow-hidden border border-[#F2A679]/40 shadow-md flex flex-col">
            <div className="h-2 bg-gradient-to-r from-[#F2A679] to-[#E07A5F]" />
            <div className="p-6 flex-1 flex flex-col justify-between text-center">
              <div>
                <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-[#FDEEE1] flex items-center justify-center text-[#C85F45]">
                  <Heart size={22} className="fill-[#E07A5F] text-[#E07A5F]" />
                </div>
                <h3 className="font-serif font-bold text-xl text-[#2D2422] mb-1">
                  Quick Mood Check-In
                </h3>
                <p className="text-xs text-[#2D2422]/70 mb-3">
                  Tap whichever sounds closest to right now:
                </p>

                <div className="flex flex-wrap justify-center gap-1.5 mb-4">
                  {moods.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMoodId(m.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                        selectedMoodId === m.id
                          ? 'bg-[#2D2422] text-[#FFFDF8] border-[#2D2422]'
                          : 'bg-[#FFFDF8] hover:bg-[#FBE4DD] border-[#E07A5F]/25 text-[#2D2422]'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeMood ? (
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3.5 rounded-2xl bg-[#FFFDF8] border border-[#E07A5F]/35 text-xs text-[#2D2422]/90 text-left leading-relaxed shadow-sm"
                >
                  "{activeMood.reply}"
                </motion.div>
              ) : (
                <div className="p-3 rounded-2xl bg-[#F5ECE0]/60 border border-dashed border-[#E07A5F]/30 text-[11px] text-[#2D2422]/55 italic">
                  A warm little reply is waiting when you pick one.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Star } from 'lucide-react';

interface ReasonItem {
  id: number;
  number: string;
  title: string;
  message: string;
  tagColor: string;
}

const TiltCard: React.FC<{ item: ReasonItem; index: number }> = ({ item, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState<number>(0);
  const [rotateY, setRotateY] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotX = ((y - centerY) / centerY) * -10;
    const rotY = ((x - centerX) / centerX) * 10;

    setRotateX(rotX);
    setRotateY(rotY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.09 }}
      className="perspective-1000"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${
            isHovered ? 1.025 : 1
          }, ${isHovered ? 1.025 : 1}, 1)`,
          transition: isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s ease-out',
        }}
        className="relative h-full rounded-[28px] p-6 sm:p-7 paper-surface border border-[#E07A5F]/25 shadow-md hover:shadow-2xl overflow-hidden group select-none flex flex-col justify-between"
      >
        {/* Subtle warm light sweep */}
        <div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#F9D5BD]/25 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            transform: `translate(${rotateY * 2}px, ${rotateX * 2}px)`,
          }}
        />

        <div>
          <div className="flex items-center justify-between mb-5">
            <span className={`text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full ${item.tagColor}`}>
              Note {item.number}
            </span>
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] flex items-center justify-center text-[#E07A5F] transform group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <Heart size={16} className="fill-[#E07A5F]" />
            </div>
          </div>

          <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#2D2422] mb-2.5 leading-snug">
            {item.title}
          </h3>

          <p className="text-sm sm:text-base text-[#2D2422]/78 leading-relaxed font-sans mb-5">
            {item.message}
          </p>
        </div>

        <div className="pt-3.5 border-t border-[#E07A5F]/15 flex items-center gap-1.5 text-xs text-[#5F8467] font-semibold">
          <Sparkles size={13} />
          <span>Always true • No matter the day</span>
        </div>
      </div>
    </motion.div>
  );
};

export const SpecialReasonsSection: React.FC = () => {
  const reasons: ReasonItem[] = [
    {
      id: 1,
      number: '01',
      title: 'The Way You Light Up Rooms',
      message: 'Your laugh changes the whole mood around you. Even thinking about it turns a long, tired day into something softer.',
      tagColor: 'bg-[#FBE4DD] text-[#C85F45]',
    },
    {
      id: 2,
      number: '02',
      title: 'Calm Even In The Quiet',
      message: 'You make ordinary moments feel worth remembering — a random text, a sleepy call, or just sitting comfortably in silence.',
      tagColor: 'bg-[#E6EFE8] text-[#5F8467]',
    },
    {
      id: 3,
      number: '03',
      title: 'Real Over Perfect',
      message: 'I appreciate every version of you: messy hair, half-asleep voice, cranky days, overthinking hours — none of it scares me away.',
      tagColor: 'bg-[#F9E8DA] text-[#9B5C3A]',
    },
    {
      id: 4,
      number: '04',
      title: 'Your Soft Heart',
      message: 'You care deeply about the people around you, and you deserve the exact same patience and gentleness poured right back onto you.',
      tagColor: 'bg-[#E6EFE8] text-[#5F8467]',
    },
    {
      id: 5,
      number: '05',
      title: 'My Favorite Notification',
      message: 'Out of everything happening in a day, seeing your name pop up is still the quickest way to put a genuine smile on my face.',
      tagColor: 'bg-[#FBE4DD] text-[#C85F45]',
    },
    {
      id: 6,
      number: '06',
      title: 'Steady On Every Season',
      message: 'Good days are easy to celebrate. I just want you to know my warmth stays exactly the same on the slower, tougher ones too.',
      tagColor: 'bg-[#F5ECE0] text-[#4A3C38]',
    },
  ];

  return (
    <section
      id="reasons"
      className="relative py-24 sm:py-32 px-4 sm:px-6 bg-gradient-to-b from-[#EEF4F0] via-[#FCF7F0] to-[#FDEEE1] overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F9D5BD]/28 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[420px] h-[420px] rounded-full bg-[#CADBC8]/32 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FBE4DD] border border-[#E07A5F]/25">
            <Star size={14} className="text-[#C85F45] fill-[#C85F45]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#C85F45]">
              Six Honest Notes
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#2D2422] tracking-tight">
            Why You Mean <span className="italic font-normal text-[#C85F45]">So Much</span> ✨
          </h2>

          <p className="text-base sm:text-lg text-[#2D2422]/75 max-w-xl mx-auto font-sans leading-relaxed">
            Move your cursor across each card to catch the gentle tilt — every single one is meant quietly and honestly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((item, index) => (
            <TiltCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

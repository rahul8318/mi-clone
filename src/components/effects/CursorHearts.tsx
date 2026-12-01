import React, { useEffect, useState } from 'react';

interface HeartParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  char: string;
}

export const CursorHearts: React.FC = () => {
  const [particles, setParticles] = useState<HeartParticle[]>([]);

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let lastTime = 0;
    const colors = ['#F8C8DC', '#D8C9F5', '#EFA6B8', '#FFB6C1', '#FFF0F5'];
    const chars = ['💗', '✨', '🌸', '💖', '🤍'];

    const spawnParticle = (clientX: number, clientY: number) => {
      const id = Date.now() + Math.random();
      const newParticle: HeartParticle = {
        id,
        x: clientX + (Math.random() - 0.5) * 16,
        y: clientY + (Math.random() - 0.5) * 16,
        size: 14 + Math.random() * 12,
        color: colors[Math.floor(Math.random() * colors.length)],
        char: chars[Math.floor(Math.random() * chars.length)],
      };

      setParticles((prev) => [...prev.slice(-12), newParticle]);

      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== id));
      }, 900);
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Skip continuous trail during touch drag so mobile scrolling stays 60fps
      if (e.pointerType !== 'mouse') return;
      const now = performance.now();
      if (now - lastTime < 55) return;
      lastTime = now;
      spawnParticle(e.clientX, e.clientY);
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const now = performance.now();
      if (now - lastTime < 120) return;
      lastTime = now;
      spawnParticle(e.touches[0].clientX, e.touches[0].clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('touchstart', handleTouchStart);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-float-fade select-none transition-transform"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            fontSize: `${p.size}px`,
            color: p.color,
            transform: 'translate(-50%, -50%)',
            textShadow: '0 0 10px rgba(239, 166, 184, 0.7)',
          }}
        >
          {p.char}
        </span>
      ))}
      <style>{`
        @keyframes floatFade {
          0% {
            opacity: 0.95;
            transform: translate(-50%, -50%) scale(0.6) translateY(0);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.1) translateY(-25px);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.8) translateY(-50px);
          }
        }
        .animate-float-fade {
          animation: floatFade 0.9s cubic-bezier(0.1, 0.8, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

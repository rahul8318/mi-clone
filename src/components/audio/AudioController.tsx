import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';

interface AudioControllerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  isPlaying,
  onTogglePlay,
}) => {
  const volume = 0.25;
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const initAudio = () => {
    try {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;

      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContextClass();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    } catch {
      // AudioContext unavailable in restricted webview
    }
  };

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    initAudio();

    const lullabyScale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
    const melodySequence = [0, 2, 4, 2, 5, 4, 2, 3, 1, 0, 4, 3];
    let step = 0;

    const playChimeNote = (freq: number, duration: number = 2.5) => {
      const ctx = audioCtxRef.current;
      if (!ctx) return;

      try {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(800, ctx.currentTime);

        const now = ctx.currentTime;
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.exponentialRampToValueAtTime(volume * 0.18, now + 0.15);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        osc.connect(filter);
        filter.connect(noteGain);
        noteGain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
      } catch {
        // Ignore audio scheduling errors
      }
    };

    const playNext = () => {
      const noteIdx = melodySequence[step % melodySequence.length];
      const freq = lullabyScale[noteIdx];
      playChimeNote(freq, 3.2);

      if (step % 3 === 0) {
        playChimeNote(freq * 0.5, 4.0);
      }

      step++;
      const interval = 1200 + Math.random() * 600;
      timerRef.current = window.setTimeout(playNext, interval);
    };

    playNext();

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying]);

  const handleToggle = () => {
    initAudio();
    onTogglePlay();
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center">
      <div className="glass-panel px-3.5 py-2.5 rounded-full flex items-center gap-2.5 shadow-lg border border-[#F8C8DC]/60 backdrop-blur-md">
        <button
          onClick={handleToggle}
          className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#EFA6B8] to-[#F8C8DC] text-[#54354D] flex items-center justify-center transition-transform hover:scale-110 active:scale-95 shadow-sm"
          title={isPlaying ? 'Pause calming lullaby' : 'Play calming lullaby'}
          aria-label={isPlaying ? 'Pause calming lullaby' : 'Play calming lullaby'}
        >
          {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        <div className="hidden sm:flex flex-col pr-1">
          <span className="text-xs font-semibold text-[#54354D] flex items-center gap-1">
            <Music size={12} className="text-[#EFA6B8] animate-bounce" />
            {isPlaying ? 'Soothing Ambience' : 'Calm Music'}
          </span>
          <span className="text-[10px] text-[#54354D]/70">
            {isPlaying ? 'Playing gentle melody' : 'Tap to relax'}
          </span>
        </div>

        {isPlaying && (
          <div className="flex items-center gap-1 pl-1">
            <span className="w-1 h-3 bg-[#EFA6B8] rounded-full animate-pulse" />
            <span className="w-1 h-5 bg-[#D8C9F5] rounded-full animate-pulse delay-100" />
            <span className="w-1 h-2 bg-[#EFA6B8] rounded-full animate-pulse delay-200" />
          </div>
        )}
      </div>
    </div>
  );
};

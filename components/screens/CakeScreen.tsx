'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import Interactive3DCake from '../3d/Interactive3DCake';
import BackButton from '../UI/BackButton';
import { Flame, Sparkles } from 'lucide-react';

interface CakeScreenProps {
  onBack: () => void;
}

export default function CakeScreen({ onBack }: CakeScreenProps) {
  const [isBlown, setIsBlown] = useState(false);

  const handleBlowCandles = () => {
    if (isBlown) return;
    setIsBlown(true);

    // Fire multi-stage celebratory confetti explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#fbbf24', '#f9a8d4', '#f43f5e', '#ffffff'],
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#fbbf24', '#f9a8d4', '#f43f5e', '#ffffff'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-between px-4 py-8 max-w-4xl mx-auto">
      {/* Top Banner Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center w-full"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbbf24]/10 border border-[#fbbf24]/30 text-[#fbbf24] text-xs font-bold uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gift #02 • Birthday Celebration</span>
        </div>

        {/* Poster / Banner reading "HAPPY BIRTHDAY" */}
        <div className="relative max-w-md mx-auto p-4 rounded-3xl glass-panel border-2 border-[#fbbf24]/50 shadow-xl overflow-hidden my-2">
          <div className="absolute inset-0 bg-gradient-to-r from-[#7a1c28]/40 via-[#fbbf24]/10 to-[#7a1c28]/40 pointer-events-none" />
          <h1 className="text-3xl sm:text-5xl font-black font-rounded tracking-wider text-[#fbbf24] drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
            HAPPY BIRTHDAY
          </h1>
          <p className="text-sm font-script text-[#f9a8d4] mt-1">
            Make a wish & blow out your candles! ✨
          </p>
        </div>
      </motion.div>

      {/* 3D Birthday Cake Container */}
      <div className="w-full relative my-2">
        <Interactive3DCake isBlown={isBlown} />

        {isBlown && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center mt-2"
          >
            <p className="text-2xl font-script text-[#fbbf24] font-bold">
              🎉 Your wish is granted! Happy Birthday! ❤️
            </p>
          </motion.div>
        )}
      </div>

      {/* Blow Candle Action & Navigation */}
      <div className="flex flex-col items-center gap-6 mb-4 w-full">
        {!isBlown ? (
          <button
            onClick={handleBlowCandles}
            className="btn-gold-3d px-8 py-4 rounded-full text-base sm:text-lg font-bold flex items-center gap-3 shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            <Flame className="w-6 h-6 text-[#7a1c28] animate-bounce" />
            <span>Blow the candles 💨</span>
          </button>
        ) : (
          <button
            onClick={() => setIsBlown(false)}
            className="px-6 py-2.5 rounded-full bg-white/10 border border-white/20 text-xs font-semibold text-[#f9a8d4] hover:bg-white/20 transition-all"
          >
            Relight Candles 🕯️
          </button>
        )}

        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}

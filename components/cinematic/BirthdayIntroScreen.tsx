'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MousePointerClick } from 'lucide-react';

interface BirthdayIntroScreenProps {
  onRoseClick: () => void;
}

export default function BirthdayIntroScreen({ onRoseClick }: BirthdayIntroScreenProps) {
  const [stage, setStage] = useState<'INTRO' | 'ROSE_FALLING' | 'ROSE_READY' | 'ROSE_CLICKED'>('INTRO');
  const messageRef = useRef<HTMLDivElement>(null);
  const [roseTargetY, setRoseTargetY] = useState<number>(360);

  // Measure exact DOM Y-position of message container for responsive rose landing
  useEffect(() => {
    const updatePosition = () => {
      if (messageRef.current) {
        const rect = messageRef.current.getBoundingClientRect();
        // Land near the top edge of the message box
        setRoseTargetY(Math.max(180, rect.top - 80));
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, []);

  // Timeline: Photo & Message appear -> ~2.0s -> Falling Rose drops from above top of screen to message
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage('ROSE_FALLING');
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleRoseClick = () => {
    if (stage !== 'ROSE_READY') return;
    setStage('ROSE_CLICKED');

    confetti({
      particleCount: 65,
      spread: 65,
      origin: { y: 0.45 },
      colors: ['#fbbf24', '#f43f5e', '#f9a8d4', '#ffffff'],
    });

    setTimeout(() => {
      onRoseClick();
    }, 850);
  };

  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-gradient-to-b from-[#1a0407] via-[#2a080d] to-[#120205] text-[#fffdfa] flex flex-col items-center justify-start px-4 py-8 sm:py-12 selection:bg-[#fbbf24]">
      {/* Background Soft Sparkles & Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full bg-rose-500/10 blur-3xl" />
      </div>

      {/* Main Mobile-First Container */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
        
        {/* 1. Portrait Card featuring Uploaded Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative w-64 h-80 sm:w-72 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border-2 border-[#fbbf24]/40 bg-[#7a1c28]/40 mb-6 group"
        >
          {/* Subtle Outer Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
          <img
            src="/assets/unlock_hero2.jpeg"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/memory6.png';
            }}
            alt="Hero Portrait"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
        </motion.div>

        {/* 2. Personal Text Message under Image */}
        <motion.div
          ref={messageRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative w-full space-y-4 px-2 mb-12"
        >
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold font-rounded text-[#fffdfa] tracking-tight drop-shadow-md text-amber-200">
            Happy Birthday, Kuttiii…💫❤️🩹
          </h1>

          {/* Personal Message Paragraphs */}
          <div className="space-y-3 text-sm sm:text-base text-[#f9a8d4]/90 font-medium leading-relaxed bg-[#7a1c28]/20 p-4 sm:p-5 rounded-2xl border border-pink-500/20 backdrop-blur-sm shadow-inner">
            <p>
              9 January 2019 se shuru hui woh feeling, aaj bhi mere dil mein utni hi gehri hai.
            </p>
            <p>
              Waqt guzarta gaya, raaste badalte gaye… magar tumhari jagah meri yaadon mein kabhi nahi badli.🥹
            </p>
            <p>
              Ye sirf ek website nahi… mere dil mein sambhal ke rakhi tumhari sabse khoobsurat yaadon ka ek chhota sa jahaan hai. ❤️🩹✨
            </p>
          </div>
        </motion.div>
      </div>

      {/* Falling & Hovering Rose - Absolute position landing EXACTLY over written personal message */}
      <AnimatePresence>
        {(stage === 'ROSE_FALLING' || stage === 'ROSE_READY' || stage === 'ROSE_CLICKED') && (
          <motion.div
            initial={{ y: -350, opacity: 0, scale: 0.8, rotate: -25 }}
            animate={{
              y: roseTargetY,
              opacity: 1,
              scale: stage === 'ROSE_CLICKED' ? 1.3 : 1,
              rotate: 0,
            }}
            transition={{
              duration: stage === 'ROSE_FALLING' ? 2.2 : 0.4,
              ease: 'easeOut',
            }}
            onAnimationComplete={() => {
              if (stage === 'ROSE_FALLING') setStage('ROSE_READY');
            }}
            onClick={handleRoseClick}
            className={`fixed z-40 flex flex-col items-center left-1/2 -translate-x-1/2 ${
              stage === 'ROSE_READY' ? 'cursor-pointer' : 'pointer-events-none'
            }`}
          >
            {/* Soft Romantic Glow Halo */}
            {stage === 'ROSE_READY' && (
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="absolute inset-0 -m-5 rounded-full bg-rose-500/40 blur-xl pointer-events-none"
              />
            )}

            {/* Detailed Realistic 2D Rose SVG */}
            <div className="w-16 h-22 sm:w-20 sm:h-28 drop-shadow-2xl">
              <svg viewBox="0 0 100 140" fill="none" stroke="currentColor" className="w-full h-full">
                <path d="M50 60 Q48 90 52 130" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M50 90 Q30 80 20 95 Q35 105 50 90Z" fill="#166534" stroke="#14532d" />
                <path d="M50 105 Q70 95 80 110 Q65 120 50 105Z" fill="#15803d" stroke="#14532d" />
                <g transform="translate(18, 10)">
                  <path d="M32 50 C10 35 15 10 32 25 C49 10 54 35 32 50 Z" fill="#9f1239" />
                  <path d="M32 45 C15 30 20 12 32 20 C44 12 49 30 32 45 Z" fill="#be123c" />
                  <path d="M32 40 C20 28 22 15 32 22 C42 15 44 28 32 40 Z" fill="#e11d48" />
                  <path d="M32 35 C24 25 25 18 32 22 C39 18 40 25 32 35 Z" fill="#f43f5e" />
                  <circle cx="32" cy="22" r="6" fill="#fb7185" />
                </g>
              </svg>
            </div>

            {/* Click Prompt Badge */}
            {stage === 'ROSE_READY' && (
              <motion.div
                animate={{ scale: [1, 1.08, 1], y: [0, 2, 0] }}
                transition={{ repeat: Infinity, duration: 1.4 }}
                className="mt-1.5 glass-panel px-4 py-1.5 rounded-full flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#fbbf24] border border-[#fbbf24]/50 bg-[#7a1c28]/80 shadow-2xl"
              >
                <MousePointerClick className="w-4 h-4" />
                <span>Click the rose 🌹</span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Screen Transition Flash Overlay for ROSE_CLICKED */}
      <AnimatePresence>
        {stage === 'ROSE_CLICKED' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.6, 1] }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 pointer-events-none z-50 bg-gradient-to-t from-[#2a080d] via-[#7a1c28] to-[#fbbf24]/40"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

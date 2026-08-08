'use client';

import React from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

interface GiftBox2DProps {
  stage: string;
  onOpenGift: () => void;
}

export default function GiftBox2D({ stage, onOpenGift }: GiftBox2DProps) {
  const isVisible = stage === 'GIFT_FALLING' || stage === 'GIFT_READY' || stage === 'GIFT_OPENING';
  const isInteractive = stage === 'GIFT_READY';
  const isOpening = stage === 'GIFT_OPENING';

  if (!isVisible) return null;

  const handleClick = (e: React.MouseEvent) => {
    if (isInteractive) {
      e.stopPropagation();
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#fbbf24', '#f43f5e', '#f9a8d4', '#ffffff'],
      });
      onOpenGift();
    }
  };

  return (
    <motion.div
      initial={{ y: -400, rotate: -15 }}
      animate={{
        y: isVisible ? 0 : -400,
        rotate: isVisible ? 0 : -15,
      }}
      transition={{
        type: 'spring',
        stiffness: 80,
        damping: 12,
        mass: 1.2,
      }}
      className={`absolute bottom-24 left-1/2 -translate-x-1/2 z-30 ${
        isInteractive ? 'cursor-pointer' : 'pointer-events-none'
      }`}
      onClick={handleClick}
    >
      {/* Outer Floating Hover Wrapper */}
      <motion.div
        animate={isInteractive ? { y: [0, -10, 0] } : {}}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        className="relative flex flex-col items-center"
      >
        {/* Soft Shadow on Floor */}
        <div className="absolute -bottom-4 w-32 h-6 rounded-full bg-black/40 blur-md pointer-events-none" />

        {/* Glow Aura */}
        {isInteractive && (
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute inset-0 -m-4 rounded-3xl bg-amber-400/30 blur-lg pointer-events-none"
          />
        )}

        {/* 2D Illustrated Gift Box */}
        <div className="relative w-28 h-28 sm:w-36 sm:h-36">
          {/* Lid (Opens upwards when clicked) */}
          <motion.div
            animate={isOpening ? { y: -60, rotate: -20, opacity: 0 } : { y: 0, rotate: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute top-0 inset-x-0 h-10 sm:h-12 z-20 bg-rose-600 rounded-t-xl border-b-4 border-amber-400 shadow-md flex items-center justify-center"
          >
            {/* Ribbon Ribbon Bow */}
            <div className="absolute -top-5 w-12 h-6 sm:w-16 sm:h-8 bg-amber-400 rounded-full border-2 border-amber-300 shadow-sm flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-amber-500" />
            </div>
            {/* Vertical Ribbon */}
            <div className="w-6 h-full bg-amber-400" />
          </motion.div>

          {/* Box Main Body */}
          <div className="absolute bottom-0 inset-x-0 h-20 sm:h-26 bg-rose-700 rounded-b-xl border-t-2 border-rose-800 shadow-xl flex justify-center overflow-hidden">
            {/* Ribbon Cross */}
            <div className="w-6 h-full bg-amber-400 shadow-inner" />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

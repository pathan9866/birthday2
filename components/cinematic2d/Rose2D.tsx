'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface Rose2DProps {
  stage: string;
  handPosition: { x: number; y: number };
  onClickRose: () => void;
}

export default function Rose2D({ stage, handPosition, onClickRose }: Rose2DProps) {
  const isInteractive = stage === 'ROSE_READY';
  const isPlanted = stage === 'ROSE_PLANTING' || stage === 'TREE_GROWING' || stage === 'GIFT_FALLING' || stage === 'GIFT_READY' || stage === 'GIFT_OPENING';

  // Ground planting position
  const groundPos = { x: 50, y: 78 }; // percentage of container

  const currentPos = isPlanted ? groundPos : handPosition;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: stage === 'FACING_AWAY' || stage === 'TURNING' ? 0 : 1,
        scale: isPlanted && stage === 'TREE_GROWING' ? 0.3 : 1,
        left: `${currentPos.x}%`,
        top: `${currentPos.y}%`,
      }}
      transition={{
        duration: isPlanted ? 0.8 : 0.4,
        ease: 'easeInOut',
      }}
      className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 ${
        isInteractive ? 'cursor-pointer' : 'pointer-events-none'
      }`}
      onClick={() => {
        if (isInteractive) onClickRose();
      }}
    >
      {/* Outer Romantic Soft Glow Aura */}
      {isInteractive && (
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 -m-6 rounded-full bg-rose-500/40 blur-xl pointer-events-none"
        />
      )}

      {/* Detailed 2D Illustrated Rose SVG */}
      <div className="relative w-16 h-24 sm:w-20 sm:h-28 drop-shadow-2xl">
        <svg viewBox="0 0 100 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Stem */}
          <path d="M50 60 Q48 90 52 130" stroke="#15803d" strokeWidth="4.5" strokeLinecap="round" />
          
          {/* Leaves */}
          <path d="M50 90 Q30 80 20 95 Q35 105 50 90Z" fill="#166534" stroke="#14532d" strokeWidth="1" />
          <path d="M50 105 Q70 95 80 110 Q65 120 50 105Z" fill="#15803d" stroke="#14532d" strokeWidth="1" />

          {/* Rose Bud / Layered Petals */}
          <g transform="translate(18, 10)">
            {/* Outer Petals */}
            <path d="M32 50 C10 35 15 10 32 25 C49 10 54 35 32 50 Z" fill="#9f1239" />
            <path d="M32 45 C15 30 20 12 32 20 C44 12 49 30 32 45 Z" fill="#be123c" />
            
            {/* Middle Petals */}
            <path d="M32 40 C20 28 22 15 32 22 C42 15 44 28 32 40 Z" fill="#e11d48" />
            <path d="M32 35 C24 25 25 18 32 22 C39 18 40 25 32 35 Z" fill="#f43f5e" />

            {/* Inner Core */}
            <circle cx="32" cy="22" r="6" fill="#fb7185" />
            <circle cx="32" cy="21" r="3.5" fill="#fda4af" />
          </g>

          {/* Sparkle Highlights */}
          {isInteractive && (
            <>
              <circle cx="30" cy="20" r="2" fill="#ffffff" className="animate-ping" />
              <circle cx="70" cy="30" r="1.5" fill="#fbbf24" className="animate-pulse" />
            </>
          )}
        </svg>
      </div>
    </motion.div>
  );
}

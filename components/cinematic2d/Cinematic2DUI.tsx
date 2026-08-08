'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Gift, MousePointerClick } from 'lucide-react';

interface Cinematic2DUIProps {
  stage: 'FACING_AWAY' | 'TURNING' | 'REVEALING_ROSE' | 'ROSE_READY' | 'ROSE_PLANTING' | 'TREE_GROWING' | 'GIFT_FALLING' | 'GIFT_READY' | 'GIFT_OPENING' | 'COMPLETE';
}

export default function Cinematic2DUI({ stage }: Cinematic2DUIProps) {
  return (
    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col justify-between p-6 sm:p-10">
      {/* Top Header Badge */}
      <div className="flex justify-center w-full">
        <AnimatePresence mode="wait">
          {(stage === 'FACING_AWAY' || stage === 'TURNING') && (
            <motion.div
              key="stage-intro"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-panel px-5 py-2.5 rounded-full flex items-center gap-2 text-xs sm:text-sm font-medium text-[#f9a8d4] shadow-lg border border-[#f9a8d4]/30 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-[#fbbf24] animate-pulse" />
              <span>A Special Moment For You... ✨</span>
            </motion.div>
          )}

          {(stage === 'REVEALING_ROSE' || stage === 'ROSE_READY') && (
            <motion.div
              key="stage-rose"
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="glass-panel px-6 py-2.5 rounded-full flex items-center gap-2 text-sm sm:text-base font-semibold text-rose-300 shadow-xl border border-rose-400/40 bg-[#7a1c28]/40 backdrop-blur-md">
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400 animate-bounce" />
                <span>A little surprise for you 🌹</span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.06, 1], y: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#fbbf24]/20 border border-[#fbbf24]/50 text-[#fbbf24] text-xs font-bold uppercase tracking-wider shadow-md pointer-events-auto cursor-pointer"
              >
                <MousePointerClick className="w-4 h-4" />
                <span>Click the rose 🌹</span>
              </motion.div>
            </motion.div>
          )}

          {(stage === 'TREE_GROWING' || stage === 'ROSE_PLANTING') && (
            <motion.div
              key="stage-tree"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-panel px-5 py-2.5 rounded-full flex items-center gap-2 text-sm font-medium text-amber-200 shadow-lg border border-amber-400/30 backdrop-blur-md"
            >
              <Sparkles className="w-4 h-4 text-[#fbbf24] animate-spin" />
              <span>Watch the magic blossom... 🌸</span>
            </motion.div>
          )}

          {(stage === 'GIFT_FALLING' || stage === 'GIFT_READY') && (
            <motion.div
              key="stage-gift"
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="glass-panel px-6 py-2.5 rounded-full flex items-center gap-2 text-sm sm:text-base font-semibold text-amber-300 shadow-xl border border-amber-400/40 bg-[#7a1c28]/40 backdrop-blur-md">
                <Gift className="w-5 h-5 text-amber-400 animate-bounce" />
                <span>There's one more surprise 🎁</span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/50 text-pink-300 text-xs font-bold uppercase tracking-wider shadow-md pointer-events-auto cursor-pointer"
              >
                <MousePointerClick className="w-4 h-4" />
                <span>Click the Gift Box 🎁</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Screen Transition Flash Overlay for GIFT_OPENING */}
      <AnimatePresence>
        {stage === 'GIFT_OPENING' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 1] }}
            exit={{ opacity: 1 }}
            transition={{ duration: 1.2, times: [0, 0.4, 1] }}
            className="fixed inset-0 pointer-events-none z-50 bg-gradient-to-t from-[#2a080d] via-[#7a1c28] to-[#fbbf24]/40"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

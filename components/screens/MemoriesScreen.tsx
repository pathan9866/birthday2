'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, HeartHandshake } from 'lucide-react';
import FramePhoto from '../UI/FramePhoto';
import BackButton from '../UI/BackButton';
import { MEMORY_PHOTOS } from '../../data/memories';

interface MemoriesScreenProps {
  onBack: () => void;
}

export default function MemoriesScreen({ onBack }: MemoriesScreenProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentMemory = MEMORY_PHOTOS[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? MEMORY_PHOTOS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === MEMORY_PHOTOS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-between px-4 py-8 max-w-4xl mx-auto">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f43f5e]/10 border border-[#f43f5e]/30 text-[#f43f5e] text-xs font-bold uppercase tracking-wider mb-2">
          <HeartHandshake className="w-3.5 h-3.5" />
          <span>Gift #03 • Special Memories</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-rounded text-[#fffdfa]">
          Chapters of Us ❤️
        </h2>
      </motion.div>

      {/* Main Frame Viewer */}
      <div className="relative w-full my-4 sm:my-6 flex items-center justify-center">
        {/* Left Arrow */}
        <button
          onClick={handlePrev}
          aria-label="Previous Memory"
          className="btn-3d absolute left-0 sm:left-2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#fffdfa] hover:text-[#f43f5e] transition-transform active:scale-95 shadow-lg"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* 3D Framed Photo with Red Border & Hearts */}
        <div className="w-full max-w-md px-6 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMemory.id}
              initial={{ opacity: 0, scale: 0.9, rotateY: -15 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotateY: 15 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <FramePhoto src={currentMemory.src} alt={currentMemory.title} variant="memories" />

              {/* Caption Box */}
              <div className="mt-4 sm:mt-6 text-center glass-panel p-3 sm:p-4 rounded-2xl border border-rose-500/30">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#f43f5e] block mb-1">
                  {currentMemory.tag}
                </span>
                <h3 className="text-base sm:text-lg font-bold font-rounded text-[#fbbf24] mb-1">
                  {currentMemory.title}
                </h3>
                <p className="text-sm sm:text-base font-script text-[#fffdfa] leading-snug">
                  "{currentMemory.caption}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Arrow */}
        <button
          onClick={handleNext}
          aria-label="Next Memory"
          className="btn-3d absolute right-0 sm:right-2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-[#fffdfa] hover:text-[#f43f5e] transition-transform active:scale-95 shadow-lg"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Pagination & Back Button */}
      <div className="flex flex-col items-center gap-6 mb-4">
        <div className="flex gap-2">
          {MEMORY_PHOTOS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-8 bg-[#f43f5e]' : 'w-2.5 bg-white/20'
              }`}
            />
          ))}
        </div>

        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}

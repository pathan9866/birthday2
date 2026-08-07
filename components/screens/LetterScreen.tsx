'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart } from 'lucide-react';
import BackButton from '../UI/BackButton';
import { BIRTHDAY_LETTER } from '../../data/letter';

interface LetterScreenProps {
  onBack: () => void;
}

export default function LetterScreen({ onBack }: LetterScreenProps) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-between px-4 py-8 max-w-3xl mx-auto">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbbf24]/10 border border-[#fbbf24]/30 text-[#fbbf24] text-xs font-bold uppercase tracking-wider mb-2">
          <Mail className="w-3.5 h-3.5" />
          <span>Gift #04 • A Letter For You</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold font-rounded text-[#fffdfa]">
          From My Heart to Yours ❤️
        </h2>
      </motion.div>

      {/* Love Letter Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, rotateX: -20 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full my-4 sm:my-6 paper-texture p-5 sm:p-10 rounded-3xl relative text-slate-900 shadow-2xl border-4 border-[#d4af37]/40"
      >
        {/* Decorative Stamp / Seal */}
        <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#7a1c28] to-[#4a0e17] border-2 border-[#fbbf24] flex items-center justify-center shadow-lg transform rotate-12">
          <Heart className="w-5 h-5 sm:w-7 sm:h-7 text-[#fbbf24] fill-[#fbbf24]" />
        </div>

        {/* Letter Heading */}
        <div className="mb-6 border-b border-amber-900/20 pb-4">
          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#7a1c28]">
            {BIRTHDAY_LETTER.recipient}
          </h3>
          <p className="text-base sm:text-lg font-bold font-rounded text-amber-900 mt-1">
            {BIRTHDAY_LETTER.salutation}
          </p>
        </div>

        {/* Letter Body Paragraphs - Simple, Elegant, Easy to read Lora Serif font */}
        <div className="space-y-4 text-base sm:text-lg font-serif text-slate-900 leading-relaxed font-medium">
          {BIRTHDAY_LETTER.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Closing & Signature */}
        <div className="mt-8 pt-4 border-t border-amber-900/20 text-right">
          <p className="text-base font-serif text-amber-950 font-medium italic">
            {BIRTHDAY_LETTER.closing}
          </p>
          <p className="text-lg sm:text-xl font-serif font-bold text-[#7a1c28] mt-1">
            {BIRTHDAY_LETTER.signature}
          </p>
        </div>
      </motion.div>

      {/* Back Button */}
      <div className="mb-4">
        <BackButton onClick={onBack} />
      </div>
    </div>
  );
}

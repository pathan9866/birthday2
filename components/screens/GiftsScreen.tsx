'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Card3DTilt from '../UI/Card3DTilt';
import FloatingGiftBox3D from '../3d/FloatingGiftBox3D';
import DoraemonIntroOverlay from '../UI/DoraemonIntroOverlay';
import { Images, Cake, FolderHeart, MailOpen, Sparkles } from 'lucide-react';

interface GiftsScreenProps {
  onSelectGift: (screenId: 'gallery' | 'cake' | 'memories' | 'letter') => void;
}

const GIFTS = [
  {
    id: 'gallery',
    title: 'Photo Gallery',
    subtitle: '7 Unforgettable Moments',
    icon: Images,
    boxColor: '#7a1c28',
    ribbonColor: '#fbbf24',
    badge: 'Gift 01',
  },
  {
    id: 'cake',
    title: 'The Cake',
    subtitle: 'Blow Your Candles',
    icon: Cake,
    boxColor: '#9f1239',
    ribbonColor: '#f9a8d4',
    badge: 'Gift 02',
  },
  {
    id: 'memories',
    title: 'The Memories',
    subtitle: 'Chapters of Our Love',
    icon: FolderHeart,
    boxColor: '#881337',
    ribbonColor: '#fbbf24',
    badge: 'Gift 03',
  },
  {
    id: 'letter',
    title: 'The Letter',
    subtitle: 'A Heartfelt Birthday Note',
    icon: MailOpen,
    boxColor: '#4c0519',
    ribbonColor: '#f43f5e',
    badge: 'Gift 04',
  },
] as const;

export default function GiftsScreen({ onSelectGift }: GiftsScreenProps) {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
      {/* Temporary Non-Destructive Birthday Doraemon Overlay */}
      <DoraemonIntroOverlay />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-10"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#fbbf24]/10 border border-[#fbbf24]/30 text-[#fbbf24] text-xs font-bold uppercase tracking-widest mb-4">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Happy Birthday</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-rounded text-[#fffdfa] tracking-tight drop-shadow-md mb-3">
          CHOOSE YOUR GIFT!
        </h1>
        <p className="text-lg sm:text-xl font-script text-[#f9a8d4] font-medium">
          There are 4 surprises for you
        </p>
      </motion.div>

      {/* 4 Gifts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl mx-auto px-2">
        {GIFTS.map((gift, idx) => {
          const IconComp = gift.icon;
          return (
            <motion.div
              key={gift.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card3DTilt
                onClick={() => onSelectGift(gift.id as any)}
                className="group relative rounded-3xl p-4 transition-all duration-300 hover:scale-105"
              >
                {/* Badge */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 px-3 py-1 rounded-full bg-[#7a1c28]/90 border border-[#fbbf24]/40 text-xs font-semibold text-[#fbbf24] shadow-md">
                  {gift.badge}
                </div>

                {/* 3D Walking Penguin Holding Gift (Frameless) */}
                <FloatingGiftBox3D boxColor={gift.boxColor} ribbonColor={gift.ribbonColor} />

                {/* Content with Dedicated Icon */}
                <div className="text-center mt-1">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#7a1c28] border border-[#fbbf24]/40 mb-2 group-hover:scale-110 group-hover:bg-[#fbbf24] group-hover:text-[#2a080d] transition-all duration-300 text-[#fbbf24] shadow-lg">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold font-rounded text-[#fffdfa] group-hover:text-[#fbbf24] transition-colors">
                    {gift.title}
                  </h3>
                  <p className="text-xs text-[#f9a8d4]/80 mt-0.5 font-sans">
                    {gift.subtitle}
                  </p>
                </div>

                {/* Bottom Open CTA */}
                <div className="mt-4 text-center">
                  <span className="inline-block w-full py-2.5 rounded-2xl btn-gold-3d text-xs uppercase tracking-wider font-bold">
                    Open Surprise ✨
                  </span>
                </div>
              </Card3DTilt>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

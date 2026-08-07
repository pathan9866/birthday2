'use client';

import React from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';

interface FramePhotoProps {
  src: string;
  alt?: string;
  variant?: 'gallery' | 'memories';
}

export default function FramePhoto({ src, alt = 'Birthday Photo', variant = 'gallery' }: FramePhotoProps) {
  if (variant === 'memories') {
    return (
      <div className="relative p-4 rounded-3xl bg-gradient-to-b from-[#7a1c28] to-[#4a0e17] border-4 border-[#f43f5e] shadow-2xl shadow-rose-950/60 max-w-md mx-auto transform transition-all duration-300 hover:scale-[1.02]">
        {/* Heart Accents on corners */}
        <Heart className="absolute -top-3 -left-3 w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-md animate-pulse" />
        <Heart className="absolute -top-3 -right-3 w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-md animate-pulse delay-150" />
        <Heart className="absolute -bottom-3 -left-3 w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-md animate-pulse delay-300" />
        <Heart className="absolute -bottom-3 -right-3 w-8 h-8 text-rose-500 fill-rose-500 drop-shadow-md animate-pulse delay-500" />

        {/* Photo Container */}
        <div className="relative w-full h-[260px] sm:h-[380px] rounded-2xl overflow-hidden border-2 border-white/20 shadow-inner">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 500px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative p-3 sm:p-5 rounded-3xl bg-gradient-to-b from-[#3a151b] via-[#4a0e17] to-[#2a080d] border-4 border-[#fbbf24]/50 shadow-[0_25px_60px_rgba(0,0,0,0.8)] max-w-md mx-auto">
      {/* Outer 3D Bevel Trim */}
      <div className="p-2 sm:p-3 rounded-2xl bg-[#1a0508] border border-[#fbbf24]/20 shadow-inner">
        {/* Photo Canvas */}
        <div className="relative w-full h-[260px] sm:h-[380px] rounded-xl overflow-hidden border border-amber-200/30">
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
            sizes="(max-width: 768px) 100vw, 500px"
            priority
          />
          {/* Subtle Frame Highlight */}
          <div className="absolute inset-0 border-2 border-white/10 rounded-xl pointer-events-none" />
        </div>
      </div>
      {/* 3D Frame Stand Base Glow */}
      <div className="w-3/4 h-2 mx-auto mt-2 rounded-full bg-gradient-to-r from-transparent via-[#fbbf24]/40 to-transparent blur-sm" />
    </div>
  );
}

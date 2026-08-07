'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface BackButtonProps {
  onClick: () => void;
}

export default function BackButton({ onClick }: BackButtonProps) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#7a1c28]/60 hover:bg-[#7a1c28] border border-[#fbbf24]/30 hover:border-[#fbbf24] text-[#fffdfa] hover:text-[#fbbf24] font-semibold text-sm transition-all duration-300 shadow-lg hover:shadow-pink-500/20 active:scale-95"
    >
      <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
      <span>Back to the gifts</span>
    </button>
  );
}

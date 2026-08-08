'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';

interface Character2DProps {
  stage: string;
  treeGrowthProgress: number; // 0 to 1
  onHandPosChange?: (pos: { x: number; y: number }) => void;
}

export default function Character2D({ stage, treeGrowthProgress, onHandPosChange }: Character2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isFacingAway = stage === 'FACING_AWAY';

  // Calculate Character Opacity during synchronized Tree Growth Dissolve (0 to 1)
  // 0 - 20%: Fully visible (1)
  // 20 - 50%: Starts fading (1 -> 0.6)
  // 50 - 80%: Disperses into particles (0.6 -> 0)
  // 80 - 100%: Completely invisible (0)
  let characterOpacity = 1;
  if (treeGrowthProgress > 0.2) {
    if (treeGrowthProgress <= 0.5) {
      characterOpacity = 1 - ((treeGrowthProgress - 0.2) / 0.3) * 0.4;
    } else if (treeGrowthProgress <= 0.8) {
      characterOpacity = 0.6 - ((treeGrowthProgress - 0.5) / 0.3) * 0.6;
    } else {
      characterOpacity = 0;
    }
  }

  // Report Hand Position for Rose placement
  useEffect(() => {
    if (onHandPosChange) {
      if (isFacingAway) {
        onHandPosChange({ x: 50, y: 62 }); // Behind back
      } else {
        onHandPosChange({ x: 58, y: 55 }); // Extended forward
      }
    }
  }, [stage, isFacingAway, onHandPosChange]);

  // Particle Dissolve Canvas Animation
  useEffect(() => {
    if (treeGrowthProgress < 0.2 || treeGrowthProgress > 0.9) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; alpha: number }> = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 160,
        y: canvas.height * 0.6 + (Math.random() - 0.5) * 200,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -Math.random() * 2.5 - 1.0,
        radius: Math.random() * 3 + 1,
        alpha: Math.random() * 0.8,
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.008;

        if (p.alpha <= 0) {
          p.x = canvas.width * 0.5 + (Math.random() - 0.5) * 160;
          p.y = canvas.height * 0.6 + (Math.random() - 0.5) * 200;
          p.alpha = Math.random() * 0.8;
        }

        ctx.fillStyle = `rgba(251, 191, 36, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [treeGrowthProgress]);

  if (characterOpacity <= 0) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
      {/* Canvas for Particle Dissolve Effect */}
      {treeGrowthProgress > 0.15 && treeGrowthProgress < 0.9 && (
        <canvas
          ref={canvasRef}
          width={400}
          height={600}
          className="absolute z-20 pointer-events-none"
        />
      )}

      {/* 2D Illustrated Character Container */}
      <motion.div
        animate={{
          rotateY: isFacingAway ? 180 : 0,
          scale: characterOpacity > 0 ? 1 : 0.8,
        }}
        transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
        style={{ opacity: characterOpacity, perspective: 1000 }}
        className="relative w-64 h-[420px] sm:w-80 sm:h-[500px] flex flex-col items-center"
      >
        <svg viewBox="0 0 240 380" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
          {/* Hair - Voluminous Wavy Style matching photo */}
          <path
            d="M85 65 C80 30 110 15 120 15 C130 15 160 30 155 65 C162 45 150 25 120 20 C90 25 78 45 85 65Z"
            fill="#1a110b"
          />
          <path
            d="M92 48 C90 32 110 24 120 24 C130 24 150 32 148 48 C152 38 142 28 120 26 C98 28 88 38 92 48Z"
            fill="#2c1d12"
          />

          {/* Head & Face */}
          <rect x="98" y="52" width="44" height="52" rx="22" fill="#e0a882" />

          {/* Facing Front: Sunglasses & Facial Details */}
          {!isFacingAway && (
            <g>
              {/* Black Sunglasses matching photo */}
              <rect x="94" y="66" width="52" height="18" rx="4" fill="#111111" />
              <rect x="97" y="69" width="21" height="12" rx="2" fill="#080808" />
              <rect x="122" y="69" width="21" height="12" rx="2" fill="#080808" />
              {/* Nose & Mouth */}
              <path d="M120 86 L118 90 H122 Z" fill="#c48a62" />
              <path d="M114 96 Q120 100 126 96" stroke="#9e6642" strokeWidth="2" strokeLinecap="round" />
            </g>
          )}

          {/* Facing Away: Back Hair Coverage */}
          {isFacingAway && (
            <rect x="96" y="50" width="48" height="45" rx="10" fill="#1a110b" />
          )}

          {/* Torso - Brown Plaid Checkered Long Sleeve Shirt */}
          <path d="M72 104 L168 104 L176 220 L64 220 Z" fill="#8b5a2b" />

          {/* Plaid Pattern Lines */}
          <path d="M96 104 V220 M120 104 V220 M144 104 V220" stroke="#f5e6d3" strokeWidth="3" strokeDasharray="6 6" />
          <path d="M64 135 H176 M64 165 H176 M64 195 H176" stroke="#f5e6d3" strokeWidth="3" strokeDasharray="6 6" />
          <path d="M84 104 V220 M156 104 V220" stroke="#3d2314" strokeWidth="4" />

          {/* Back Emblem / Flame Graphic from photo when Facing Away */}
          {isFacingAway && (
            <g transform="translate(100, 140)">
              <circle cx="20" cy="20" r="18" fill="#ea580c" />
              <path d="M14 26 C12 18 16 12 20 8 C24 12 28 18 26 26 Z" fill="#fbbf24" />
            </g>
          )}

          {/* Folded Collar */}
          <path d="M102 104 L120 120 L138 104" stroke="#5c3a1b" strokeWidth="4" fill="none" />

          {/* Left Arm */}
          <path d="M72 108 Q52 140 58 190" stroke="#8b5a2b" strokeWidth="18" strokeLinecap="round" />

          {/* Right Arm (Holding Rose when Facing Front) */}
          <path
            d={isFacingAway ? "M168 108 Q188 140 182 190" : "M168 108 Q195 150 160 175"}
            stroke="#8b5a2b"
            strokeWidth="18"
            strokeLinecap="round"
          />

          {/* Legs - Blue Denim Jeans */}
          <path d="M80 220 L76 340 H112 L116 220 Z" fill="#1d4ed8" />
          <path d="M124 220 L128 340 H164 L160 220 Z" fill="#1e40af" />
          <path d="M80 220 H160 V230 H80 Z" fill="#1e3a8a" />

          {/* Shoes - Clean White Sneakers */}
          <rect x="70" y="340" width="44" height="18" rx="6" fill="#f8fafc" />
          <rect x="126" y="340" width="44" height="18" rx="6" fill="#f8fafc" />
        </svg>
      </motion.div>
    </div>
  );
}

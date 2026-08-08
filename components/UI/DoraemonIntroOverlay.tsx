'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function DoraemonIntroOverlay() {
  const [isVisible, setIsVisible] = useState(false);
  const [isDissolving, setIsDissolving] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Only play ONCE after login & clicking the gift box
    const hasShown = sessionStorage.getItem('doraemon_shown');
    if (hasShown === 'true') {
      setIsVisible(false);
      return;
    }

    // Mark as shown for the rest of this session
    sessionStorage.setItem('doraemon_shown', 'true');
    setIsVisible(true);

    // Stage 1: Doraemon presents birthday message for 3.5 seconds
    const dissolveTimer = setTimeout(() => {
      setIsDissolving(true);
    }, 3600);

    // Stage 2: Completely unmount overlay after particle dissolve completes (5.2s)
    const unmountTimer = setTimeout(() => {
      setIsVisible(false);
    }, 5200);

    return () => {
      clearTimeout(dissolveTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  // Particle Dissolve Canvas Renderer
  useEffect(() => {
    if (!isDissolving) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number; alpha: number; color: string }> = [];
    const colors = ['#3b82f6', '#fbbf24', '#f43f5e', '#ffffff', '#60a5fa'];

    for (let i = 0; i < 90; i++) {
      particles.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 220,
        y: canvas.height * 0.5 + (Math.random() - 0.5) * 260,
        vx: (Math.random() - 0.5) * 2.0,
        vy: -Math.random() * 3.0 - 1.0,
        radius: Math.random() * 3.5 + 1.5,
        alpha: Math.random() * 0.9,
        color: colors[i % colors.length],
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.007;

        if (p.alpha <= 0) {
          p.x = canvas.width * 0.5 + (Math.random() - 0.5) * 220;
          p.y = canvas.height * 0.5 + (Math.random() - 0.5) * 260;
          p.alpha = Math.random() * 0.9;
        }

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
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
  }, [isDissolving]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isDissolving ? 0 : 1 }}
          exit={{ opacity: 0, filter: 'blur(12px)' }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md pointer-events-auto"
          onClick={() => setIsVisible(false)} // Tap anywhere to dismiss early
        >
          {/* Canvas for Particle Dissolve Effect */}
          {isDissolving && (
            <canvas
              ref={canvasRef}
              width={500}
              height={600}
              className="absolute z-30 pointer-events-none"
            />
          )}

          {/* Soft Ambient Background Glow */}
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="w-96 h-96 rounded-full bg-gradient-to-tr from-blue-600/30 via-pink-500/30 to-amber-400/30 blur-3xl"
            />
          </div>

          {/* Elegant Birthday Greeting Banner */}
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.85 }}
            animate={{ opacity: isDissolving ? 0 : 1, y: isDissolving ? -20 : 0, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mb-8 glass-panel px-8 py-3.5 rounded-full flex items-center gap-3 border border-pink-400/40 bg-[#7a1c28]/60 shadow-2xl"
          >
            <Sparkles className="w-6 h-6 text-[#fbbf24] animate-pulse" />
            <span className="text-xl sm:text-2xl font-bold font-rounded text-white drop-shadow-md">
              Happy Birthday! 🎂❤️
            </span>
            <Heart className="w-6 h-6 text-rose-400 fill-rose-400 animate-bounce" />
          </motion.div>

          {/* Authentic Doraemon Artwork matching reference photo */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{
              opacity: isDissolving ? 0 : 1,
              y: isDissolving ? -20 : 0,
              scale: isDissolving ? 0.95 : 1,
            }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative w-56 h-56 sm:w-72 sm:h-72 drop-shadow-2xl"
          >
            <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              {/* Outer Blue Head & Body */}
              <circle cx="120" cy="110" r="100" fill="#0096e6" stroke="#005b8e" strokeWidth="4" />
              <path d="M40 185 Q120 170 200 185 V230 H40 Z" fill="#0096e6" />

              {/* Inner White Face Oval */}
              <ellipse cx="120" cy="120" rx="82" ry="70" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />

              {/* Cute Rosy Blush Cheeks from Reference Image */}
              <ellipse cx="65" cy="130" rx="22" ry="14" fill="#fca5a5" opacity="0.65" />
              <ellipse cx="175" cy="130" rx="22" ry="14" fill="#fca5a5" opacity="0.65" />

              {/* Big Expressive Eyes */}
              <ellipse cx="96" cy="70" rx="22" ry="32" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />
              <ellipse cx="144" cy="70" rx="22" ry="32" fill="#ffffff" stroke="#1e293b" strokeWidth="3.5" />

              {/* Black Pupils looking slightly up/surprised matching reference */}
              <ellipse cx="102" cy="70" rx="6" ry="10" fill="#0f172a" />
              <ellipse cx="138" cy="70" rx="6" ry="10" fill="#0f172a" />
              <circle cx="104" cy="66" r="2.5" fill="#ffffff" />
              <circle cx="140" cy="66" r="2.5" fill="#ffffff" />

              {/* Red Round Nose with Shine Highlight */}
              <circle cx="120" cy="98" r="14" fill="#e60012" stroke="#99000c" strokeWidth="2" />
              <circle cx="116" cy="94" r="4.5" fill="#ffffff" opacity="0.85" />

              {/* Nose Line to Mouth */}
              <line x1="120" y1="112" x2="120" y2="152" stroke="#1e293b" strokeWidth="3.5" />

              {/* 3 Pairs of Whiskers */}
              <line x1="38" y1="106" x2="88" y2="112" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <line x1="32" y1="124" x2="86" y2="124" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <line x1="38" y1="142" x2="88" y2="136" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

              <line x1="202" y1="106" x2="152" y2="112" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <line x1="208" y1="124" x2="154" y2="124" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
              <line x1="202" y1="142" x2="152" y2="136" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />

              {/* Open Surprised Mouth matching reference */}
              <ellipse cx="120" cy="165" rx="16" ry="18" fill="#e60012" stroke="#1e293b" strokeWidth="3" />
              <path d="M108 172 Q120 180 132 172" fill="#f97316" />

              {/* Red Collar & Gold Bell */}
              <rect x="52" y="194" width="136" height="16" rx="8" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
              <circle cx="120" cy="214" r="14" fill="#ffcc00" stroke="#b45309" strokeWidth="2.5" />
              <circle cx="120" cy="214" r="3" fill="#78350f" />
              <line x1="120" y1="217" x2="120" y2="228" stroke="#78350f" strokeWidth="2" />
            </svg>
          </motion.div>

          <p className="mt-6 text-xs font-semibold text-pink-200/80 animate-pulse">
            Tap anywhere to dismiss ✨
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Delete, Sparkles, Heart } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [passcode, setPasscode] = useState<string>('');
  const [isError, setIsError] = useState<boolean>(false);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const handleKeyPress = (digit: string) => {
    if (passcode.length >= 4 || isSuccess) return;
    setIsError(false);
    const newPass = passcode + digit;
    setPasscode(newPass);

    if (newPass.length === 4) {
      if (newPass === '0908') {
        setIsSuccess(true);
        setTimeout(() => {
          onUnlock();
        }, 800);
      } else {
        setTimeout(() => {
          setIsError(true);
          setTimeout(() => {
            setPasscode('');
          }, 600);
        }, 200);
      }
    }
  };

  const handleDelete = () => {
    if (isSuccess) return;
    setIsError(false);
    setPasscode((prev) => prev.slice(0, -1));
  };

  return (
    <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-sm glass-panel p-6 sm:p-8 rounded-3xl text-center shadow-2xl relative overflow-hidden"
      >
        {/* Top Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f9a8d4]/10 border border-[#f9a8d4]/30 text-[#f9a8d4] text-xs font-semibold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Surprise Lock Screen</span>
        </div>

        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7a1c28] to-[#fbbf24] flex items-center justify-center shadow-lg shadow-pink-500/20">
            {isSuccess ? (
              <Heart className="w-7 h-7 text-white fill-white animate-bounce" />
            ) : (
              <Lock className="w-7 h-7 text-white" />
            )}
          </div>
        </div>

        <h1 className="text-2xl font-bold font-rounded text-[#fffdfa] mb-1">Enter Passcode</h1>
        <p className="text-xs text-[#f9a8d4]/80 mb-8 font-sans">
          Hint: A special date in September (0908) ❤️
        </p>

        {/* Passcode Boxes (4 Boxes) */}
        <motion.div
          animate={isError ? { x: [-12, 12, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          className="flex justify-center gap-3.5 mb-8"
        >
          {[0, 1, 2, 3].map((index) => {
            const isFilled = passcode.length > index;
            return (
              <motion.div
                key={index}
                animate={
                  isSuccess
                    ? { scale: [1, 1.25, 1], backgroundColor: '#fbbf24', borderColor: '#fbbf24' }
                    : isFilled
                    ? { scale: [1, 1.1, 1] }
                    : {}
                }
                transition={{ duration: 0.2, delay: index * 0.05 }}
                className={`w-12 h-14 rounded-xl border-2 flex items-center justify-center text-xl font-bold transition-all duration-200 ${
                  isFilled
                    ? 'border-[#fbbf24] bg-[#7a1c28]/80 text-[#fbbf24] shadow-md shadow-amber-500/20'
                    : 'border-white/20 bg-black/20 text-transparent'
                }`}
              >
                {isFilled ? '❤' : ''}
              </motion.div>
            );
          })}
        </motion.div>

        {/* Error message */}
        <AnimatePresence>
          {isError && (
            <motion.p
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs font-semibold text-rose-400 mb-4"
            >
              Wrong passcode, try again! 🔐
            </motion.p>
          )}
        </AnimatePresence>

        {/* 3D Keypad Grid (0-9 + Backspace) */}
        <div className="grid grid-cols-3 gap-3.5 max-w-[260px] mx-auto">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
            <button
              key={digit}
              onClick={() => handleKeyPress(digit)}
              className="btn-3d w-full h-13 rounded-2xl flex items-center justify-center text-lg font-bold font-rounded text-[#fffdfa] hover:text-[#fbbf24]"
            >
              {digit}
            </button>
          ))}
          <div className="w-full h-13" /> {/* Spacer */}
          <button
            onClick={() => handleKeyPress('0')}
            className="btn-3d w-full h-13 rounded-2xl flex items-center justify-center text-lg font-bold font-rounded text-[#fffdfa] hover:text-[#fbbf24]"
          >
            0
          </button>
          <button
            onClick={handleDelete}
            className="btn-3d w-full h-13 rounded-2xl flex items-center justify-center text-[#f9a8d4] hover:text-white"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}

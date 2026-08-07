'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';

// Dynamic SSR-safe imports for R3F and screen components
const BackgroundParticles = dynamic(() => import('../components/3d/BackgroundParticles'), { ssr: false });
const LockScreen = dynamic(() => import('../components/screens/LockScreen'), { ssr: false });
const GiftsScreen = dynamic(() => import('../components/screens/GiftsScreen'), { ssr: false });
const PhotoGalleryScreen = dynamic(() => import('../components/screens/PhotoGalleryScreen'), { ssr: false });
const CakeScreen = dynamic(() => import('../components/screens/CakeScreen'), { ssr: false });
const MemoriesScreen = dynamic(() => import('../components/screens/MemoriesScreen'), { ssr: false });
const LetterScreen = dynamic(() => import('../components/screens/LetterScreen'), { ssr: false });

type ScreenType = 'lock' | 'gifts' | 'gallery' | 'cake' | 'memories' | 'letter';

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('lock');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const savedState = localStorage.getItem('birthday_unlocked_session');
    if (savedState === 'true') {
      setCurrentScreen('gifts');
    }
  }, []);

  const handleUnlock = () => {
    localStorage.setItem('birthday_unlocked_session', 'true');
    setCurrentScreen('gifts');
  };

  const handleSelectGift = (screen: 'gallery' | 'cake' | 'memories' | 'letter') => {
    setCurrentScreen(screen);
  };

  const handleBackToGifts = () => {
    setCurrentScreen('gifts');
  };

  if (!isMounted) return null;

  return (
    <main className="relative min-h-screen bg-[#2a080d] text-[#fffdfa] overflow-hidden selection:bg-[#fbbf24] selection:text-[#2a080d]">
      {/* Global 3D Background Particles */}
      <BackgroundParticles />

      {/* Screen Router with Framer Motion AnimatePresence */}
      <AnimatePresence mode="wait">
        {currentScreen === 'lock' && (
          <motion.div
            key="lock"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.4 }}
          >
            <LockScreen onUnlock={handleUnlock} />
          </motion.div>
        )}

        {currentScreen === 'gifts' && (
          <motion.div
            key="gifts"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <GiftsScreen onSelectGift={handleSelectGift} />
          </motion.div>
        )}

        {currentScreen === 'gallery' && (
          <motion.div
            key="gallery"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <PhotoGalleryScreen onBack={handleBackToGifts} />
          </motion.div>
        )}

        {currentScreen === 'cake' && (
          <motion.div
            key="cake"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <CakeScreen onBack={handleBackToGifts} />
          </motion.div>
        )}

        {currentScreen === 'memories' && (
          <motion.div
            key="memories"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <MemoriesScreen onBack={handleBackToGifts} />
          </motion.div>
        )}

        {currentScreen === 'letter' && (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
          >
            <LetterScreen onBack={handleBackToGifts} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

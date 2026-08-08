'use client';

import React, { useState, useEffect, useRef } from 'react';
import Character2D from './Character2D';
import Rose2D from './Rose2D';
import HeartTree2D from './HeartTree2D';
import GiftBox2D from './GiftBox2D';
import Cinematic2DUI from './Cinematic2DUI';

interface Birthday2DExperienceProps {
  onComplete: () => void;
}

type StageState =
  | 'FACING_AWAY'
  | 'TURNING'
  | 'REVEALING_ROSE'
  | 'ROSE_READY'
  | 'ROSE_PLANTING'
  | 'TREE_GROWING'
  | 'GIFT_FALLING'
  | 'GIFT_READY'
  | 'GIFT_OPENING'
  | 'COMPLETE';

export default function Birthday2DExperience({ onComplete }: Birthday2DExperienceProps) {
  const [stage, setStage] = useState<StageState>('FACING_AWAY');
  const [handPos, setHandPos] = useState<{ x: number; y: number }>({ x: 50, y: 62 });
  const [treeGrowth, setTreeGrowth] = useState<number>(0);

  const animFrameRef = useRef<number | null>(null);

  // 1. Initial Intro Sequence Timeline
  useEffect(() => {
    // Stage 1: Facing away for 1.5s
    const timer1 = setTimeout(() => {
      setStage('TURNING');
    }, 1500);

    // Stage 2: Turn around for 1.5s
    const timer2 = setTimeout(() => {
      setStage('REVEALING_ROSE');
    }, 3000);

    // Stage 3: Reveal rose for 1.0s
    const timer3 = setTimeout(() => {
      setStage('ROSE_READY');
    }, 4000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  // 2. Rose Click Handler -> Plant & Grow Tree
  const handleRoseClick = () => {
    if (stage !== 'ROSE_READY') return;
    setStage('ROSE_PLANTING');

    setTimeout(() => {
      setStage('TREE_GROWING');

      // Animate 2D Tree Growth & Character Dissolve (0 to 1 over 5 seconds)
      const startTime = performance.now();
      const duration = 5000;

      const animateGrowth = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        setTreeGrowth(progress);

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animateGrowth);
        } else {
          // Tree complete, character fully dissolved!
          // 1s Pause before 2D Gift Box drops
          setTimeout(() => {
            setStage('GIFT_FALLING');
            setTimeout(() => {
              setStage('GIFT_READY');
            }, 1200);
          }, 1000);
        }
      };

      animFrameRef.current = requestAnimationFrame(animateGrowth);
    }, 800);
  };

  // 3. Gift Box Click Handler -> Opening Transition -> Complete
  const handleOpenGift = () => {
    if (stage !== 'GIFT_READY') return;
    setStage('GIFT_OPENING');

    setTimeout(() => {
      setStage('COMPLETE');
      onComplete();
    }, 1400);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#e5dec9] selection:bg-[#fbbf24]">
      {/* 2D White Villa Mansion Architecture Background matching photo */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f7f5f0] via-[#ebe6dc] to-[#d8cfba] z-0">
        {/* Villa Wall Archways & Decorative Balcony */}
        <div className="absolute inset-x-0 top-0 h-40 border-b-8 border-[#ded7ca] bg-[#f0ebd9]/80 flex justify-around items-end pb-2 px-8">
          {Array.from({ length: 24 }).map((_, idx) => (
            <div key={idx} className="w-1.5 h-16 bg-[#1f2937] rounded-t-sm" />
          ))}
        </div>
        <div className="absolute top-44 inset-x-0 flex justify-center gap-16 opacity-30">
          <div className="w-48 h-64 border-4 border-amber-900/30 rounded-t-full bg-amber-100/20" />
          <div className="w-48 h-64 border-4 border-amber-900/30 rounded-t-full bg-amber-100/20" />
          <div className="w-48 h-64 border-4 border-amber-900/30 rounded-t-full bg-amber-100/20" />
        </div>
        {/* Ground Tiled Floor */}
        <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[#d4cebe] border-t-4 border-[#c2bcae]" />
      </div>

      {/* Overlay UI for prompts & stage transitions */}
      <Cinematic2DUI stage={stage} />

      {/* 2D Illustrated Character (Matching reference photo) */}
      <Character2D
        stage={stage}
        treeGrowthProgress={treeGrowth}
        onHandPosChange={setHandPos}
      />

      {/* Detailed 2D Rose */}
      <Rose2D
        stage={stage}
        handPosition={handPos}
        onClickRose={handleRoseClick}
      />

      {/* 2D Botanical Heart Tree Growth */}
      <HeartTree2D growthProgress={treeGrowth} />

      {/* 2D Illustrated Gift Box */}
      <GiftBox2D stage={stage} onOpenGift={handleOpenGift} />
    </div>
  );
}

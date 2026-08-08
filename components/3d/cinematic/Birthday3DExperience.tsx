'use client';

import React, { useState, useEffect, useRef } from 'react';
import SceneCanvas from './SceneCanvas';
import Character3D from './Character3D';
import Flower3D from './Flower3D';
import HeartTree3D from './HeartTree3D';
import GiftBox3D from './GiftBox3D';
import CinematicUI from './CinematicUI';

interface Birthday3DExperienceProps {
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

export default function Birthday3DExperience({ onComplete }: Birthday3DExperienceProps) {
  const [stage, setStage] = useState<StageState>('FACING_AWAY');
  const [handPos, setHandPos] = useState<[number, number, number]>([0.2, 0, -0.4]);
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

      // Animate Tree Growth & Character Dissolve (0 to 1 over 5 seconds)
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
          // 1s Pause before Gift Box drops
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
    <div className="relative w-full h-screen overflow-hidden">
      {/* Overlay UI for prompts & stage transitions */}
      <CinematicUI stage={stage} />

      {/* 3D Scene Canvas */}
      <SceneCanvas stage={stage}>
        {/* 3D Character (Meshy generator & reference photo styling) */}
        <Character3D
          stage={stage}
          treeGrowthProgress={treeGrowth}
          onHandPosChange={setHandPos}
        />

        {/* 3D Rose held by character, revealed & planted */}
        <Flower3D
          stage={stage}
          handPosition={handPos}
          onClickFlower={handleRoseClick}
        />

        {/* Authentic 3D Heart Tree botanical growth */}
        <HeartTree3D growthProgress={treeGrowth} />

        {/* 3D Gift Box falling & opening animation */}
        <GiftBox3D stage={stage} onOpenGift={handleOpenGift} />
      </SceneCanvas>
    </div>
  );
}

'use client';

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import confetti from 'canvas-confetti';
import { Sparkles, Gift, MousePointerClick } from 'lucide-react';

interface TreeSceneScreenProps {
  onComplete: () => void;
}

// -------------------------------------------------------------
// 1. ROMANTIC BOTANICAL 3D HEART TREE COMPONENT
// Hierarchy: TRUNK -> LARGE BRANCH -> SMALL BRANCH -> TWIG -> LEAF STEM -> HEART LEAF
// -------------------------------------------------------------
function HeartTree3D({ growthProgress }: { growthProgress: number }) {
  const groupRef = useRef<THREE.Group>(null);

  // Extrude 3D Organic Heart Leaf Geometry
  const leafGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const x = 0, y = 0;
    shape.moveTo(x + 0.12, y + 0.12);
    shape.bezierCurveTo(x + 0.12, y + 0.12, x + 0.09, y, x, y);
    shape.bezierCurveTo(x - 0.14, y, x - 0.14, y + 0.18, x - 0.14, y + 0.18);
    shape.bezierCurveTo(x - 0.14, y + 0.28, x - 0.05, y + 0.38, x + 0.12, y + 0.48);
    shape.bezierCurveTo(x + 0.29, y + 0.38, x + 0.38, y + 0.28, x + 0.38, y + 0.18);
    shape.bezierCurveTo(x + 0.38, y + 0.18, x + 0.38, y, x + 0.24, y);
    shape.bezierCurveTo(x + 0.17, y, x + 0.12, y + 0.12, x + 0.12, y + 0.12);

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelSegments: 2,
      steps: 1,
      bevelSize: 0.01,
      bevelThickness: 0.01,
    });
  }, []);

  // Generate Twig and Leaf Data with Explicit Stem Attachment & Romantic Color Palette
  const heartLeaves = useMemo(() => {
    const items = [];
    const count = 125;
    // Rich romantic color palette matching reference artwork
    const colors = ['#be123c', '#e11d48', '#f43f5e', '#f9a8d4', '#fbbf24', '#9f1239'];

    for (let i = 0; i < count; i++) {
      const tAngle = Math.random() * Math.PI * 2;
      const radiusScale = 0.125 + Math.random() * 0.075;

      const hx = 16 * Math.pow(Math.sin(tAngle), 3) * radiusScale;
      const hy = (13 * Math.cos(tAngle) - 5 * Math.cos(2 * tAngle) - 2 * Math.cos(3 * tAngle) - Math.cos(4 * tAngle)) * radiusScale;
      const hz = (Math.random() - 0.5) * 1.5;

      items.push({
        id: i,
        pos: [hx, 2.35 + hy, hz] as [number, number, number],
        scale: 0.42 + Math.random() * 0.48,
        rot: [(Math.random() - 0.5) * 0.85, (Math.random() - 0.5) * 1.3, (Math.random() - 0.5) * 0.85] as [number, number, number],
        color: colors[i % colors.length],
        delay: 0.2 + (i / count) * 0.6,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    if (growthProgress > 0.5) {
      groupRef.current.rotation.y = Math.sin(t * 0.8) * 0.04;
    }
  });

  const trunkScaleY = Math.min(1, growthProgress * 1.3);
  const primaryBranchScale = Math.max(0, (growthProgress - 0.18) * 1.3);
  const twigScale = Math.max(0, (growthProgress - 0.32) * 1.5);

  return (
    <group ref={groupRef} position={[0, -2.15, 0]}>
      {/* 1. Irregular Organic Wood Trunk */}
      <group scale={[trunkScaleY > 0 ? 1 : 0, trunkScaleY, trunkScaleY > 0 ? 1 : 0]}>
        <mesh position={[0, 1.15, 0]}>
          <cylinderGeometry args={[0.13, 0.34, 2.3, 16]} />
          <meshStandardMaterial color="#3d2314" roughness={0.85} metalness={0.1} />
        </mesh>

        {/* 2. Large Primary & Secondary Branches */}
        <group scale={[primaryBranchScale, primaryBranchScale, primaryBranchScale]}>
          <mesh position={[-0.48, 1.85, 0]} rotation={[0, 0, 0.54]}>
            <cylinderGeometry args={[0.085, 0.15, 1.35, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.85} />
          </mesh>
          <mesh position={[0.48, 1.85, 0]} rotation={[0, 0, -0.54]}>
            <cylinderGeometry args={[0.085, 0.15, 1.35, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.85} />
          </mesh>
          <mesh position={[0, 1.95, -0.26]} rotation={[-0.36, 0, 0]}>
            <cylinderGeometry args={[0.075, 0.13, 1.15, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.85} />
          </mesh>

          {/* 3. Small Twigs extending from branches */}
          <group scale={[twigScale, twigScale, twigScale]}>
            <mesh position={[-0.88, 2.25, 0.1]} rotation={[0.2, 0, 0.76]}>
              <cylinderGeometry args={[0.042, 0.072, 0.85, 8]} />
              <meshStandardMaterial color="#4a2e12" roughness={0.8} />
            </mesh>
            <mesh position={[0.88, 2.25, 0.1]} rotation={[0.2, 0, -0.76]}>
              <cylinderGeometry args={[0.042, 0.072, 0.85, 8]} />
              <meshStandardMaterial color="#4a2e12" roughness={0.8} />
            </mesh>
            <mesh position={[0, 2.35, 0.22]} rotation={[0.3, 0, 0]}>
              <cylinderGeometry args={[0.038, 0.062, 0.72, 8]} />
              <meshStandardMaterial color="#4a2e12" roughness={0.8} />
            </mesh>
          </group>
        </group>
      </group>

      {/* 4. Leaf Stems & Heart-shaped Leaves Attached to Twig Endpoints */}
      {heartLeaves.map((leaf) => {
        const leafProgress = Math.max(0, Math.min(1, (growthProgress - leaf.delay) * 4));
        if (leafProgress <= 0) return null;

        const currentScale = leaf.scale * leafProgress;

        return (
          <group
            key={leaf.id}
            position={leaf.pos}
            rotation={leaf.rot}
            scale={[currentScale, currentScale, currentScale]}
          >
            {/* Fine Leaf Stem (Petiole) connecting Branch/Twig Tip to Leaf Cleft Base */}
            <mesh position={[0, -0.07, 0]} rotation={[0.15, 0, 0]}>
              <cylinderGeometry args={[0.009, 0.009, 0.14, 6]} />
              <meshStandardMaterial color="#2d4a1d" roughness={0.7} />
            </mesh>

            {/* 3D Extruded Heart Leaf */}
            <mesh geometry={leafGeo} position={[-0.12, 0, 0]}>
              <meshStandardMaterial
                color={leaf.color}
                roughness={0.3}
                metalness={0.1}
                emissive={leaf.color}
                emissiveIntensity={0.35 * leafProgress}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

// -------------------------------------------------------------
// 2. REALISTIC 3D GIFT BOX COMPONENT
// -------------------------------------------------------------
function GiftBox3D({ stage, onOpenGift }: { stage: string; onOpenGift: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);

  const [hasLanded, setHasLanded] = useState(false);
  const posY = useRef(8);
  const velY = useRef(0);
  const rotX = useRef(0.4);
  const rotY = useRef(0.5);

  const isVisible = stage === 'GIFT_FALLING' || stage === 'GIFT_READY' || stage === 'GIFT_OPENING';
  const isInteractive = stage === 'GIFT_READY';
  const isOpening = stage === 'GIFT_OPENING';

  const lidLiftProgress = useRef(0);

  useFrame((state, delta) => {
    if (!groupRef.current || !isVisible) return;
    const t = state.clock.getElapsedTime();

    const targetGroundY = -1.4;

    if (!hasLanded) {
      velY.current += 16 * delta;
      posY.current -= velY.current * delta;

      rotX.current += delta * 1.5;
      rotY.current += delta * 2.0;

      if (posY.current <= targetGroundY) {
        posY.current = targetGroundY;
        if (Math.abs(velY.current) > 1.0) {
          velY.current = -velY.current * 0.42;
        } else {
          setHasLanded(true);
        }
      }
      groupRef.current.position.set(0, posY.current, 1.1);
      groupRef.current.rotation.set(rotX.current, rotY.current, 0);
    } else {
      const floatY = targetGroundY + Math.sin(t * 2.5) * 0.08;
      groupRef.current.position.set(0, floatY, 1.1);

      rotX.current = THREE.MathUtils.lerp(rotX.current, 0.15, delta * 4);
      rotY.current = THREE.MathUtils.lerp(rotY.current, 0.25, delta * 4);
      groupRef.current.rotation.set(rotX.current, rotY.current + Math.sin(t * 1.2) * 0.1, 0);
    }

    if (isOpening && lidRef.current) {
      lidLiftProgress.current = THREE.MathUtils.lerp(lidLiftProgress.current, 1, delta * 3.5);
      lidRef.current.position.y = 0.45 + lidLiftProgress.current * 0.95;
      lidRef.current.rotation.x = -lidLiftProgress.current * 0.95;
    }
  });

  const handleClick = (e: React.SyntheticEvent) => {
    if (isInteractive) {
      e.stopPropagation();
      onOpenGift();
    }
  };

  if (!isVisible) return null;

  return (
    <group
      ref={groupRef}
      onClick={handleClick}
      onPointerOver={() => {
        if (isInteractive) document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Soft Contact Shadow */}
      <mesh position={[0, -0.42, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.65, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.4} />
      </mesh>

      {/* Velvet Red Box Body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.75, 0.75, 0.75]} />
        <meshStandardMaterial
          color="#be123c"
          roughness={0.25}
          metalness={0.2}
          emissive="#7a1c28"
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Metallic Gold Ribbons */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.77, 0.77, 0.18]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.18, 0.77, 0.77]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Box Lid */}
      <group ref={lidRef} position={[0, 0.4, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.8, 0.14, 0.8]} />
          <meshStandardMaterial color="#e11d48" roughness={0.25} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.82, 0.15, 0.2]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.2, 0.15, 0.82]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>
    </group>
  );
}

// -------------------------------------------------------------
// MASTER TREE SCENE SCREEN
// -------------------------------------------------------------
export default function TreeSceneScreen({ onComplete }: TreeSceneScreenProps) {
  const [stage, setStage] = useState<'ROSE_PLANTED' | 'TREE_GROWING' | 'GIFT_FALLING' | 'GIFT_READY' | 'GIFT_OPENING'>('ROSE_PLANTED');
  const [treeGrowth, setTreeGrowth] = useState<number>(0);
  const animFrameRef = useRef<number | null>(null);

  // Progressive Organic Tree Growth (0 to 1 over 4.8s)
  useEffect(() => {
    const timer = setTimeout(() => {
      setStage('TREE_GROWING');
      const startTime = performance.now();
      const duration = 4800;

      const animateGrowth = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        setTreeGrowth(progress);

        if (progress < 1) {
          animFrameRef.current = requestAnimationFrame(animateGrowth);
        } else {
          // Tree complete -> 1s pause -> Gift box falls
          setTimeout(() => {
            setStage('GIFT_FALLING');
            setTimeout(() => {
              setStage('GIFT_READY');
            }, 1200);
          }, 1000);
        }
      };

      animFrameRef.current = requestAnimationFrame(animateGrowth);
    }, 600);

    return () => {
      clearTimeout(timer);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  const handleOpenGift = () => {
    if (stage !== 'GIFT_READY') return;
    setStage('GIFT_OPENING');
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#fbbf24', '#f43f5e', '#f9a8d4', '#ffffff'],
    });

    setTimeout(() => {
      onComplete();
    }, 1400);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-[#1a0407] via-[#2a080d] to-[#120205] text-[#fffdfa] flex flex-col items-center justify-between px-4 py-8 selection:bg-[#fbbf24]">
      {/* Soft Ambient Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
        <div className="w-96 h-96 rounded-full bg-rose-500/15 blur-3xl" />
      </div>

      {/* Top Header Prompts */}
      <div className="relative z-20 mt-4 text-center">
        <AnimatePresence mode="wait">
          {(stage === 'ROSE_PLANTED' || stage === 'TREE_GROWING') && (
            <motion.div
              key="tree-title"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass-panel px-6 py-2.5 rounded-full flex items-center gap-2 text-sm sm:text-base font-semibold text-amber-200 border border-amber-400/30 bg-[#7a1c28]/50 shadow-xl"
            >
              <Sparkles className="w-5 h-5 text-[#fbbf24] animate-spin" />
              <span>Watch the magic blossom... 🌸</span>
            </motion.div>
          )}

          {(stage === 'GIFT_FALLING' || stage === 'GIFT_READY') && (
            <motion.div
              key="gift-title"
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="glass-panel px-6 py-2.5 rounded-full flex items-center gap-2 text-sm sm:text-base font-semibold text-amber-300 border border-amber-400/40 bg-[#7a1c28]/60 shadow-xl">
                <Gift className="w-5 h-5 text-amber-400 animate-bounce" />
                <span>There's one more surprise 🎁</span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ repeat: Infinity, duration: 1.2 }}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-pink-500/20 border border-pink-400/50 text-pink-300 text-xs font-bold uppercase tracking-wider shadow-md pointer-events-auto cursor-pointer"
              >
                <MousePointerClick className="w-4 h-4" />
                <span>Click the Gift Box 🎁</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3D Canvas Scene for Realistic Tree & 3D Gift Box */}
      <div className="relative z-10 w-full h-full flex justify-center items-center">
        <Canvas
          camera={{ position: [0, 0, 6.2], fov: 45 }}
          gl={{ antialias: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 8, 5]} intensity={1.8} castShadow />
          <pointLight position={[-4, 2, 4]} intensity={0.8} color="#fbbf24" />

          {/* Romantic 3D Botanically Accurate Tree */}
          <HeartTree3D growthProgress={treeGrowth} />

          {/* 3D Physics Gift Box */}
          <GiftBox3D stage={stage} onOpenGift={handleOpenGift} />
        </Canvas>
      </div>

      {/* Screen Transition Flash Overlay for GIFT_OPENING */}
      <AnimatePresence>
        {stage === 'GIFT_OPENING' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.5, 1] }}
            exit={{ opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="fixed inset-0 pointer-events-none z-50 bg-gradient-to-t from-[#2a080d] via-[#7a1c28] to-[#fbbf24]/40"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

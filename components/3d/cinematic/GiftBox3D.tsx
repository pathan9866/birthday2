'use client';

import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import confetti from 'canvas-confetti';

interface GiftBox3DProps {
  stage: string;
  onOpenGift: () => void;
}

export default function GiftBox3D({ stage, onOpenGift }: GiftBox3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lidRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const [hasLanded, setHasLanded] = useState(false);

  const posY = useRef(10);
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

    const targetGroundY = -1.2;

    if (!hasLanded) {
      velY.current += 16 * delta;
      posY.current -= velY.current * delta;

      rotX.current += delta * 1.5;
      rotY.current += delta * 2.0;

      if (posY.current <= targetGroundY) {
        posY.current = targetGroundY;
        if (Math.abs(velY.current) > 1.0) {
          velY.current = -velY.current * 0.45;
        } else {
          setHasLanded(true);
        }
      }
      groupRef.current.position.set(0, posY.current, 1.2);
      groupRef.current.rotation.set(rotX.current, rotY.current, 0);
    } else {
      const floatY = targetGroundY + Math.sin(t * 2.5) * 0.08;
      groupRef.current.position.set(0, floatY, 1.2);

      rotX.current = THREE.MathUtils.lerp(rotX.current, 0.15, delta * 4);
      rotY.current = THREE.MathUtils.lerp(rotY.current, 0.25, delta * 4);
      groupRef.current.rotation.set(rotX.current, rotY.current + Math.sin(t * 1.2) * 0.1, 0);
    }

    if (glowRef.current && isInteractive) {
      const pulse = 1 + Math.sin(t * 5) * 0.2;
      glowRef.current.scale.set(pulse, pulse, pulse);
    }

    if (isOpening && lidRef.current) {
      lidLiftProgress.current = THREE.MathUtils.lerp(lidLiftProgress.current, 1, delta * 3);
      lidRef.current.position.y = 0.45 + lidLiftProgress.current * 0.8;
      lidRef.current.rotation.x = -lidLiftProgress.current * 0.8;
    }
  });

  const handleClick = (e: React.SyntheticEvent) => {
    if (isInteractive) {
      e.stopPropagation();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#fbbf24', '#f43f5e', '#f9a8d4', '#ffffff'],
      });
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
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.9, 16, 16]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.25} depthWrite={false} />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.7, 0.7, 0.7]} />
        <meshStandardMaterial
          color="#be123c"
          roughness={0.2}
          metalness={0.3}
          emissive="#7a1c28"
          emissiveIntensity={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.72, 0.72, 0.16]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.16, 0.72, 0.72]} />
        <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
      </mesh>

      <group ref={lidRef} position={[0, 0.38, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.76, 0.12, 0.76]} />
          <meshStandardMaterial color="#e11d48" roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.78, 0.13, 0.18]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.18, 0.13, 0.78]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>

        <mesh position={[0.08, 0.12, 0.08]} rotation={[0.4, 0.4, 0]}>
          <torusGeometry args={[0.09, 0.03, 8, 16]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[-0.08, 0.12, -0.08]} rotation={[-0.4, -0.4, 0]}>
          <torusGeometry args={[0.09, 0.03, 8, 16]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.2} metalness={0.8} />
        </mesh>
      </group>

      <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.1, 0.6, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

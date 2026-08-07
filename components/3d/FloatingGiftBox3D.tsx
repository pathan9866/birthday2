'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingGiftProps {
  boxColor?: string;
  ribbonColor?: string;
}

function WalkingPenguinMesh({ boxColor = '#7a1c28', ribbonColor = '#fbbf24' }: FloatingGiftProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Mesh>(null);
  const rightWingRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Walking path from left (-1.5) to right (+1.5) and back
    const walkDistance = 1.4;
    const walkSpeed = 0.8; // Speed of walking across the canvas
    const cycle = (t * walkSpeed) % (Math.PI * 2);
    const xPos = Math.sin(cycle) * walkDistance;
    const isMovingRight = Math.cos(cycle) > 0;

    // Position X (walking across)
    groupRef.current.position.x = xPos;

    // Waddling step frequency (faster waddle steps when walking)
    const stepFreq = 9.0;
    groupRef.current.position.y = Math.abs(Math.sin(t * stepFreq)) * 0.14 - 0.25;
    groupRef.current.rotation.z = Math.sin(t * stepFreq) * 0.15; // Waddling side-to-side

    // Turn face in direction of walking (facing slightly towards walking direction)
    const targetRotY = isMovingRight ? 0.35 : -0.35;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.1);

    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * stepFreq + 0.5) * 0.1; // Cute head bob while walking
    }

    if (leftWingRef.current && rightWingRef.current) {
      // Wings swing rhythmically while holding the gift box
      leftWingRef.current.rotation.z = -0.5 + Math.sin(t * stepFreq) * 0.12;
      rightWingRef.current.rotation.z = 0.5 - Math.sin(t * stepFreq) * 0.12;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} scale={[0.88, 0.88, 0.88]}>
      {/* PENGUIN BODY */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.9, 32, 32]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* White Cream Belly */}
      <mesh position={[0, -0.05, 0.38]} scale={[0.8, 0.92, 0.45]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial color="#fffdfa" roughness={0.3} />
      </mesh>

      {/* PENGUIN HEAD GROUP */}
      <group ref={headRef} position={[0, 0.85, 0]}>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.68, 32, 32]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.1} />
        </mesh>

        {/* White Face Patch */}
        <mesh position={[0, 0, 0.28]} scale={[0.62, 0.52, 0.35]}>
          <sphereGeometry args={[0.6, 32, 32]} />
          <meshStandardMaterial color="#fffdfa" roughness={0.3} />
        </mesh>

        {/* Happy Eyes */}
        <mesh position={[-0.18, 0.1, 0.52]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.1} />
        </mesh>
        <mesh position={[-0.16, 0.12, 0.57]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh position={[0.18, 0.1, 0.52]}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshStandardMaterial color="#0f172a" roughness={0.1} />
        </mesh>
        <mesh position={[0.2, 0.12, 0.57]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Orange Beak */}
        <mesh position={[0, -0.03, 0.58]} rotation={[Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.09, 0.22, 16]} />
          <meshStandardMaterial color="#f97316" roughness={0.3} />
        </mesh>

        {/* 3D Happy Curved Smile */}
        <mesh position={[0, -0.16, 0.58]} rotation={[0.2, 0, 0]}>
          <torusGeometry args={[0.11, 0.02, 16, 32, Math.PI]} />
          <meshBasicMaterial color="#0f172a" />
        </mesh>

        {/* Blushing Cheeks */}
        <mesh position={[-0.32, -0.03, 0.46]} scale={[1, 0.6, 0.5]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#f472b6" roughness={0.4} />
        </mesh>
        <mesh position={[0.32, -0.03, 0.46]} scale={[1, 0.6, 0.5]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshStandardMaterial color="#f472b6" roughness={0.4} />
        </mesh>

        {/* Birthday Party Hat */}
        <group position={[0, 0.57, 0]} rotation={[-0.1, 0, 0.1]}>
          <mesh>
            <coneGeometry args={[0.22, 0.55, 16]} />
            <meshStandardMaterial color="#fbbf24" metalness={0.4} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshStandardMaterial color="#f43f5e" roughness={0.5} />
          </mesh>
        </group>
      </group>

      {/* Feet */}
      <mesh position={[-0.3, -0.82, 0.25]} scale={[0.24, 0.08, 0.38]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>
      <mesh position={[0.3, -0.82, 0.25]} scale={[0.24, 0.08, 0.38]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#f97316" roughness={0.4} />
      </mesh>

      {/* FLIPPERS / HANDS HOLDING THE GIFT */}
      <mesh ref={leftWingRef} position={[-0.62, 0.1, 0.28]} rotation={[0.4, 0.6, -0.5]} scale={[0.18, 0.52, 0.28]}>
        <capsuleGeometry args={[0.6, 0.6, 4, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh ref={rightWingRef} position={[0.62, 0.1, 0.28]} rotation={[0.4, -0.6, 0.5]} scale={[0.18, 0.52, 0.28]}>
        <capsuleGeometry args={[0.6, 0.6, 4, 8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>

      {/* 3D GIFT BOX HELD IN PENGUIN'S HANDS */}
      <group position={[0, 0.02, 0.62]} scale={[0.68, 0.68, 0.68]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.3, 1.1, 1.3]} />
          <meshStandardMaterial color={boxColor} roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[1.38, 0.22, 1.38]} />
          <meshStandardMaterial color={boxColor} roughness={0.3} metalness={0.2} />
        </mesh>

        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.32, 1.12, 0.28]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.28, 1.12, 1.32]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.6} />
        </mesh>

        <mesh position={[0, 0.78, 0]} rotation={[0.4, 0.4, 0]}>
          <torusGeometry args={[0.2, 0.07, 16, 32]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.6} />
        </mesh>
        <mesh position={[0, 0.78, 0]} rotation={[-0.4, -0.4, 0]}>
          <torusGeometry args={[0.2, 0.07, 16, 32]} />
          <meshStandardMaterial color={ribbonColor} roughness={0.2} metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

export default function FloatingGiftBox3D({ boxColor = '#7a1c28', ribbonColor = '#fbbf24' }: FloatingGiftProps) {
  return (
    <div className="w-full h-48 relative">
      <Canvas camera={{ position: [0, 0.3, 4.4], fov: 45 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.95} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} color="#fffdfa" />
        <pointLight position={[-3, -2, -2]} intensity={0.6} color="#f9a8d4" />
        <WalkingPenguinMesh boxColor={boxColor} ribbonColor={ribbonColor} />
      </Canvas>
    </div>
  );
}

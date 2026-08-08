'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HeartTree3DProps {
  growthProgress: number; // 0 to 1
}

// Extrude 3D Heart Geometry
function createHeartGeometry() {
  const heartShape = new THREE.Shape();
  const x = 0, y = 0;
  heartShape.moveTo(x + 0.15, y + 0.15);
  heartShape.bezierCurveTo(x + 0.15, y + 0.15, x + 0.12, y, x, y);
  heartShape.bezierCurveTo(x - 0.18, y, x - 0.18, y + 0.22, x - 0.18, y + 0.22);
  heartShape.bezierCurveTo(x - 0.18, y + 0.35, x - 0.06, y + 0.48, x + 0.15, y + 0.6);
  heartShape.bezierCurveTo(x + 0.36, y + 0.48, x + 0.48, y + 0.35, x + 0.48, y + 0.22);
  heartShape.bezierCurveTo(x + 0.48, y + 0.22, x + 0.48, y, x + 0.3, y);
  heartShape.bezierCurveTo(x + 0.21, y, x + 0.15, y + 0.15, x + 0.15, y + 0.15);

  return new THREE.ExtrudeGeometry(heartShape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 2,
    steps: 1,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
}

export default function HeartTree3D({ growthProgress }: HeartTree3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const heartGeo = useMemo(() => createHeartGeometry(), []);

  // Generate Heart Leaf canopy positions physically attached to branch endpoints forming a Heart Silhouette
  const heartLeaves = useMemo(() => {
    const items = [];
    const count = 95;
    const colors = ['#f43f5e', '#fbbf24', '#f9a8d4', '#ec4899', '#fda4af', '#e11d48'];

    for (let i = 0; i < count; i++) {
      const tAngle = Math.random() * Math.PI * 2;
      const radiusScale = 0.09 + Math.random() * 0.06;

      // 2D Heart curve formula for canopy distribution
      const hx = 16 * Math.pow(Math.sin(tAngle), 3) * radiusScale;
      const hy = (13 * Math.cos(tAngle) - 5 * Math.cos(2 * tAngle) - 2 * Math.cos(3 * tAngle) - Math.cos(4 * tAngle)) * radiusScale;
      const hz = (Math.random() - 0.5) * 1.2;

      items.push({
        id: i,
        pos: [hx, 2.0 + hy, hz] as [number, number, number],
        scale: 0.45 + Math.random() * 0.55,
        rot: [Math.PI, (Math.random() - 0.5) * 0.8, (Math.random() - 0.5) * 0.8] as [number, number, number],
        color: colors[i % colors.length],
        delay: 0.25 + (i / count) * 0.6,
      });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (growthProgress > 0.5) {
      groupRef.current.rotation.z = Math.sin(t * 1.2) * 0.025;
    }
  });

  const trunkScaleY = Math.min(1, growthProgress * 1.4);
  const primaryBranchScale = Math.max(0, (growthProgress - 0.18) * 1.3);
  const twigScale = Math.max(0, (growthProgress - 0.35) * 1.5);

  return (
    <group ref={groupRef} position={[0, -1.8, 0.5]}>
      {/* 1. Main Trunk (Organic Tapered Cylinder with Bark Texture) */}
      <group scale={[trunkScaleY > 0 ? 1 : 0, trunkScaleY, trunkScaleY > 0 ? 1 : 0]}>
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.1, 0.24, 1.8, 16]} />
          <meshStandardMaterial color="#3d2314" roughness={0.8} />
        </mesh>

        {/* 2. Primary Branches */}
        <group scale={[primaryBranchScale, primaryBranchScale, primaryBranchScale]}>
          {/* Main Left Branch */}
          <mesh position={[-0.35, 1.5, 0]} rotation={[0, 0, 0.55]}>
            <cylinderGeometry args={[0.07, 0.1, 1.1, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.8} />
          </mesh>
          {/* Main Right Branch */}
          <mesh position={[0.35, 1.5, 0]} rotation={[0, 0, -0.55]}>
            <cylinderGeometry args={[0.07, 0.1, 1.1, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.8} />
          </mesh>
          {/* Center Back Branch */}
          <mesh position={[0, 1.6, -0.2]} rotation={[-0.35, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.09, 0.9, 12]} />
            <meshStandardMaterial color="#3d2314" roughness={0.8} />
          </mesh>
        </group>

        {/* 3. Secondary Branches & Small Twigs */}
        <group scale={[twigScale, twigScale, twigScale]}>
          {/* Left Upper Twigs */}
          <mesh position={[-0.7, 1.9, 0.1]} rotation={[0.2, 0, 0.8]}>
            <cylinderGeometry args={[0.035, 0.06, 0.7, 8]} />
            <meshStandardMaterial color="#4a2e12" roughness={0.7} />
          </mesh>
          <mesh position={[-0.5, 2.1, -0.1]} rotation={[-0.2, 0, 0.4]}>
            <cylinderGeometry args={[0.03, 0.05, 0.6, 8]} />
            <meshStandardMaterial color="#4a2e12" roughness={0.7} />
          </mesh>

          {/* Right Upper Twigs */}
          <mesh position={[0.7, 1.9, 0.1]} rotation={[0.2, 0, -0.8]}>
            <cylinderGeometry args={[0.035, 0.06, 0.7, 8]} />
            <meshStandardMaterial color="#4a2e12" roughness={0.7} />
          </mesh>
          <mesh position={[0.5, 2.1, -0.1]} rotation={[-0.2, 0, -0.4]}>
            <cylinderGeometry args={[0.03, 0.05, 0.6, 8]} />
            <meshStandardMaterial color="#4a2e12" roughness={0.7} />
          </mesh>
        </group>
      </group>

      {/* 4. Heart Leaves Canopy physically attached to twigs */}
      {heartLeaves.map((leaf) => {
        const leafProgress = Math.max(0, Math.min(1, (growthProgress - leaf.delay) * 4));
        if (leafProgress <= 0) return null;

        const currentScale = leaf.scale * leafProgress;

        return (
          <mesh
            key={leaf.id}
            geometry={heartGeo}
            position={leaf.pos}
            rotation={leaf.rot}
            scale={[currentScale, currentScale, currentScale]}
          >
            <meshStandardMaterial
              color={leaf.color}
              roughness={0.3}
              metalness={0.1}
              emissive={leaf.color}
              emissiveIntensity={0.35 * leafProgress}
            />
          </mesh>
        );
      })}
    </group>
  );
}

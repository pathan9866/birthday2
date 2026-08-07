'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Create a custom 3D Heart Shape Geometry
function createHeartShape() {
  const heartShape = new THREE.Shape();
  const x = 0, y = 0;
  heartShape.moveTo(x + 0.25, y + 0.25);
  heartShape.bezierCurveTo(x + 0.25, y + 0.25, x + 0.2, y, x, y);
  heartShape.bezierCurveTo(x - 0.3, y, x - 0.3, y + 0.35, x - 0.3, y + 0.35);
  heartShape.bezierCurveTo(x - 0.3, y + 0.55, x - 0.1, y + 0.77, x + 0.25, y + 0.95);
  heartShape.bezierCurveTo(x + 0.6, y + 0.77, x + 0.8, y + 0.55, x + 0.8, y + 0.35);
  heartShape.bezierCurveTo(x + 0.8, y + 0.35, x + 0.8, y, x + 0.5, y);
  heartShape.bezierCurveTo(x + 0.35, y, x + 0.25, y + 0.25, x + 0.25, y + 0.25);
  return heartShape;
}

const extrudeSettings = {
  depth: 0.15,
  bevelEnabled: true,
  bevelSegments: 3,
  steps: 1,
  bevelSize: 0.04,
  bevelThickness: 0.04,
};

function FloatingHeart({ position, scale, speed, color }: { position: [number, number, number]; scale: number; speed: number; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];
  const heartGeo = useMemo(() => new THREE.ExtrudeGeometry(createHeartShape(), extrudeSettings), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = initialY + Math.sin(t) * 0.8;
    meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    meshRef.current.rotation.y = t * 0.4;
    meshRef.current.rotation.z = Math.cos(t * 0.3) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position} scale={[scale, scale, scale]} geometry={heartGeo} rotation={[Math.PI, 0, 0]}>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} emissive={color} emissiveIntensity={0.2} />
    </mesh>
  );
}

function BokehSparkle({ position, scale, speed }: { position: [number, number, number]; scale: number; speed: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialY = position[1];

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime() * speed;
    meshRef.current.position.y = initialY + Math.sin(t * 1.5) * 0.5;
    meshRef.current.position.x = position[0] + Math.cos(t) * 0.3;
    const opacity = (Math.sin(t * 2) + 1) / 2 * 0.6 + 0.2;
    (meshRef.current.material as THREE.MeshBasicMaterial).opacity = opacity;
  });

  return (
    <mesh ref={meshRef} position={position} scale={[scale, scale, scale]}>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshBasicMaterial color="#fbbf24" transparent opacity={0.6} />
    </mesh>
  );
}

function ParticleField() {
  const hearts = useMemo(() => {
    const items = [];
    const colors = ['#f9a8d4', '#fbbf24', '#f43f5e', '#ec4899', '#fda4af'];
    for (let i = 0; i < 22; i++) {
      items.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 18,
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 10 - 2,
        ] as [number, number, number],
        scale: 0.4 + Math.random() * 0.6,
        speed: 0.4 + Math.random() * 0.8,
        color: colors[i % colors.length],
      });
    }
    return items;
  }, []);

  const sparkles = useMemo(() => {
    const items = [];
    for (let i = 0; i < 30; i++) {
      items.push({
        id: i,
        position: [
          (Math.random() - 0.5) * 22,
          (Math.random() - 0.5) * 16,
          (Math.random() - 0.5) * 12 - 3,
        ] as [number, number, number],
        scale: 0.2 + Math.random() * 0.5,
        speed: 0.5 + Math.random() * 1.2,
      });
    }
    return items;
  }, []);

  return (
    <group>
      {hearts.map((h) => (
        <FloatingHeart key={h.id} position={h.position} scale={h.scale} speed={h.speed} color={h.color} />
      ))}
      {sparkles.map((s) => (
        <BokehSparkle key={s.id} position={s.position} scale={s.scale} speed={s.speed} />
      ))}
    </group>
  );
}

export default function BackgroundParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.7} />
        <pointLight position={[10, 10, 10]} intensity={1.2} color="#fbbf24" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#f9a8d4" />
        <ParticleField />
      </Canvas>
    </div>
  );
}

'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface CakeProps {
  isBlown: boolean;
}

// Generate procedural noise bump texture for realistic frosting
function createFrostingBumpTexture() {
  if (typeof window === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);

  const imgData = ctx.getImageData(0, 0, 256, 256);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const val = 128 + (Math.random() - 0.5) * 35;
    data[i] = val;
    data[i + 1] = val;
    data[i + 2] = val;
  }
  ctx.putImageData(imgData, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  return texture;
}

function CandleFlame({ position, isBlown }: { position: [number, number, number]; isBlown: boolean }) {
  const flameGroupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (!flameGroupRef.current) return;
    if (isBlown) {
      flameGroupRef.current.scale.lerp(new THREE.Vector3(0, 0, 0), 0.12);
      if (lightRef.current) lightRef.current.intensity = Math.max(0, lightRef.current.intensity - 0.1);
    } else {
      const t = state.clock.getElapsedTime() * 9;
      const flicker = Math.sin(t) * 0.14 + 0.86;
      flameGroupRef.current.scale.set(0.2 * flicker, 0.38 * flicker, 0.2 * flicker);
      flameGroupRef.current.rotation.z = Math.sin(t * 0.5) * 0.08;
      if (lightRef.current) lightRef.current.intensity = 2.4 * flicker;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.09, 16]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.65, 16]} />
        <meshStandardMaterial color="#fffbeb" roughness={0.4} metalness={0.05} />
      </mesh>
      <mesh position={[0, 0.78, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.07, 8]} />
        <meshBasicMaterial color="#1a1a1a" />
      </mesh>
      <group ref={flameGroupRef} position={[0, 0.95, 0]} scale={[0.2, 0.38, 0.2]}>
        <mesh>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshBasicMaterial color="#ff4500" />
        </mesh>
        <mesh position={[0, 0.2, 0]} scale={[0.65, 0.85, 0.65]}>
          <coneGeometry args={[0.5, 1.1, 16]} />
          <meshBasicMaterial color="#ffeb3b" />
        </mesh>
        <mesh position={[0, -0.2, 0]} scale={[0.4, 0.3, 0.4]}>
          <sphereGeometry args={[0.5, 12, 12]} />
          <meshBasicMaterial color="#2196f3" />
        </mesh>
      </group>
      <pointLight ref={lightRef} position={[0, 0.95, 0]} color="#ff9800" intensity={2.4} distance={3.5} />
    </group>
  );
}

function WhippedCreamRosette({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} scale={[0.13, 0.13, 0.13]}>
      <mesh rotation={[0.4, 0, 0]}>
        <torusKnotGeometry args={[0.6, 0.25, 32, 8, 2, 3]} />
        <meshStandardMaterial color="#fffdfa" roughness={0.3} metalness={0.05} />
      </mesh>
    </group>
  );
}

function GanacheDrips({ radius, y, color = '#3a080e' }: { radius: number; y: number; color?: string }) {
  const drips = useMemo(() => {
    const items = [];
    const count = 16;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const height = 0.11 + Math.sin(i * 3.5) * 0.07 + Math.random() * 0.03;
      items.push({ pos: [x, y - height / 2, z] as [number, number, number], height, angle });
    }
    return items;
  }, [radius, y]);

  return (
    <group>
      {drips.map((d, idx) => (
        <mesh key={idx} position={d.pos} rotation={[0, -d.angle, 0]}>
          <coneGeometry args={[0.065, d.height, 12]} />
          <meshStandardMaterial color={color} roughness={0.25} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

function RealStrawberry({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0.2, Math.random() * Math.PI, 0.1]} scale={[0.14, 0.18, 0.14]}>
      <mesh>
        <coneGeometry args={[0.65, 1.1, 16]} />
        <meshStandardMaterial color="#9f1239" roughness={0.3} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.58, 0]}>
        <cylinderGeometry args={[0.3, 0.05, 0.06, 8]} />
        <meshStandardMaterial color="#166534" roughness={0.4} />
      </mesh>
    </group>
  );
}

function RealisticTexturedCakeMesh({ isBlown }: { isBlown: boolean }) {
  const cakeGroupRef = useRef<THREE.Group>(null);
  const bumpTexture = useMemo(() => createFrostingBumpTexture(), []);

  useFrame((state) => {
    if (!cakeGroupRef.current) return;
    cakeGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.22;
  });

  return (
    <group ref={cakeGroupRef} position={[0, -0.55, 0]} scale={[0.82, 0.82, 0.82]}>
      {/* Wooden Cake Stand Base */}
      <mesh position={[0, -0.2, 0]} receiveShadow>
        <cylinderGeometry args={[2.7, 2.8, 0.18, 64]} />
        <meshStandardMaterial color="#1c0a00" roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[2.5, 2.5, 0.04, 64]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.85} roughness={0.2} />
      </mesh>

      {/* Tier 1 (Bottom) */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[2.18, 2.2, 0.9, 64]} />
        <meshStandardMaterial
          color="#3a0c13"
          roughness={0.45}
          bumpMap={bumpTexture || undefined}
          bumpScale={0.03}
        />
      </mesh>
      <GanacheDrips radius={2.2} y={0.9} color="#200508" />

      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        return (
          <WhippedCreamRosette
            key={i}
            position={[Math.cos(angle) * 2.2, 0.02, Math.sin(angle) * 2.2]}
          />
        );
      })}

      {/* Tier 2 (Middle) */}
      <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.53, 1.55, 0.75, 64]} />
        <meshStandardMaterial
          color="#701a24"
          roughness={0.4}
          bumpMap={bumpTexture || undefined}
          bumpScale={0.025}
        />
      </mesh>
      <GanacheDrips radius={1.55} y={1.625} color="#400810" />

      {Array.from({ length: 18 }).map((_, i) => {
        const angle = (i / 18) * Math.PI * 2;
        return (
          <WhippedCreamRosette
            key={i}
            position={[Math.cos(angle) * 1.55, 1.63, Math.sin(angle) * 1.55]}
          />
        );
      })}

      {/* Tier 3 (Top) */}
      <mesh position={[0, 1.95, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.95, 0.96, 0.65, 64]} />
        <meshStandardMaterial
          color="#fffdf5"
          roughness={0.35}
          bumpMap={bumpTexture || undefined}
          bumpScale={0.02}
        />
      </mesh>

      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i / 12) * Math.PI * 2;
        return (
          <WhippedCreamRosette
            key={i}
            position={[Math.cos(angle) * 0.95, 2.28, Math.sin(angle) * 0.95]}
          />
        );
      })}

      {/* Strawberries */}
      <RealStrawberry position={[-0.45, 2.34, 0.25]} />
      <RealStrawberry position={[0.45, 2.34, -0.25]} />
      <RealStrawberry position={[0.25, 2.34, 0.45]} />
      <RealStrawberry position={[-0.2, 2.34, -0.4]} />

      {/* 4 Wax Candles */}
      <CandleFlame position={[-0.38, 2.28, 0]} isBlown={isBlown} />
      <CandleFlame position={[0.38, 2.28, 0]} isBlown={isBlown} />
      <CandleFlame position={[0, 2.28, -0.38]} isBlown={isBlown} />
      <CandleFlame position={[0, 2.28, 0.38]} isBlown={isBlown} />
    </group>
  );
}

export default function Interactive3DCake({ isBlown }: CakeProps) {
  return (
    <div className="w-full h-[290px] md:h-[340px] relative cursor-grab active:cursor-grabbing">
      <Canvas shadows camera={{ position: [0, 2.5, 5.5], fov: 42 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[6, 9, 6]} intensity={1.6} castShadow color="#fffdfa" />
        <spotLight position={[-6, 8, 4]} intensity={1.2} angle={0.4} penumbra={1} color="#f9a8d4" />
        <pointLight position={[0, -2, 3]} intensity={0.5} color="#fbbf24" />

        <RealisticTexturedCakeMesh isBlown={isBlown} />

        <ContactShadows position={[0, -0.85, 0]} opacity={0.7} scale={7} blur={2.2} far={4} color="#140205" />

        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2.05} minPolarAngle={Math.PI / 4.5} />
      </Canvas>
    </div>
  );
}

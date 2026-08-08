'use client';

import React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface SceneCanvasProps {
  stage: string;
  children: React.ReactNode;
}

function CameraRig({ stage }: { stage: string }) {
  useFrame((state, delta) => {
    let targetZ = 5.6;
    let targetY = 0.1;

    if (stage === 'FLOWER_READY' || stage === 'REVEALING_ROSE') {
      targetZ = 4.8;
      targetY = 0.0;
    } else if (stage === 'TREE_GROWING') {
      targetZ = 6.8;
      targetY = 0.4;
    } else if (stage === 'GIFT_FALLING' || stage === 'GIFT_READY') {
      targetZ = 5.2;
      targetY = -0.3;
    }

    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, targetZ, delta * 2.0);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, delta * 2.0);
    state.camera.lookAt(0, 0.1, 0);
  });

  return null;
}

// 3D Architectural Villa Facade matching reference photo
function VillaArchitecture() {
  return (
    <group position={[0, 0, -2.5]}>
      {/* Off-White Villa Wall */}
      <mesh position={[0, 2.5, 0]}>
        <boxGeometry args={[16, 8, 0.4]} />
        <meshStandardMaterial color="#f7f5f0" roughness={0.8} />
      </mesh>

      {/* Decorative Archways */}
      <group position={[0, 1.8, 0.2]}>
        {[-3.5, 0, 3.5].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <mesh position={[0, 0, 0]}>
              <ringGeometry args={[1.1, 1.35, 32, 1, 0, Math.PI]} />
              <meshStandardMaterial color="#ebe6dc" roughness={0.6} />
            </mesh>
            <mesh position={[0, -0.4, -0.05]}>
              <planeGeometry args={[2.2, 2.8]} />
              <meshStandardMaterial color="#e8e2d5" roughness={0.9} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Top Balcony & Black Railings */}
      <group position={[0, 5.2, 0.4]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[16, 0.35, 0.8]} />
          <meshStandardMaterial color="#ded7ca" roughness={0.7} />
        </mesh>
        {Array.from({ length: 28 }).map((_, idx) => (
          <mesh key={idx} position={[-7 + idx * 0.52, 0.45, 0.3]}>
            <cylinderGeometry args={[0.02, 0.02, 0.8, 8]} />
            <meshStandardMaterial color="#1f2937" roughness={0.3} metalness={0.8} />
          </mesh>
        ))}
        <mesh position={[0, 0.85, 0.3]}>
          <boxGeometry args={[15, 0.06, 0.08]} />
          <meshStandardMaterial color="#1f2937" roughness={0.3} metalness={0.8} />
        </mesh>
      </group>

      {/* Outdoor Tiled Ground */}
      <mesh position={[0, -1.85, 2.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 10]} />
        <meshStandardMaterial color="#d4cebe" roughness={0.7} />
      </mesh>
    </group>
  );
}

export default function SceneCanvas({ stage, children }: SceneCanvasProps) {
  return (
    <div className="w-full h-screen relative bg-gradient-to-b from-[#e5dec9] via-[#f7f5f0] to-[#d8cfba]">
      <Canvas
        camera={{ position: [0, 0.1, 5.6], fov: 40 }}
        gl={{ alpha: true, antialias: true }}
        shadows
      >
        <CameraRig stage={stage} />

        {/* Lighting matching photo */}
        <ambientLight intensity={0.9} color="#fffcf5" />
        <directionalLight
          position={[6, 10, 6]}
          intensity={1.6}
          color="#fffaed"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <pointLight position={[-4, 3, 2]} intensity={0.4} color="#f9a8d4" />
        <pointLight position={[4, 2, 3]} intensity={0.5} color="#fbbf24" />

        <fog attach="fog" args={['#e5dec9', 10, 22]} />

        <VillaArchitecture />

        {children}
      </Canvas>
    </div>
  );
}

'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Flower3DProps {
  stage: string;
  handPosition: [number, number, number];
  onClickFlower: () => void;
}

export default function Flower3D({ stage, handPosition, onClickFlower }: Flower3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const isPlanted = stage === 'ROSE_PLANTING' || stage === 'TREE_GROWING' || stage === 'GIFT_FALLING' || stage === 'GIFT_READY' || stage === 'GIFT_OPENING';
  const isInteractive = stage === 'ROSE_READY';

  const plantTargetPos = useMemo(() => new THREE.Vector3(0, -1.8, 0.5), []);
  const currentPos = useRef(new THREE.Vector3(...handPosition));

  const petalGeometries = useMemo(() => {
    const petals = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (i * 0.4);
      const layer = Math.floor(i / 5);
      const radius = 0.07 + layer * 0.05;
      const height = 0.16 + layer * 0.03;
      const geo = new THREE.ConeGeometry(radius, height, 6);
      petals.push({ geo, angle, layer, radius, height });
    }
    return petals;
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (isPlanted) {
      currentPos.current.lerp(plantTargetPos, delta * 3.5);
      groupRef.current.position.copy(currentPos.current);
      if (stage === 'TREE_GROWING') {
        const s = Math.max(0, groupRef.current.scale.x - delta * 0.7);
        groupRef.current.scale.set(s, s, s);
      }
    } else {
      const target = new THREE.Vector3(...handPosition);
      currentPos.current.lerp(target, delta * 8);
      groupRef.current.position.copy(currentPos.current);

      groupRef.current.rotation.y = Math.sin(t * 1.5) * 0.12;
      groupRef.current.rotation.z = Math.cos(t * 1.2) * 0.08;
    }

    if (glowRef.current && isInteractive) {
      const pulse = 1 + Math.sin(t * 3) * 0.18;
      glowRef.current.scale.set(pulse, pulse, pulse);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = 0.2 + Math.sin(t * 3) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      onClick={(e) => {
        if (isInteractive) {
          e.stopPropagation();
          onClickFlower();
        }
      }}
      onPointerOver={() => {
        if (isInteractive) document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.38, 16, 16]} />
        <meshBasicMaterial color="#f43f5e" transparent opacity={0.2} depthWrite={false} />
      </mesh>

      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.1, 14, 14]} />
        <meshStandardMaterial color="#9f1239" roughness={0.3} emissive="#be123c" emissiveIntensity={0.3} />
      </mesh>

      {petalGeometries.map((p, idx) => (
        <mesh
          key={idx}
          geometry={p.geo}
          position={[
            Math.cos(p.angle) * (p.radius * 0.45),
            0.14 + p.layer * 0.02,
            Math.sin(p.angle) * (p.radius * 0.45),
          ]}
          rotation={[
            0.18 + p.layer * 0.12,
            p.angle,
            Math.sin(p.angle * 2) * 0.15,
          ]}
        >
          <meshStandardMaterial
            color={idx % 2 === 0 ? '#be123c' : '#e11d48'}
            roughness={0.4}
            metalness={0.05}
          />
        </mesh>
      ))}

      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.02, 0.016, 0.42, 10]} />
        <meshStandardMaterial color="#166534" roughness={0.5} />
      </mesh>

      <mesh position={[0.05, -0.08, 0]} rotation={[0.3, 0, -0.5]}>
        <coneGeometry args={[0.045, 0.14, 5]} />
        <meshStandardMaterial color="#15803d" roughness={0.4} />
      </mesh>
      <mesh position={[-0.05, -0.18, 0]} rotation={[-0.2, 0, 0.6]}>
        <coneGeometry args={[0.045, 0.14, 5]} />
        <meshStandardMaterial color="#15803d" roughness={0.4} />
      </mesh>
    </group>
  );
}

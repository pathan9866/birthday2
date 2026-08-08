'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Character3DProps {
  stage: string;
  treeGrowthProgress: number; // 0 to 1
  onHandPosChange?: (pos: [number, number, number]) => void;
}

export default function Character3D({ stage, treeGrowthProgress, onHandPosChange }: Character3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const armRef = useRef<THREE.Group>(null);
  const particlesGroupRef = useRef<THREE.Group>(null);
  const meshGroupRef = useRef<THREE.Group>(null);

  const currentRotY = useRef(Math.PI); // Start facing away (180 deg)
  const armProgress = useRef(0); // 0 = behind back, 1 = extended forward

  // Generate Plaid Shirt Texture matching reference photo
  const plaidTexture = useMemo(() => {
    if (typeof window === 'undefined') return null;
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#8b5a2b';
      ctx.fillRect(0, 0, 256, 256);

      ctx.fillStyle = '#f5e6d3';
      for (let i = 0; i < 256; i += 32) {
        ctx.fillRect(i, 0, 10, 256);
        ctx.fillRect(0, i, 10, 256);
      }
      ctx.fillStyle = '#3d2314';
      for (let i = 16; i < 256; i += 32) {
        ctx.fillRect(i, 0, 8, 256);
        ctx.fillRect(0, i, 8, 256);
      }
      ctx.fillStyle = '#ffffff';
      for (let i = 8; i < 256; i += 32) {
        ctx.fillRect(i, 0, 3, 256);
        ctx.fillRect(0, i, 3, 256);
      }
      // Emblem detail on back from photo
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.arc(128, 128, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(2, 2);
    return texture;
  }, []);

  // Particle Dissolve Cloud
  const dissolveParticles = useMemo(() => {
    const pCount = 240;
    const pos = new Float32Array(pCount * 3);
    const speeds = new Float32Array(pCount * 3);

    for (let i = 0; i < pCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 1.0;
      pos[i * 3 + 1] = Math.random() * 2.4 - 1.2;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;

      speeds[i * 3] = (Math.random() - 0.5) * 0.3;
      speeds[i * 3 + 1] = 0.6 + Math.random() * 1.4;
      speeds[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    return { pos, speeds, count: pCount };
  }, []);

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(dissolveParticles.pos, 3));
    return geo;
  }, [dissolveParticles]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // 1. Cinematic 180° Turn Animation (Facing away -> Facing user)
    let targetRotY = Math.PI; // default facing away
    if (stage !== 'FACING_AWAY') {
      targetRotY = 0; // target facing camera
    }

    currentRotY.current = THREE.MathUtils.lerp(currentRotY.current, targetRotY, delta * 2.0);
    groupRef.current.rotation.y = currentRotY.current;

    // 2. ARM REVEAL Animation
    let targetArm = 0;
    if (stage === 'REVEALING_ROSE' || stage === 'ROSE_READY' || stage === 'ROSE_PLANTING' || stage === 'TREE_GROWING') {
      targetArm = 1;
    }
    armProgress.current = THREE.MathUtils.lerp(armProgress.current, targetArm, delta * 3.0);

    if (armRef.current) {
      armRef.current.rotation.x = THREE.MathUtils.lerp(0.15, -0.55, armProgress.current);
      armRef.current.rotation.z = THREE.MathUtils.lerp(0.25, -0.18, armProgress.current);
      armRef.current.rotation.y = THREE.MathUtils.lerp(-0.4, 0.25, armProgress.current);
    }

    // Report hand position for rose attachment
    if (onHandPosChange && groupRef.current) {
      const handPos = new THREE.Vector3(
        0.32 * armProgress.current,
        -0.15 + armProgress.current * 0.08,
        THREE.MathUtils.lerp(-0.3, 0.48, armProgress.current)
      );
      handPos.applyMatrix4(groupRef.current.matrixWorld);
      onHandPosChange([handPos.x, handPos.y, handPos.z]);
    }

    // Idle Breathing
    const meshG = meshGroupRef.current;
    if (meshG) {
      meshG.position.y = Math.sin(t * 1.5) * 0.02;
      meshG.rotation.z = Math.cos(t * 1.0) * 0.01;
    }

    // 3. SYNCHRONIZED DISSOLVE EFFECT based on treeGrowthProgress (0 to 1)
    let meshOpacity = 1;

    if (treeGrowthProgress > 0.2) {
      if (treeGrowthProgress <= 0.5) {
        meshOpacity = 1;
      } else if (treeGrowthProgress <= 0.8) {
        const p = (treeGrowthProgress - 0.5) / 0.3;
        meshOpacity = 1 - p;
      } else {
        meshOpacity = 0;
      }
    }

    if (meshG) {
      meshG.visible = meshOpacity > 0.01;
      meshG.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (mat) {
            mat.transparent = true;
            mat.opacity = meshOpacity;
          }
        }
      });
    }

    if (particlesGroupRef.current) {
      particlesGroupRef.current.visible = treeGrowthProgress > 0.2 && treeGrowthProgress < 0.95;
      if (particlesGroupRef.current.visible) {
        const positions = particleGeo.attributes.position.array as Float32Array;
        for (let i = 0; i < dissolveParticles.count; i++) {
          positions[i * 3 + 1] += dissolveParticles.speeds[i * 3 + 1] * delta;
          positions[i * 3] += dissolveParticles.speeds[i * 3] * delta;
          positions[i * 3 + 2] += dissolveParticles.speeds[i * 3 + 2] * delta;

          if (positions[i * 3 + 1] > 2.5) {
            positions[i * 3 + 1] = -1.0;
            positions[i * 3] = (Math.random() - 0.5) * 1.0;
          }
        }
        particleGeo.attributes.position.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.65, 0]}>
      <group ref={meshGroupRef}>
        {/* Head */}
        <mesh position={[0, 1.48, 0]}>
          <sphereGeometry args={[0.18, 32, 32]} />
          <meshStandardMaterial color="#e0a882" roughness={0.6} />
        </mesh>

        {/* Wavy Dark Hair matching photo */}
        <group position={[0, 1.58, 0.01]}>
          <mesh position={[0, 0.06, -0.02]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial color="#1a110b" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.1, 0.03]} rotation={[0.2, 0, 0]}>
            <coneGeometry args={[0.19, 0.18, 16]} />
            <meshStandardMaterial color="#24170e" roughness={0.6} />
          </mesh>
        </group>

        {/* Black Sunglasses matching photo */}
        <group position={[0, 1.49, 0.16]}>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.27, 0.065, 0.03]} />
            <meshStandardMaterial color="#111111" roughness={0.2} metalness={0.8} />
          </mesh>
          <mesh position={[-0.07, 0, 0.01]}>
            <boxGeometry args={[0.09, 0.055, 0.025]} />
            <meshStandardMaterial color="#080808" roughness={0.1} metalness={0.9} />
          </mesh>
          <mesh position={[0.07, 0, 0.01]}>
            <boxGeometry args={[0.09, 0.055, 0.025]} />
            <meshStandardMaterial color="#080808" roughness={0.1} metalness={0.9} />
          </mesh>
        </group>

        {/* Torso - Brown Plaid Checkered Long Sleeve Shirt matching photo */}
        <mesh position={[0, 0.82, 0]}>
          <cylinderGeometry args={[0.24, 0.22, 0.85, 20]} />
          <meshStandardMaterial
            map={plaidTexture || undefined}
            color={plaidTexture ? '#ffffff' : '#8b5a2b'}
            roughness={0.6}
          />
        </mesh>

        {/* Collar */}
        <mesh position={[0, 1.22, 0.02]} rotation={[0.2, 0, 0]}>
          <torusGeometry args={[0.14, 0.03, 8, 16]} />
          <meshStandardMaterial map={plaidTexture || undefined} color="#8b5a2b" roughness={0.6} />
        </mesh>

        {/* Arms */}
        <mesh position={[-0.3, 0.78, 0]} rotation={[0, 0, 0.12]}>
          <cylinderGeometry args={[0.07, 0.06, 0.72, 16]} />
          <meshStandardMaterial map={plaidTexture || undefined} color="#8b5a2b" roughness={0.6} />
        </mesh>

        <group ref={armRef} position={[0.3, 0.95, 0]}>
          <mesh position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.07, 0.06, 0.68, 16]} />
            <meshStandardMaterial map={plaidTexture || undefined} color="#8b5a2b" roughness={0.6} />
          </mesh>
          <mesh position={[0, -0.65, 0.04]}>
            <sphereGeometry args={[0.06, 16, 16]} />
            <meshStandardMaterial color="#e0a882" roughness={0.6} />
          </mesh>
        </group>

        {/* Blue Denim Jeans matching photo */}
        <group position={[0, 0.12, 0]}>
          <mesh position={[-0.12, -0.38, 0]}>
            <cylinderGeometry args={[0.095, 0.08, 0.9, 16]} />
            <meshStandardMaterial color="#1d4ed8" roughness={0.5} />
          </mesh>
          <mesh position={[0.12, -0.38, 0]}>
            <cylinderGeometry args={[0.095, 0.08, 0.9, 16]} />
            <meshStandardMaterial color="#1e40af" roughness={0.5} />
          </mesh>
        </group>

        {/* Shoes */}
        <mesh position={[-0.12, -0.86, 0.04]}>
          <boxGeometry args={[0.12, 0.09, 0.26]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
        <mesh position={[0.12, -0.86, 0.04]}>
          <boxGeometry args={[0.12, 0.09, 0.26]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.3} />
        </mesh>
      </group>

      {/* Particle Cloud for Dissolve Transition */}
      <group ref={particlesGroupRef}>
        <points geometry={particleGeo}>
          <pointsMaterial
            size={0.06}
            color="#fbbf24"
            transparent
            opacity={0.85}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>
    </group>
  );
}

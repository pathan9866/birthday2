'use client';

import React, { useRef, useEffect, useMemo } from 'react';

interface HeartTree2DProps {
  growthProgress: number; // 0 to 1
}

export default function HeartTree2D({ growthProgress }: HeartTree2DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Generate Heart Leaf canopy positions forming a distinct 2D Heart Silhouette
  const heartLeaves = useMemo(() => {
    const leaves = [];
    const count = 90;
    const colors = ['#f43f5e', '#fbbf24', '#f9a8d4', '#ec4899', '#fda4af', '#e11d48'];

    for (let i = 0; i < count; i++) {
      const tAngle = Math.random() * Math.PI * 2;
      const radiusScale = 7.0 + Math.random() * 5.0;

      // 2D Heart curve formula:
      // x = 16 sin^3(t), y = 13 cos(t) - 5 cos(2t) - 2 cos(3t) - cos(4t)
      const hx = 16 * Math.pow(Math.sin(tAngle), 3) * radiusScale;
      const hy = -(13 * Math.cos(tAngle) - 5 * Math.cos(2 * tAngle) - 2 * Math.cos(3 * tAngle) - Math.cos(4 * tAngle)) * radiusScale;

      leaves.push({
        id: i,
        relX: hx,
        relY: hy - 60, // Positioned above trunk top
        size: 10 + Math.random() * 12,
        color: colors[i % colors.length],
        delay: 0.25 + (i / count) * 0.55,
      });
    }
    return leaves;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (growthProgress <= 0.05) return;

    const centerX = canvas.width / 2;
    const groundY = canvas.height * 0.78;

    // 1. Draw Trunk
    const trunkHeight = Math.min(180, (growthProgress / 0.4) * 180);
    const topY = groundY - trunkHeight;

    ctx.strokeStyle = '#4a2e12';
    ctx.lineWidth = Math.max(4, 22 * Math.min(1, growthProgress * 1.5));
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(centerX, groundY);
    ctx.lineTo(centerX, topY);
    ctx.stroke();

    // 2. Draw Branches if growthProgress > 0.2
    if (growthProgress > 0.2) {
      const branchProgress = Math.min(1, (growthProgress - 0.2) / 0.3);

      ctx.lineWidth = Math.max(2, 10 * branchProgress);

      // Left Branch
      ctx.beginPath();
      ctx.moveTo(centerX, topY + 40);
      ctx.quadraticCurveTo(
        centerX - 60 * branchProgress,
        topY - 20 * branchProgress,
        centerX - 100 * branchProgress,
        topY - 80 * branchProgress
      );
      ctx.stroke();

      // Right Branch
      ctx.beginPath();
      ctx.moveTo(centerX, topY + 40);
      ctx.quadraticCurveTo(
        centerX + 60 * branchProgress,
        topY - 20 * branchProgress,
        centerX + 100 * branchProgress,
        topY - 80 * branchProgress
      );
      ctx.stroke();

      // Center Twigs
      ctx.lineWidth = Math.max(1.5, 5 * branchProgress);
      ctx.beginPath();
      ctx.moveTo(centerX, topY + 20);
      ctx.lineTo(centerX - 20 * branchProgress, topY - 70 * branchProgress);
      ctx.moveTo(centerX, topY + 20);
      ctx.lineTo(centerX + 20 * branchProgress, topY - 70 * branchProgress);
      ctx.stroke();
    }

    // 3. Draw Heart Leaves attached to branches forming Canopy
    if (growthProgress > 0.3) {
      heartLeaves.forEach((leaf) => {
        const leafP = Math.max(0, Math.min(1, (growthProgress - leaf.delay) * 3.5));
        if (leafP <= 0) return;

        const lx = centerX + leaf.relX * Math.min(1, growthProgress * 1.2);
        const ly = topY + leaf.relY * Math.min(1, growthProgress * 1.2);
        const lSize = leaf.size * leafP;

        // Draw 2D Heart Shape
        ctx.fillStyle = leaf.color;
        ctx.beginPath();
        const topCurveHeight = lSize * 0.3;
        ctx.moveTo(lx, ly + topCurveHeight);
        ctx.bezierCurveTo(lx, ly, lx - lSize / 2, ly, lx - lSize / 2, ly + topCurveHeight);
        ctx.bezierCurveTo(lx - lSize / 2, ly + (lSize + topCurveHeight) / 2, lx, ly + lSize, lx, ly + lSize);
        ctx.bezierCurveTo(lx, ly + (lSize + topCurveHeight) / 2, lx + lSize / 2, ly + (lSize + topCurveHeight) / 2, lx + lSize / 2, ly + topCurveHeight);
        ctx.bezierCurveTo(lx + lSize / 2, ly, lx, ly, lx, ly + topCurveHeight);
        ctx.fill();
      });
    }
  }, [growthProgress, heartLeaves]);

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-15">
      <canvas
        ref={canvasRef}
        width={800}
        height={700}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

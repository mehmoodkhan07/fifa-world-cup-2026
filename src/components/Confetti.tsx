/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';

interface ConfettiProps {
  triggerValue: any; // Unique key to re-trigger particle blast
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  width: number;
  height: number;
  color: string;
  opacity: number;
  decay: number;
}

const CONFETTI_COLORS = [
  '#f43f5e', // Rose
  '#ec4899', // Pink
  '#a855f7', // Purple
  '#3b82f6', // Blue
  '#10b981', // Emerald
  '#f59e0b', // Amber
  '#ffffff', // White
  '#06b6d4', // Cyan
];

export default function Confetti({ triggerValue }: ConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || triggerValue === undefined || triggerValue === null) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Adjust canvas dimensions to fill the relative container viewport
    const resizeCanvas = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initial particle arrays
    let particles: Particle[] = [];

    // Trigger a fresh fire burst of particles (mix of upward thrust and spray speeds)
    const fireBurst = () => {
      const pCount = 120;
      for (let i = 0; i < pCount; i++) {
        const side = Math.random() < 0.5 ? 'left' : 'right';
        particles.push({
          x: side === 'left' ? 0 : canvas.width,
          y: canvas.height * 0.8,
          // Shoot particles inwards and upwards
          vx: side === 'left' ? (Math.random() * 8 + 6) : -(Math.random() * 8 + 6),
          vy: -(Math.random() * 14 + 10),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.15,
          width: Math.random() * 8 + 6,
          height: Math.random() * 12 + 8,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          opacity: 1,
          decay: Math.random() * 0.008 + 0.004,
        });
      }

      // Add central explosion
      for (let i = 0; i < 40; i++) {
        particles.push({
          x: canvas.width / 2,
          y: canvas.height * 0.4,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 12 - 4,
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.2,
          width: Math.random() * 6 + 5,
          height: Math.random() * 10 + 7,
          color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
          opacity: 1,
          decay: Math.random() * 0.01 + 0.005,
        });
      }
    };

    fireBurst();

    let animationId: number;
    let frame = 0;

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Render loop
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        // Apply physics
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32; // Gravity
        p.vx *= 0.985; // Air drag
        p.vy *= 0.985;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        // Remove dead particles
        if (p.opacity <= 0 || p.y > canvas.height + 20) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;

        // Draw a nice metallic / realistic rectangle
        ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        ctx.restore();
      }

      if (particles.length > 0) {
        animationId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [triggerValue]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-45"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

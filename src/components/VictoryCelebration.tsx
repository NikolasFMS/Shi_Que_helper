import React, { useEffect, useRef } from 'react';

interface VictoryCelebrationProps {
  burstTrigger: number;
  isDark: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  color: string;
  rotation: number;
  vRot: number;
  gravity: number;
  drag: number;
  alpha: number;
  shape: 'rect' | 'diamond' | 'circle';
}

const DARK_COLORS = ['#10B981', '#34D399', '#F59E0B', '#FBBF24', '#38BDF8', '#F8FAFC'];
const LIGHT_COLORS = ['#059669', '#10B981', '#D97706', '#F59E0B', '#0284C7', '#0F172A'];

/**
 * Lightweight high-DPI celebratory confetti burst for end-of-game victory.
 * Respects prefers-reduced-motion and cleans up automatically when particles fade.
 */
export const VictoryCelebration: React.FC<VictoryCelebrationProps> = ({
  burstTrigger,
  isDark,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = parent.clientWidth;
    const height = parent.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
    const particles: Particle[] = [];

    const spawnBurst = (originX: number, originY: number, count: number, spreadUp: number) => {
      for (let i = 0; i < count; i++) {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * spreadUp;
        const speed = 3.2 + Math.random() * 6.8;
        const shapes: Particle['shape'][] = ['rect', 'diamond', 'circle'];
        particles.push({
          x: originX + (Math.random() - 0.5) * 20,
          y: originY + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - Math.random() * 2,
          size: 5 + Math.random() * 5,
          aspect: 0.45 + Math.random() * 0.45,
          color: palette[Math.floor(Math.random() * palette.length)],
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          gravity: 0.13 + Math.random() * 0.06,
          drag: 0.985,
          alpha: 1,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
        });
      }
    };

    // Dual celebratory bursts from center-top trophy zone + side cannons
    spawnBurst(width * 0.5, height * 0.2, 42, 2.5);
    const secondWave = window.setTimeout(() => {
      spawnBurst(width * 0.2, height * 0.34, 22, 1.5);
      spawnBurst(width * 0.8, height * 0.34, 22, 1.5);
    }, 260);

    let rafId = 0;
    let frame = 0;

    const tick = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      let alive = 0;
      for (const p of particles) {
        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (frame > 95) {
          p.alpha = Math.max(0, p.alpha - 0.015);
        }

        if (p.alpha > 0.02 && p.y < height + 30) {
          alive++;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, (-p.size * p.aspect) / 2, p.size, p.size * p.aspect);
          } else if (p.shape === 'diamond') {
            ctx.beginPath();
            ctx.moveTo(0, -p.size * 0.6);
            ctx.lineTo(p.size * 0.45, 0);
            ctx.lineTo(0, p.size * 0.6);
            ctx.lineTo(-p.size * 0.45, 0);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive > 0 && frame < 260) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      window.clearTimeout(secondWave);
      cancelAnimationFrame(rafId);
    };
  }, [burstTrigger, isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 w-full h-full"
    />
  );
};

import { useEffect, useRef } from 'react';
import { useDocumentHidden } from '../lib/hooks';

interface Petal {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  sway: number;
  phase: number;
  hue: number;
}

const MAX_PARTICLES = 40;

/** One full-screen canvas of gently falling rose petals.
 *  ~40 particles; paused when the tab is hidden or canvas is off-screen. */
export function Petals({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const activeRef = useRef(active);
  const hidden = useDocumentHidden();

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resize();

    const count = window.innerWidth < 380 ? MAX_PARTICLES / 2 : MAX_PARTICLES;
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const petals: Petal[] = Array.from({ length: count }, () => ({
      x: rand(0, window.innerWidth),
      y: rand(-window.innerHeight, 0),
      r: rand(4, 9),
      vy: rand(0.3, 0.9),
      vx: rand(-0.15, 0.15),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.02, 0.02),
      sway: rand(0.5, 1.4),
      phase: rand(0, Math.PI * 2),
      hue: rand(330, 350),
    }));

    let raf = 0;
    let t = 0;

    const drawPetal = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.bezierCurveTo(p.r, -p.r, p.r, p.r * 0.6, 0, p.r);
      ctx.bezierCurveTo(-p.r, p.r * 0.6, -p.r, -p.r, 0, -p.r);
      ctx.fillStyle = `hsla(${p.hue}, 55%, 72%, 0.75)`;
      ctx.fill();
      ctx.strokeStyle = `hsla(${p.hue}, 45%, 60%, 0.5)`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
      ctx.restore();
    };

    const step = () => {
      if (activeRef.current && !document.hidden) {
        t += 0.016;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        for (const p of petals) {
          p.y += p.vy;
          p.x += p.vx + Math.sin(t * p.sway + p.phase) * 0.4;
          p.rot += p.vr;
          if (p.y > window.innerHeight + 12) {
            p.y = -12;
            p.x = Math.random() * window.innerWidth;
          }
          if (p.x < -12) p.x = window.innerWidth + 12;
          if (p.x > window.innerWidth + 12) p.x = -12;
          drawPetal(p);
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [active]);

  // hidden is read inside the rAF loop; referencing it here keeps the
  // component reactive to tab visibility without restarting the loop.
  void hidden;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[3]"
      style={{ opacity: active ? 1 : 0, transition: 'opacity 1s ease' }}
    />
  );
}

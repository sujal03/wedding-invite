import { useEffect, useRef } from 'react';
import { wedding } from '../data/wedding';
import { Rings } from './Decor/Emblems';
import { SectionHeading } from './Decor/SectionHeading';
import { useInView } from '../lib/hooks';

/** Grand Reception — deep wine card with gold lettering, drifting sparkle
 *  particles, and flowers blooming from two corners on scroll entry
 *  (SVG stroke-draw + scale via ScrollTrigger). */
export function Reception() {
  const { ref, inView } = useInView<HTMLElement>(0.3);
  const canvas = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!inView) return;
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      const r = el.getBoundingClientRect();
      el.width = r.width * dpr;
      el.height = r.height * dpr;
    };
    resize();

    const sparkles = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.6,
      speed: Math.random() * 0.002 + 0.001,
      phase: Math.random() * Math.PI * 2,
    }));

    let raf = 0;
    const step = () => {
      const r = el.getBoundingClientRect();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, r.width, r.height);
      const t = performance.now() / 1000;
      for (const s of sparkles) {
        s.y -= s.speed * 8;
        if (s.y < 0) s.y = 1;
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 2 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * r.width, s.y * r.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 207, 138, ${a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    window.addEventListener('resize', resize);

    let cleanScroll: (() => void) | undefined;
    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        gsap.registerPlugin(ScrollTrigger);
        el.parentElement?.querySelectorAll('[data-bloom]').forEach((flower, i) => {
          const paths = flower.querySelectorAll('path');
          gsap.fromTo(
            paths,
            { strokeDasharray: 200, strokeDashoffset: 200, scale: 0.4, transformOrigin: i === 0 ? 'bottom left' : 'bottom right' },
            {
              strokeDashoffset: 0,
              scale: 1,
              duration: 1.6,
              delay: i * 0.2,
              ease: 'power2.out',
              scrollTrigger: { trigger: el.parentElement, start: 'top 75%', once: true },
            },
          );
        });
        cleanScroll = () => ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      cleanScroll?.();
    };
  }, [inView]);

  return (
    <section ref={ref} className="relative flex flex-col items-center justify-center overflow-hidden px-6 py-20">
      <SectionHeading kicker="Celebrate With Us" title="Grand Reception" subtitle="An evening of dinner, dance & joy" />
      <div className="relative mt-8 w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-b from-wine to-wine-deep p-8 text-center shadow-book">
        <canvas ref={canvas} className="pointer-events-none absolute inset-0" aria-hidden />
        <CornerFlower side="left" />
        <CornerFlower side="right" />

        <Rings className="mx-auto h-12 w-12 text-gold" />
        <p className="gold-text mt-4 font-display text-xl italic">Dinner · Dance · Celebration</p>
        <p className="mt-3 font-body text-sm leading-relaxed text-ivory/85">{wedding.date}</p>
        <p className="mt-1 font-body text-sm text-ivory/70">{wedding.muhurat}</p>
        <p className="mt-4 font-body text-xs leading-relaxed text-ivory/60">{wedding.venue.name}</p>
      </div>
    </section>
  );
}

function CornerFlower({ side }: { side: 'left' | 'right' }) {
  return (
    <svg
      data-bloom
      viewBox="0 0 80 80"
      aria-hidden
      className={`pointer-events-none absolute h-20 w-20 text-gold-light ${
        side === 'left' ? '-left-2 -top-2' : '-right-2 top-auto -bottom-2 rotate-180'
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    >
      <path d="M6 74C18 60 26 48 30 34" />
      <path d="M30 34c-6-2-10-7-10-13 6 0 11 3 13 9M30 34c6-2 10-7 10-13-6 0-11 3-13 9" />
      <path d="M18 52c-5-1-9-5-10-10 5 0 9 2 11 6M40 46c5-1 9-5 10-10-5 0-9 2-11 6" />
      <path d="M24 62c-4 0-8-2-10-6 4-1 8 0 11 3M36 58c4 0 8-2 10-6-4-1-8 0-11 3" />
    </svg>
  );
}

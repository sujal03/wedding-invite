import { useEffect, useRef } from 'react';
import { Rose, Marigold } from './Emblems';

/** Decorative 3D-looking roses fixed at screen corners: bloom in on first
 *  view, sway gently, and parallax slightly with scroll. */
export function CornerRoses() {
  const tl = useRef<HTMLDivElement | null>(null);
  const tr = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const els = [tl.current, tr.current].filter(Boolean) as HTMLDivElement[];
    if (!els.length) return;
    let cancelled = false;
    let cleanups: Array<() => void> = [];

    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        els.forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.6, rotate: i === 0 ? -20 : 20 },
            { opacity: 0.9, scale: 1, rotate: 0, duration: 1.6, delay: 0.2 + i * 0.2, ease: 'elastic.out(1, 0.6)' },
          );
          gsap.to(el, {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: { trigger: document.body, start: 'top top', end: 'max', scrub: 1.5 },
          });
        });

        cleanups.push(() => ScrollTrigger.getAll().forEach((t) => t.kill()));
      });
    });

    return () => {
      cancelled = true;
      cleanups.forEach((c) => c());
    };
  }, []);

  return (
    <>
      <div
        ref={tl}
        className="pointer-events-none fixed left-[-18px] top-[-10px] z-[5] h-28 w-28 origin-top-left text-gold-dark opacity-0 md:h-36 md:w-36"
        style={{ animation: 'sway 6s ease-in-out infinite' }}
        aria-hidden
      >
        <Rose className="h-full w-full drop-shadow-[0_4px_10px_rgba(110,31,47,0.25)]" />
      </div>
      <div
        ref={tr}
        className="pointer-events-none fixed right-[-18px] top-[-10px] z-[5] h-28 w-28 origin-top-right scale-x-[-1] text-gold-dark opacity-0 md:h-36 md:w-36"
        style={{ animation: 'sway 7s ease-in-out infinite reverse' }}
        aria-hidden
      >
        <Rose className="h-full w-full drop-shadow-[0_4px_10px_rgba(110,31,47,0.25)]" />
      </div>
    </>
  );
}

const STRING_COUNT = 5;

/** Hanging marigold garland strings along the top edge that swing on scroll velocity. */
export function Garland() {
  const wrap = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const strings = Array.from(el.children) as HTMLElement[];
    let stopped = false;
    let cleanups: Array<() => void> = [];

    import('gsap').then(({ gsap }) => {
      if (stopped) return;
      strings.forEach((s, i) => {
        gsap.set(s, { transformOrigin: 'top center' });
        gsap.to(s, {
          rotate: 3,
          duration: 2.2 + i * 0.3,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });

      let lastY = window.scrollY;
      let raf = 0;
      const onScroll = () => {
        const y = window.scrollY;
        const v = Math.min(Math.abs(y - lastY) / 30, 1.6);
        lastY = y;
        strings.forEach((s, i) => {
          gsap.to(s, { rotate: (i % 2 ? -1 : 1) * (3 + v * 9), duration: 0.4, overwrite: 'auto', onComplete: () => gsap.to(s, { rotate: 0, duration: 1.2, ease: 'elastic.out(1,0.5)' }) });
        });
      };
      const tick = () => {
        window.removeEventListener('scroll', onScroll);
        window.addEventListener('scroll', onScroll, { passive: true });
      };
      tick();
      raf = 0;
      void raf;
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    });

    return () => {
      stopped = true;
      cleanups.forEach((c) => c());
    };
  }, []);

  return (
    <div ref={wrap} className="pointer-events-none fixed inset-x-0 top-0 z-[4] flex justify-around" aria-hidden>
      {Array.from({ length: STRING_COUNT }).map((_, i) => (
        <div key={i} className="flex flex-col items-center" style={{ width: 40 }}>
          <div className="h-0 w-0 border-x-[3px] border-t-[6px] border-x-transparent border-t-gold" />
          <div className="h-6 w-px bg-gold/70 md:h-10" style={{ height: 18 + (i % 3) * 12 }} />
          <Marigold className={`h-6 w-6 ${i % 2 ? 'text-gold-dark' : 'text-wine'}`} />
        </div>
      ))}
    </div>
  );
}

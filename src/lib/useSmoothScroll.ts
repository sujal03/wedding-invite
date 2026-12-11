import { useEffect } from 'react';

/** Lenis smooth scrolling, wired into GSAP ScrollTrigger, enabled only
 *  after the book has been opened. */
export function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    let destroy: (() => void) | undefined;
    let cancelled = false;

    Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]).then(
      ([{ default: Lenis }, { gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
        lenis.on('scroll', ScrollTrigger.update);
        const raf = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        destroy = () => {
          gsap.ticker.remove(raf);
          lenis.destroy();
        };
      },
    );

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, [enabled]);
}

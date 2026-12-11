import { useEffect, useRef, useState } from 'react';

/** Registers a ScrollTrigger-driven reveal: soft blur-in + rise, once. */
export function useReveal<T extends HTMLElement>(options?: { y?: number; delay?: number }) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: (() => void) | undefined;

    let cancelled = false;
    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        gsap.fromTo(
          el,
          { opacity: 0, y: options?.y ?? 28, filter: 'blur(8px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            delay: options?.delay ?? 0,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          },
        );
        cleanup = () => ScrollTrigger.getAll().forEach((t) => t.trigger === el && t.kill());
      });
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, [options?.y, options?.delay]);

  return ref;
}

/** Pauses whatever the callback drives when the element is off-screen. */
export function useInView<T extends HTMLElement>(threshold = 0.05) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => setInView(entries[0]?.isIntersecting ?? false), {
      threshold,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function useDocumentHidden() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const onChange = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  return hidden;
}

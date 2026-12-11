import { useEffect, useRef } from 'react';
import { ChevronDown, GaneshEmblem, Rose } from '../Decor/Emblems';
import { wedding } from '../../data/wedding';

/** First page of the invite — exactly one screen, vertically centred.
 *  Ganesh medallion → families line → groom's name (letter blur-in) →
 *  "son of" → ornate "&" shimmer → bride's name → "daughter of" →
 *  invite line, all in one GSAP timeline. */
export function FirstPage() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let cleanups: Array<() => void> = [];

    import('gsap').then(({ gsap }) => {
      if (cancelled) return;
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, delay: 0.3 });

      tl.fromTo(
        el.querySelectorAll('[data-emblem]'),
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, duration: 0.9 },
      )
        .fromTo(
          el.querySelectorAll('[data-families]'),
          { opacity: 0, y: 14, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 },
          '-=0.4',
        );

      el.querySelectorAll('[data-name="groom"] [data-letter]').forEach((letter, i) => {
        tl.fromTo(
          letter,
          { opacity: 0, filter: 'blur(8px)', y: 8 },
          { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.35 },
          i === 0 ? '-=0.2' : '-=0.28',
        );
      });

      tl.fromTo(
        el.querySelectorAll('[data-parents="groom"]'),
        { opacity: 0, y: 10, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 },
      )
        .fromTo(
          el.querySelectorAll('[data-amp]'),
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2)' },
        )
        .fromTo(
          el.querySelectorAll('[data-amp] .amp-shimmer'),
          { xPercent: -150 },
          { xPercent: 150, duration: 1, ease: 'power1.inOut' },
          '-=0.3',
        );

      el.querySelectorAll('[data-name="bride"] [data-letter]').forEach((letter, i) => {
        tl.fromTo(
          letter,
          { opacity: 0, filter: 'blur(8px)', y: 8 },
          { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.35 },
          i === 0 ? '-=0.5' : '-=0.28',
        );
      });

      tl.fromTo(
        el.querySelectorAll('[data-parents="bride"]'),
        { opacity: 0, y: 10, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.6 },
      )
        .fromTo(
          el.querySelectorAll('[data-invite-line]'),
          { opacity: 0, y: 14, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.9 },
        )
        .fromTo(
          el.querySelectorAll('[data-chevron]'),
          { opacity: 0 },
          { opacity: 1, duration: 0.6 },
        );

      gsap.to(el.querySelectorAll('[data-chevron]'), {
        y: 6,
        repeat: -1,
        yoyo: true,
        duration: 0.9,
        ease: 'sine.inOut',
      });

      cleanups.push(() => tl.kill());
    });

    return () => {
      cancelled = true;
      cleanups.forEach((c) => c());
    };
  }, []);

  const letters = (name: string) =>
    name.split('').map((ch, i) => (
      <span key={i} data-letter className="inline-block whitespace-pre">
        {ch}
      </span>
    ));

  return (
    <section ref={root} className="paper-grain relative flex flex-col items-center justify-center overflow-hidden px-6 text-center">
      <Rose className="pointer-events-none absolute -left-4 top-10 h-20 w-20 text-gold/30" />
      <Rose className="pointer-events-none absolute -right-4 bottom-24 h-24 w-24 text-wine/15 scale-x-[-1]" />

      <div data-emblem className="relative h-20 w-20">
        <GaneshEmblem className="h-full w-full text-wine gold-sheen" />
      </div>

      <p data-families className="mt-6 font-body text-[11px] uppercase tracking-widest2 text-wine/60">
        Together with their families
      </p>

      <h2 data-name="groom" className="mt-4 font-display text-4xl font-semibold text-wine md:text-5xl">
        {letters(wedding.groom.name)}
      </h2>
      <p data-parents="groom" className="mt-2 font-body text-sm text-wine/70">
        son of {wedding.groom.parents}
      </p>

      <div data-amp className="relative my-5 overflow-hidden">
        <span className="gold-text font-display text-6xl italic md:text-7xl">&amp;</span>
        <span className="amp-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
      </div>

      <h2 data-name="bride" className="font-display text-4xl font-semibold text-wine md:text-5xl">
        {letters(wedding.bride.name)}
      </h2>
      <p data-parents="bride" className="mt-2 font-body text-sm text-wine/70">
        daughter of {wedding.bride.parents}
      </p>

      <p data-invite-line className="mt-8 max-w-xs font-body text-sm leading-relaxed text-wine/75">
        request the honour of your presence at their wedding celebration
      </p>

      <div data-chevron className="mt-10 text-gold-dark">
        <ChevronDown className="h-8 w-8" />
      </div>
    </section>
  );
}

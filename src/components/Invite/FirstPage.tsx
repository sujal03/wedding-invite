import { useEffect, useRef, useState } from 'react';
import { ChevronDown, GaneshEmblem, Rose } from '../Decor/Emblems';
import { wedding, heroPhoto } from '../../data/wedding';

/** Hero photo behind the names: soft, blurred, slowly Ken-Burns zooming,
 *  inside a thin gold arch frame. Falls back to a blush gradient if the
 *  photo isn't there yet. */
function ArchHero() {
  const [failed, setFailed] = useState(false);
  return (
    <div className="pointer-events-none absolute inset-x-0 top-2 bottom-10 overflow-hidden rounded-t-[999px] rounded-b-3xl border border-gold/50" aria-hidden>
      {!failed ? (
        <img
          src={heroPhoto}
          alt=""
          onError={() => setFailed(true)}
          className="kenburns h-full w-full scale-105 object-cover opacity-45 blur-[2px]"
          style={{ background: 'linear-gradient(160deg,#f3ddc0 0%,#d9a8a8 60%,#c98a9a 100%)' }}
        />
      ) : (
        <div className="kenburns h-full w-full" style={{ background: 'linear-gradient(160deg,#f6e6d2 0%,#e3bcbc 60%,#d4a3b3 100%)' }} />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ivory/70 via-ivory/35 to-ivory/80" />
    </div>
  );
}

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
          el.querySelectorAll('[data-arch]'),
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 1.1 },
          '-=0.6',
        )
        .fromTo(
          el.querySelectorAll('[data-families]'),
          { opacity: 0, y: 14, filter: 'blur(6px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7 },
          '-=0.7',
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
    <section
      ref={root}
      className="paper-grain relative flex flex-col items-center justify-center overflow-hidden px-4 py-10 text-center"
    >
      <Rose className="pointer-events-none absolute -left-4 top-10 h-20 w-20 text-gold/30" />
      <Rose className="pointer-events-none absolute -right-4 bottom-24 h-24 w-24 text-wine/15 scale-x-[-1]" />

      <div data-emblem className="relative z-10 h-16 w-16 md:h-20 md:w-20">
        <GaneshEmblem className="h-full w-full text-wine gold-sheen" />
      </div>

      <p data-families className="relative z-10 mt-4 font-body text-[10px] uppercase tracking-widest2 text-wine/60 md:text-[11px]">
        Together with their families
      </p>

      <div data-arch className="relative z-0 mt-5 w-full max-w-xs opacity-0">
        <ArchHero />
        <div className="relative z-10 flex flex-col items-center px-6 py-8">
          <h2 data-name="groom" className="font-display text-[clamp(1.9rem,8.5vw,3rem)] font-semibold leading-tight text-wine">
            {letters(wedding.groom.name)}
          </h2>
          <p data-parents="groom" className="mt-1 font-body text-[13px] text-wine/75">
            son of {wedding.groom.parents}
          </p>

          <div data-amp className="relative my-3 overflow-hidden">
            <span className="gold-text font-display text-[clamp(2.6rem,11vw,4rem)] italic leading-none">&amp;</span>
            <span className="amp-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
          </div>

          <h2 data-name="bride" className="font-display text-[clamp(1.9rem,8.5vw,3rem)] font-semibold leading-tight text-wine">
            {letters(wedding.bride.name)}
          </h2>
          <p data-parents="bride" className="mt-1 font-body text-[13px] text-wine/75">
            daughter of {wedding.bride.parents}
          </p>

          <p data-invite-line className="mt-5 max-w-[17rem] font-body text-[13px] leading-relaxed text-wine/80">
            request the honour of your presence at their wedding celebration
          </p>
        </div>
      </div>

      <div data-chevron className="mt-6 text-gold-dark">
        <ChevronDown className="h-7 w-7" />
      </div>
    </section>
  );
}

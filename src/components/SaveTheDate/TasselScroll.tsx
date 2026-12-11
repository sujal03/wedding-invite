import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { GaneshEmblem, Rose } from '../Decor/Emblems';
import { SectionHeading } from '../Decor/SectionHeading';
import { HandIcon } from './TasselArt';
import { wedding } from '../../data/wedding';
import { downloadIcs } from '../../lib/ics';

const PULL_THRESHOLD = 110;

/** A golden rod with a rolled parchment and a hanging gold tassel.
 *  Drag the tassel down (or tap) to unroll the parchment and reveal the
 *  date; a small hand demonstrates the pull once. */
export function TasselScroll() {
  const [progress, setProgress] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showHand, setShowHand] = useState(true);
  const dragged = useRef(false);

  const raw = useMotionValue(0);
  const spring = useSpring(raw, { stiffness: 260, damping: 22 });
  const tasselY = useTransform(spring, [0, 1], [0, PULL_THRESHOLD]);

  useEffect(() => {
    const unsub = spring.on('change', (v) => {
      setProgress(v);
      if (v >= 1 && !revealed) {
        setRevealed(true);
        setShowHand(false);
        import('canvas-confetti').then(({ default: confetti }) => {
          confetti({
            particleCount: 120,
            spread: 80,
            startVelocity: 38,
            origin: { y: 0.4 },
            colors: ['#d4af37', '#e8cf8a', '#c76b83', '#6e1f2f', '#f6e7c8'],
            scalar: 0.9,
            ticks: 220,
          });
        });
      }
    });
    return unsub;
  }, [spring, revealed]);

  const settle = () => {
    if (!revealed) {
      raw.set(0);
    } else {
      raw.set(1);
    }
  };

  const onTap = () => {
    if (revealed) return;
    dragged.current = true;
    setShowHand(false);
    raw.set(1);
  };

  const dragBindings = {
    drag: true,
    dragElastic: 0.12,
    dragConstraints: { top: 0, bottom: PULL_THRESHOLD + 30 },
    dragMomentum: false,
    onDrag: (_: unknown, info: { offset: { y: number } }) => {
      dragged.current = true;
      setShowHand(false);
      const p = Math.max(0, Math.min(1, info.offset.y / PULL_THRESHOLD));
      raw.set(p);
    },
    onDragEnd: settle,
    onTap,
  };

  return (
    <section className="paper-grain relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-transparent via-blush/40 to-transparent px-6 py-16 text-center">
      <SectionHeading kicker="Mark the Moment" title="Save the Date" subtitle={revealed ? 'See you there!' : 'Pull the tassel to reveal'} />

      <div className="relative mt-10 w-full max-w-xs">
        {/* rod */}
        <div className="relative mx-auto h-3 w-[112%] -translate-x-[5.4%]">
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-card" />
          <div className="absolute -left-1 -top-0.5 h-4 w-4 rounded-full bg-gradient-to-br from-gold-light to-gold-dark shadow" />
          <div className="absolute -right-1 -top-0.5 h-4 w-4 rounded-full bg-gradient-to-br from-gold-light to-gold-dark shadow" />
        </div>

        {/* parchment */}
        <div className="relative mx-auto mt-3 w-full">
          <div
            className="relative overflow-hidden rounded-md border border-gold/60 bg-[#fdf9f0] shadow-card transition-[height] duration-150"
            style={{ height: 96 + progress * 300 }}
          >
            <div className="absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[#e9dcbc] via-[#f6eeda] to-transparent" aria-hidden />
            <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#e9dcbc] via-[#f6eeda]/70 to-transparent" aria-hidden />
            <div className="absolute inset-0" style={{ opacity: progress < 0.15 ? 1 : 0, transition: 'opacity .3s' }}>
              <div className="mx-auto mt-4 h-3 w-3/4 rounded-full bg-gold/30" />
              <div className="mx-auto mt-3 h-3 w-2/3 rounded-full bg-gold/20" />
            </div>

            <div
              className="flex h-full flex-col items-center justify-center gap-2 px-5"
              style={{ opacity: Math.max(0, (progress - 0.4) / 0.4), transition: 'opacity .2s' }}
            >
              <GaneshEmblem className="h-12 w-12 text-gold-dark" />
              <Rose className="pointer-events-none absolute left-2 top-2 h-8 w-8 text-rose-300/70" />
              <Rose className="pointer-events-none absolute bottom-2 right-2 h-8 w-8 text-rose-300/70 scale-x-[-1]" />
              <p className="gold-text font-display text-2xl font-semibold leading-snug">{wedding.date}</p>
              <p className="font-body text-sm text-wine/80">Pheras &amp; Muhurat · {wedding.muhurat}</p>
              <p className="font-body text-xs text-wine/60">{wedding.venue.name}</p>
            </div>
          </div>

          {/* tassel */}
          <motion.div
            {...dragBindings}
            className="absolute -bottom-2 right-4 z-10 flex cursor-grab touch-none flex-col items-center active:cursor-grabbing"
            style={{ y: tasselY }}
            aria-label="Pull the tassel to reveal the date"
            role="button"
            tabIndex={0}
          >
            <div className="h-2 w-6 rounded-full bg-gold-dark" />
            <div className="w-px bg-gradient-to-b from-gold to-gold-dark" style={{ height: 54 }} />
            <div className="h-3 w-3 rounded-full border border-gold-dark bg-gold-light shadow-sm" />
            <div className="flex gap-[3px]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-[3px] rounded-b-full bg-gradient-to-b from-gold to-gold-dark"
                  style={{ height: 30 + (i === 2 ? 6 : 0) }}
                />
              ))}
            </div>
            <div className="h-2 w-6 rounded-full bg-gold-dark" />
          </motion.div>

          {showHand && !dragged.current && (
            <motion.div
              className="pointer-events-none absolute -bottom-10 right-16 z-10 text-wine/60"
              animate={{ y: [0, 34, 0] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              <HandIcon className="h-8 w-8" />
            </motion.div>
          )}
        </div>
      </div>

      {revealed && (
        <div className="mt-10 flex flex-col items-center gap-4">
          <Countdown targetISO={wedding.muhuratISO} />
          <button
            type="button"
            onClick={() =>
              downloadIcs({
                title: `Wedding — ${wedding.groom.name} & ${wedding.bride.name}`,
                description: `Pheras & Muhurat at ${wedding.muhurat}`,
                location: wedding.venue.name,
                startISO: wedding.muhuratISO,
              })
            }
            className="btn-primary"
          >
            Add to Calendar
          </button>
        </div>
      )}
    </section>
  );
}

function pad(n: number) {
  return n.toString().padStart(2, '0');
}

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  };
}

/** Live one-line countdown to the muhurat, driven by a single setInterval. */
export function Countdown({ targetISO }: { targetISO: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const { d, h, m, s } = parts(new Date(targetISO).getTime() - now);
  const cells: Array<[string, string]> = [
    [`${d}`, 'Days'],
    [pad(h), 'Hrs'],
    [pad(m), 'Min'],
    [pad(s), 'Sec'],
  ];

  return (
    <div className="flex items-center gap-2.5 rounded-2xl border border-gold/40 bg-white/70 px-5 py-3 shadow-card backdrop-blur-sm">
      {cells.map(([v, label], i) => (
        <div key={label} className="flex items-baseline gap-2.5">
          <div className="flex min-w-[2.4ch] flex-col items-center">
            <span className="font-display text-2xl font-semibold tabular-nums text-wine">{v}</span>
            <span className="mt-0.5 font-body text-[8px] uppercase tracking-widest text-wine/50">{label}</span>
          </div>
          {i < cells.length - 1 && <span className="-mt-4 text-gold">·</span>}
        </div>
      ))}
    </div>
  );
}

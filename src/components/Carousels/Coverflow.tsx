import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from '../Decor/Emblems';

const SPRING = { type: 'spring', stiffness: 260, damping: 30 } as const;

interface CoverflowProps<Item> {
  items: Item[];
  renderItem: (item: Item, index: number, active: boolean) => React.ReactNode;
  /** Extra vertical breathing room for neighbouring cards */
  maxCardWidth: number;
  /** rotateY offset per neighbour */
  angle?: number;
}

/** Hand-rolled 3D coverflow: one card per swipe/drag, snap to card,
 *  neighbours rotated, scaled to 0.8 and blurred. Infinite loop.
 *  Card width adapts to the viewport so it never overflows on phones. */
export function Coverflow<Item>({ items, renderItem, maxCardWidth, angle = 32 }: CoverflowProps<Item>) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const [offset, setOffset] = useState(0);
  const [vw, setVw] = useState(() => (typeof window !== 'undefined' ? window.innerWidth : 390));
  const viewport = useRef<HTMLDivElement | null>(null);
  const wrap = n > 1;

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const cardWidth = Math.min(maxCardWidth, Math.round(vw * 0.72));

  const go = (dir: 1 | -1) => {
    if (!wrap) return;
    setActive((a) => (a + dir + n) % n);
  };

  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onKey = (e: KeyboardEvent) => {
      if (document.activeElement && el.contains(document.activeElement)) {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, wrap]);

  const step = (dir: number) => {
    if (!wrap) return 0;
    let d = dir;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  return (
    <div className="relative w-full">
      <div
        ref={viewport}
        className="relative mx-auto flex touch-pan-y items-center justify-center overflow-hidden py-4"
        style={{ perspective: '1100px', height: '100%' }}
      >
        <motion.div
          className="flex items-center justify-center"
          drag={wrap ? 'x' : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.18}
          onDragEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50) go(info.offset.x < 0 ? 1 : -1);
            setOffset(0);
          }}
          onDrag={(_, info) => setOffset(Math.max(-80, Math.min(80, info.offset.x)))}
          animate={{ x: offset }}
          transition={SPRING}
        >
          {items.map((item, i) => {
            const d = step(i - active);
            const isActive = d === 0;
            const abs = Math.abs(d);
            return (
              <motion.div
                key={i}
                className="mx-2 shrink-0 cursor-pointer"
                style={{
                  width: cardWidth,
                  willChange: abs <= 1 ? 'transform' : undefined,
                }}
                animate={{
                  x: d * cardWidth * 0.62,
                  scale: isActive ? 1 : 0.8,
                  rotateY: -d * angle,
                  opacity: abs > 2 ? 0 : 1,
                  filter: isActive ? 'blur(0px)' : 'blur(3px)',
                  zIndex: 10 - abs,
                }}
                transition={SPRING}
                onClick={() => !isActive && go(d > 0 ? 1 : -1)}
              >
                {renderItem(item, i, isActive)}
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-6">
        <button
          type="button"
          aria-label="Previous card"
          onClick={() => go(-1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-white/70 text-wine shadow-sm active:scale-90"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to card ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${i === active ? 'w-5 bg-gold' : 'w-2 bg-gold/30'}`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label="Next card"
          onClick={() => go(1)}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-white/70 text-wine shadow-sm active:scale-90"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

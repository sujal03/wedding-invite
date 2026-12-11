import { useEffect, useRef, useState } from 'react';
import { GaneshEmblem, Rose } from '../Decor/Emblems';
import { wedding } from '../../data/wedding';
import { useApp } from '../../context/AppContext';

/** The 3D velvet book. CSS 3D (`perspective` + `preserve-3d`) drives the
 *  cover opening — same visual result as WebGL for a single flat cover,
 *  at a fraction of the bundle and guaranteed 60fps on mid-range phones.
 *  Roses in front of / behind the book react to pointer + gyro parallax. */
export function BookCover() {
  const { bookOpened, openBook } = useApp();
  const [zooming, setZooming] = useState(false);
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const rosesBack = useRef<HTMLDivElement | null>(null);
  const rosesFront = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bookOpened) return;
    const scene = sceneRef.current;
    if (!scene) return;

    const target = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      const r = scene.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
      target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const onGyro = (e: DeviceOrientationEvent) => {
      if (e.gamma != null) target.x = Math.max(-1, Math.min(1, e.gamma / 30));
      if (e.beta != null) target.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };
    let raf = 0;
    const tick = () => {
      if (rosesBack.current) {
        rosesBack.current.style.transform = `translate(${target.x * 10}px, ${target.y * 6}px)`;
      }
      if (rosesFront.current) {
        rosesFront.current.style.transform = `translate(${target.x * -16}px, ${target.y * -8}px)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onGyro, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onGyro);
    };
  }, [bookOpened]);

  useEffect(() => {
    if (!bookOpened) return;
    setZooming(true);
    const t = setTimeout(() => setZooming(false), 1600);
    return () => clearTimeout(t);
  }, [bookOpened]);

  if (bookOpened && !zooming) return null;

  return (
    <div
      ref={sceneRef}
      className="fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-ivory via-blush to-ivory"
      style={{
        pointerEvents: bookOpened ? 'none' : 'auto',
        transition: 'opacity 0.8s ease',
        opacity: bookOpened ? 0 : 1,
      }}
    >
      <div className="paper-grain absolute inset-0" />

      <div ref={rosesBack} className="absolute inset-0 transition-transform duration-300 ease-out">
        <Rose className="absolute left-[8%] top-[16%] h-16 w-16 text-wine/20 blur-[2px] md:h-24 md:w-24" />
        <Rose className="absolute right-[10%] top-[70%] h-20 w-20 text-wine/15 blur-[3px] scale-x-[-1] md:h-28 md:w-28" />
      </div>

      <div
        className="relative transition-transform duration-[1400ms] ease-in-out"
        style={{
          perspective: '1200px',
          transform: zooming ? 'scale(1.9) translateY(-6%)' : 'scale(1)',
        }}
      >
        <div
          className="relative h-[62vw] max-h-[420px] w-[44vw] max-w-[300px]"
          style={{ transformStyle: 'preserve-3d' }}
          onClick={openBook}
          role="button"
          aria-label="Open the wedding invitation"
          tabIndex={bookOpened ? -1 : 0}
          onKeyDown={(e) => e.key === 'Enter' && openBook()}
        >
          {/* pages block (visible once cover opens) */}
          <div
            className="absolute inset-0 rounded-r-md rounded-l-sm border border-gold/40 bg-[#fdf9f2] shadow-book"
            style={{ transform: 'translateZ(-2px)' }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
              <GaneshEmblem className="h-14 w-14 text-gold-dark" />
              <p className="font-display text-lg text-wine">You are invited</p>
            </div>
          </div>

          {/* cover — swings open around the spine */}
          <div
            className="absolute inset-0 rounded-r-md rounded-l-sm shadow-book"
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'left center',
              transform: bookOpened ? 'rotateY(-150deg)' : 'rotateY(0deg)',
              transition: 'transform 1.6s cubic-bezier(0.65, 0, 0.35, 1)',
              backfaceVisibility: 'hidden',
            }}
          >
            <div className="velvet-noise absolute inset-0 rounded-r-md rounded-l-sm bg-wine">
              <div className="absolute inset-0 rounded-r-md rounded-l-sm bg-gradient-to-r from-black/30 via-transparent to-black/10" />
              <div className="absolute inset-2 rounded-sm border border-gold/80" />
              <div className="absolute inset-3 rounded-sm border border-gold/30" />
              <div className="relative flex h-full flex-col items-center justify-center gap-3">
                <p className="font-body text-[8px] uppercase tracking-widest2 text-gold/70">The Wedding Of</p>
                <GaneshEmblem className="h-16 w-16 text-gold drop-shadow-[0_2px_6px_rgba(212,175,55,0.4)] gold-sheen md:h-20 md:w-20" />
                <p className="gold-text font-display text-xl tracking-wide">Save the Date</p>
                <p className="font-body text-[9px] uppercase tracking-widest text-gold/60">{wedding.date}</p>
              </div>
            </div>
            {/* cover thickness */}
            <div
              className="absolute inset-y-0 left-0 w-3 rounded-l-sm bg-wine-deep"
              style={{ transform: 'rotateY(-90deg) translateZ(-1.5px)' }}
            />
          </div>
        </div>
      </div>

      <div ref={rosesFront} className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out">
        <Rose className="absolute bottom-[10%] left-[14%] h-24 w-24 text-wine/30 blur-[2px] md:h-32 md:w-32" />
        <Rose className="absolute bottom-[18%] right-[12%] h-16 w-16 text-wine/25 blur-[2px] scale-x-[-1] md:h-24 md:w-24" />
      </div>

      <p
        className="pulse-soft absolute bottom-[8%] font-body text-xs uppercase tracking-widest2 text-wine/70"
        style={{ opacity: bookOpened ? 0 : undefined }}
      >
        Tap the book to open
      </p>
    </div>
  );
}

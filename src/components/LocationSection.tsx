import { useEffect, useRef, useState } from 'react';
import { wedding } from '../data/wedding';
import { MapPin } from './Decor/Emblems';
import { useReveal } from '../lib/hooks';

/** Location — stylised map card with an animated gold route drawing itself
 *  to a bouncing pin. Tap opens Google Maps; copy-address uses the
 *  Clipboard API with a toast. */
export function LocationSection() {
  const route = useRef<SVGPathElement | null>(null);
  const pin = useRef<SVGGElement | null>(null);
  const card = useReveal<HTMLDivElement>();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let cleanups: Array<() => void> = [];
    import('gsap').then(({ gsap }) => {
      import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const path = route.current;
        if (!path) return;
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 2.4,
          ease: 'power1.inOut',
          scrollTrigger: { trigger: path.closest('section'), start: 'top 70%', once: true },
          onComplete: () => {
            if (pin.current) {
              gsap.fromTo(
                pin.current,
                { y: -26, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, ease: 'bounce.out' },
              );
            }
          },
        });
        cleanups.push(() => ScrollTrigger.getAll().forEach((t) => t.kill()));
      });
    });
    return () => {
      cancelled = true;
      cleanups.forEach((c) => c());
    };
  }, []);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(wedding.venue.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt('Copy the address:', wedding.venue.address);
    }
  };

  return (
    <section className="flex flex-col items-center justify-center px-6 py-20">
      <h2 className="font-display text-3xl text-wine">Location</h2>
      <p className="mt-2 font-body text-xs uppercase tracking-widest2 text-wine/60">Find your way to us</p>

      <div ref={card} className="relative mt-8 w-full max-w-sm">
        <svg viewBox="0 0 320 220" className="w-full rounded-2xl border border-gold/40 bg-[#f6efe2] shadow-card">
          {/* stylised roads */}
          <g stroke="#e3d6bd" strokeWidth="10" strokeLinecap="round" fill="none">
            <path d="M-10 60 C 60 55, 110 80, 170 70 S 300 40, 330 60" />
            <path d="M40 -10 C 50 60, 30 140, 60 230" />
            <path d="M240 -10 C 230 80, 260 150, 240 230" />
          </g>
          <g stroke="#eee3cc" strokeWidth="4" fill="none">
            <path d="M-10 150 C 70 140, 130 170, 210 150 S 300 130, 330 150" />
            <path d="M140 -10 C 150 70, 130 150, 150 230" />
          </g>
          {/* park + water accents */}
          <rect x="20" y="170" width="52" height="36" rx="8" fill="#dfe7cf" />
          <path d="M280 190 q 20 -8 40 0 v 30 h -40 Z" fill="#d7e4ea" />

          {/* animated gold route */}
          <path
            ref={route}
            d="M12 118 C 60 108, 90 130, 130 118 S 200 92, 236 84"
            fill="none"
            stroke="#d4af37"
            strokeWidth="3.5"
            strokeDasharray="8 7"
            strokeLinecap="round"
          />

          {/* bouncing pin */}
          <g ref={pin} transform="translate(236 84)" opacity={0}>
            <ellipse cx="0" cy="4" rx="7" ry="2.4" fill="rgba(74,21,34,0.25)" />
            <path
              d="M0 -16c-6.5 0-11 4.6-11 10.4C-11 .6-5.4 6.8 0 12c5.4-5.2 11-11.4 11-17.6C11-11.4 6.5-16 0-16Z"
              fill="#a4232f"
            />
            <circle cx="0" cy="-6" r="3.6" fill="#fdf6ef" />
          </g>
        </svg>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={wedding.venue.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-wine px-6 py-3 font-body text-xs font-semibold uppercase tracking-widest2 text-ivory shadow-card active:scale-95"
          >
            <MapPin className="h-4 w-4" />
            Get directions
          </a>
          <button
            type="button"
            onClick={copyAddress}
            className="flex min-h-[44px] items-center justify-center rounded-full border border-wine/40 bg-white/80 px-6 py-3 font-body text-xs font-semibold uppercase tracking-widest2 text-wine active:scale-95"
          >
            {copied ? 'Copied ✓' : 'Copy address'}
          </button>
        </div>

        <p className="mt-4 text-center font-body text-xs leading-relaxed text-wine/60">{wedding.venue.address}</p>
      </div>

      {copied && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-wine px-5 py-2.5 font-body text-xs text-ivory shadow-book">
          Address copied ✓
        </div>
      )}
    </section>
  );
}

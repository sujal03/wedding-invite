import type { ReactNode } from 'react';
import { useReveal } from '../../lib/hooks';

/** Consistent, elegant section header: gold kicker, Playfair title,
 *  ornamental divider. Reveals with a soft blur-in once. */
export function SectionHeading({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
}) {
  const ref = useReveal<HTMLDivElement>({ y: 20 });

  return (
    <div ref={ref} className="mx-auto max-w-md px-6 text-center">
      <p className="font-body text-[10px] font-semibold uppercase tracking-widest2 text-gold-dark">{kicker}</p>
      <h2 className="mt-2 font-display text-[clamp(1.7rem,7vw,2.4rem)] leading-tight text-wine">{title}</h2>
      <div className="mt-3 flex items-center justify-center gap-2" aria-hidden>
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-gold">
          <path d="M6 0 12 6 6 12 0 6Z" fill="currentColor" />
        </svg>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
      {subtitle && <p className="mt-2 font-body text-xs text-wine/60">{subtitle}</p>}
    </div>
  );
}

/** Thin gold double-line frame wrapper used by cards. */
export function GoldFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-2xl border border-gold/50 ${className}`}>
      <div className="pointer-events-none absolute inset-1 rounded-xl border border-gold/25" aria-hidden />
      {children}
    </div>
  );
}

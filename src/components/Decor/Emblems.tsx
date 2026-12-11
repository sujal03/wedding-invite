import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Ornate Ganesh ji medallion / line-art emblem. */
export function GaneshEmblem(props: P) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden {...props}>
      <circle cx="60" cy="60" r="56" {...stroke} />
      <circle cx="60" cy="60" r="51" {...stroke} strokeWidth={0.8} />
      {/* crown */}
      <path d="M60 22c-3 4-8 6-8 12 0 5 4 8 8 8s8-3 8-8c0-6-5-8-8-12Z" {...stroke} />
      <path d="M52 42h16" {...stroke} />
      {/* head */}
      <path d="M45 58c0-9 7-15 15-15s15 6 15 15c0 7-4 11-7 13" {...stroke} />
      {/* ears */}
      <path d="M45 55c-5 1-9 5-9 10s4 8 8 8" {...stroke} />
      <path d="M75 55c5 1 9 5 9 10s-4 8-8 8" {...stroke} />
      {/* trunk */}
      <path d="M60 58c0 6-3 9-3 14 0 4 3 7 7 7 3 0 5-2 5-5" {...stroke} />
      {/* tusks */}
      <path d="M52 66c-2 2-2 5 0 7" {...stroke} strokeWidth={1.2} />
      <path d="M68 66c2 2 2 5 0 7" {...stroke} strokeWidth={1.2} />
      {/* body */}
      <path d="M50 70c-2 8-2 16 2 22h16c4-6 4-14 2-22" {...stroke} />
      <path d="M56 78h8" {...stroke} strokeWidth={1.1} />
      <path d="M55 84h10" {...stroke} strokeWidth={1.1} />
      {/* lotus base */}
      <path d="M46 96c4-4 9-5 14-5s10 1 14 5c-4 3-9 4-14 4s-10-1-14-4Z" {...stroke} />
      <path d="M60 91v9" {...stroke} strokeWidth={0.8} />
    </svg>
  );
}

export function Rose(props: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M32 14c7 0 12 5 12 11 0 5-4 9-9 10-6 1-11-3-12-8-1-6 3-12 9-13Z" />
        <path d="M32 18c4 0 7 3 7 7s-3 7-7 7-7-3-7-7 3-7 7-7Z" strokeWidth={1.1} />
        <path d="M22 30c-6 3-10 9-9 15 6 3 13 1 17-4" strokeWidth={1.1} />
        <path d="M42 30c6 3 10 9 9 15-6 3-13 1-17-4" strokeWidth={1.1} />
        <path d="M32 36v18" strokeWidth={1.3} />
        <path d="M32 46c-4-1-7-4-8-7M32 51c4-1 7-4 8-7" strokeWidth={1.1} />
      </g>
    </svg>
  );
}

export function Marigold(props: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <g {...stroke}>
        <circle cx="24" cy="24" r="5" />
        {[0, 45, 90, 135].map((a) => (
          <g key={a} transform={`rotate(${a} 24 24)`}>
            <ellipse cx="24" cy="12" rx="4.5" ry="7" strokeWidth={1.2} />
            <ellipse cx="24" cy="36" rx="4.5" ry="7" strokeWidth={1.2} />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function MehendiHand(props: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M24 58V34m0 0c-2-1-4-4-4-8V14c0-2 3-2 3 0v10m1-1V8c0-2 3-2 3 0v15m1-14V6c0-2 3-2 3 0v17m1-16c0-2 3-2 3 0v18c0 6-1 8-1 12" strokeWidth={1.4} />
        <path d="M31 37c6-2 10-7 11-13 1-2-2-3-3-1-2 4-5 7-8 9" strokeWidth={1.4} />
        <circle cx="26" cy="30" r="2" strokeWidth={1} />
        <path d="M27 44c3 1 6 0 8-2M25 50c4 2 8 1 11-1" strokeWidth={1} />
      </g>
    </svg>
  );
}

export function DholDancer(props: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke}>
        <circle cx="30" cy="14" r="5" strokeWidth={1.3} />
        <path d="M30 19v14M30 25l-9 5M30 25l10-4M30 33l-7 12M30 33l8 12" strokeWidth={1.4} />
        <path d="M42 20c4-1 7 2 8 6M20 24c-3-2-3-6-1-9" strokeWidth={1.1} />
        <path d="M8 46h20M36 46h20" strokeWidth={1.2} />
        <path d="M11 46v-4h14v4M39 46v-4h14v4" strokeWidth={1.1} />
        <path d="M10 42c-1-3 1-6 4-6M52 42c1-3-1-6-4-6" strokeWidth={1} />
      </g>
    </svg>
  );
}

export function MandapHavan(props: P) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M12 20 32 8l20 12" strokeWidth={1.4} />
        <path d="M16 20v32M48 20v32M12 52h40M10 24h44" strokeWidth={1.3} />
        <path d="M20 52c0-6 3-10 6-10 0-4 3-6 6-6s6 2 6 6c3 0 6 4 6 10" strokeWidth={1.2} />
        <path d="M32 50c-2-2-3-5-1-8 1 2 2 3 3 3 0-2 1-4 3-5 0 4 1 7-1 10" strokeWidth={1.1} />
        <circle cx="24" cy="30" r="1.4" strokeWidth={0.8} />
        <circle cx="40" cy="30" r="1.4" strokeWidth={0.8} />
      </g>
    </svg>
  );
}

export function ScrollIcon(props: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <g {...stroke}>
        <path d="M14 12c-3 0-5 2-5 5s2 5 5 5v14c0 3 2 5 5 5h15c3 0 5-2 5-5V17c0-3-2-5-5-5H14Z" strokeWidth={1.4} />
        <path d="M9 17c0-3 2-5 5-5" strokeWidth={1.4} />
        <path d="M18 22h12M18 28h12M18 34h8" strokeWidth={1.1} />
      </g>
    </svg>
  );
}

export function Rings(props: P) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.6}>
        <circle cx="19" cy="28" r="10" />
        <circle cx="30" cy="24" r="10" />
        <path d="M30 14l-3-5h6l-3 5Z" strokeWidth={1.2} />
      </g>
    </svg>
  );
}

export function ChevronDown(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M5 9l7 7 7-7" {...stroke} strokeWidth={2} />
    </svg>
  );
}

export function MapPin(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M12 21s-7-6.5-7-11a7 7 0 1 1 14 0c0 4.5-7 11-7 11Z" {...stroke} strokeWidth={1.8} />
      <circle cx="12" cy="10" r="2.5" {...stroke} strokeWidth={1.8} />
    </svg>
  );
}

export function PlayIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M8 5v14l11-7-11-7Z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" />
    </svg>
  );
}

export function ArrowLeft(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M15 5l-7 7 7 7" {...stroke} strokeWidth={2} />
    </svg>
  );
}

export function ArrowRight(props: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path d="M9 5l7 7-7 7" {...stroke} strokeWidth={2} />
    </svg>
  );
}

/** Small looping animated icon per function, used on carousel cards. */
export function FunctionIcon({ name, ...props }: { name: string } & P) {
  const n = name.toLowerCase();
  if (n.includes('haldi')) return <Marigold {...props} />;
  if (n.includes('mehendi')) return <MehendiHand {...props} />;
  if (n.includes('sangeet')) return <DholDancer {...props} />;
  if (n.includes('pheras') || n.includes('baraat')) return <MandapHavan {...props} />;
  if (n.includes('pujan')) return <GaneshEmblem {...props} />;
  return <Rings {...props} />;
}

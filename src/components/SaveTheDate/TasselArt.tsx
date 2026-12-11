import type { SVGProps } from 'react';

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

export function HandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <g {...stroke} strokeWidth={1.4}>
        <path d="M9 21V11m0 0V6.5a1 1 0 0 1 2 0V10m0-3.5a1 1 0 0 1 2 0V10m0-3a1 1 0 0 1 2 0v3m0-1.5a1 1 0 0 1 2 0V15c0 3.5-2 6-5 6s-4-2-6-5" />
      </g>
    </svg>
  );
}

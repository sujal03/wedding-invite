import { wedding } from '../data/wedding';
import { GaneshEmblem } from './Decor/Emblems';
import { useApp } from '../context/AppContext';

/** Closing — Ganesh emblem, farewell line, family line, small footer. */
export function Closing() {
  const { replay } = useApp();
  return (
    <section className="paper-grain flex flex-col items-center justify-center px-6 pb-16 pt-20 text-center">
      <GaneshEmblem className="h-20 w-20 text-wine gold-sheen" />
      <p className="mt-6 font-display text-[clamp(1.4rem,6vw,1.9rem)] italic leading-snug text-wine">
        We can't wait to celebrate with you
      </p>
      <div className="mt-4 flex items-center gap-2" aria-hidden>
        <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="text-gold">✦</span>
        <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
      <p className="mt-4 font-body text-sm text-wine/70">
        {wedding.closing.line}{' '}
        <span className="font-semibold text-wine">
          {wedding.closing.familyA} &amp; {wedding.closing.familyB}
        </span>{' '}
        families
      </p>
      <button
        type="button"
        onClick={replay}
        className="btn-secondary mt-8 !text-[10px]"
      >
        ↺ Replay the opening
      </button>
      <p className="mt-10 font-body text-[10px] uppercase tracking-widest text-wine/40">
        Made with love · {wedding.date}
      </p>
    </section>
  );
}

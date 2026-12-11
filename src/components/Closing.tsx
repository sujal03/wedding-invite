import { wedding } from '../data/wedding';
import { GaneshEmblem } from './Decor/Emblems';
import { useApp } from '../context/AppContext';

/** Closing — Ganesh emblem, farewell line, family line, small footer. */
export function Closing() {
  const { replay } = useApp();
  return (
    <section className="paper-grain flex flex-col items-center justify-center px-6 pb-16 pt-20 text-center">
      <GaneshEmblem className="h-20 w-20 text-wine gold-sheen" />
      <p className="mt-6 font-display text-2xl italic text-wine">We can't wait to celebrate with you</p>
      <p className="mt-4 font-body text-sm text-wine/70">
        {wedding.closing.line}{' '}
        <span className="font-semibold text-wine">
          {wedding.closing.familyA} &amp; {wedding.closing.familyB}
        </span>{' '}
        families
      </p>
      <div className="mt-3 h-px w-24 bg-gold/60" />
      <button
        type="button"
        onClick={replay}
        className="mt-8 min-h-[44px] rounded-full border border-gold/50 bg-white/70 px-6 py-2.5 font-body text-[10px] uppercase tracking-widest2 text-wine/70 active:scale-95"
      >
        ↺ Replay the opening
      </button>
      <p className="mt-10 font-body text-[10px] uppercase tracking-widest text-wine/40">
        Made with love · {wedding.date}
      </p>
    </section>
  );
}

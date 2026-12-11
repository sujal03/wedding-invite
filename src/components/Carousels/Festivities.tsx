import { Coverflow } from './Coverflow';
import { FunctionIcon } from '../Decor/Emblems';
import { SectionHeading } from '../Decor/SectionHeading';
import { functions } from '../../data/wedding';
import type { WeddingFunction } from '../../data/wedding';

/** Illustrated blurred scene background per function. */
function SceneBackground({ fn }: { fn: WeddingFunction }) {
  const gradients: Record<string, string> = {
    mataPujan: 'linear-gradient(160deg,#efe6d0 0%,#dccfa8 100%)',
    haldi: 'linear-gradient(160deg,#f7e7a8 0%,#e9c34d 100%)',
    mehendi: 'linear-gradient(160deg,#dfe9d4 0%,#87a86e 100%)',
    sangeet: 'linear-gradient(160deg,#e3c8ec 0%,#c07bb4 55%,#e0639a 100%)',
    baraatPheras: 'linear-gradient(160deg,#f3ddb0 0%,#c85a5a 60%,#a4232f 100%)',
    reception: 'linear-gradient(160deg,#8c4a5c 0%,#6e1f2f 100%)',
  };
  return (
    <div className="absolute inset-0 overflow-hidden rounded-t-xl">
      <div className="absolute inset-0" style={{ background: gradients[fn.key] ?? gradients.reception }} />
      <FunctionIcon
        name={fn.name}
        className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 text-white/40 blur-[1.5px]"
      />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/85 via-white/40 to-transparent" />
    </div>
  );
}

/** Wedding Festivities — 3D coverflow carousel, one card per function. */
export function Festivities() {
  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-b from-transparent via-blush/40 to-transparent py-16">
      <SectionHeading kicker="The Celebrations" title="Wedding Festivities" subtitle="Swipe through the celebrations" />

      <div className="mt-8">
        <Coverflow
          items={functions}
          maxCardWidth={280}
          renderItem={(fn, _i, isActive) => (
            <article
              className={`relative h-[400px] overflow-hidden rounded-xl border border-gold/50 bg-white shadow-card ${
                isActive ? 'ring-1 ring-gold/60' : ''
              }`}
              style={{ willChange: 'transform' }}
            >
              <SceneBackground fn={fn} />
              <div className="pointer-events-none absolute inset-1.5 rounded-[10px] border border-gold/30" aria-hidden />
              <div className="relative flex h-full flex-col items-center justify-end gap-1.5 p-5 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-white/80">
                  <FunctionIcon name={fn.name} className="h-8 w-8 text-wine" />
                </div>
                <h3 className="font-display text-[clamp(1.3rem,6vw,1.6rem)] text-wine">{fn.name}</h3>
                <p className="font-body text-sm font-medium text-wine/80">{fn.dayDate}</p>
                <p className="font-body text-sm text-wine/70">{fn.time}</p>
                <p className="font-body text-xs text-wine/60">{fn.place}</p>
                <div className="mt-1 flex items-center gap-2 rounded-full border border-gold/40 bg-white/70 px-3 py-1.5">
                  <span
                    className="h-4 w-4 rounded-full border border-black/10"
                    style={{ background: fn.swatch }}
                    aria-hidden
                  />
                  <span className="font-body text-[10px] font-semibold uppercase tracking-widest text-wine/80">
                    {fn.dressCode} · {fn.theme}
                  </span>
                </div>
              </div>
            </article>
          )}
        />
      </div>
    </section>
  );
}

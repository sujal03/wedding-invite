import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coverflow } from './Coverflow';
import { SectionHeading } from '../Decor/SectionHeading';
import { storyPhotos } from '../../data/wedding';
import { useApp } from '../../context/AppContext';

const FALLBACK = 'linear-gradient(160deg,#f3ddc0 0%,#d9a8a8 60%,#c98a9a 100%)';

/** Portrait photo with graceful placeholder if the file isn't there yet. */
function Photo({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="relative h-[340px] w-full overflow-hidden rounded-xl" style={{ background: FALLBACK }}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 text-wine/50">
          <svg viewBox="0 0 48 48" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth="1.4">
            <rect x="8" y="8" width="32" height="32" rx="4" />
            <circle cx="18" cy="19" r="3.5" />
            <path d="M8 34l10-9 7 6 6-5 9 8" />
          </svg>
          <p className="font-body text-xs">photo coming soon</p>
        </div>
      )}
    </div>
  );
}

/** Our Story — photo coverflow with caption bars; tap the centre card to
 *  zoom it with a Framer Motion layout animation. Photos 4+ lazy-load. */
export function OurStory() {
  const { photosLoaded, setPhotosLoaded } = useApp();
  const [zoomed, setZoomed] = useState<number | null>(null);

  useEffect(() => {
    if (photosLoaded) return;
    const t = setTimeout(setPhotosLoaded, 2500);
    return () => clearTimeout(t);
  }, [photosLoaded, setPhotosLoaded]);

  return (
    <section className="relative flex flex-col justify-center overflow-hidden bg-gradient-to-b from-transparent via-blush/50 to-transparent py-16">
      <SectionHeading kicker="Our Journey" title="Our Story" subtitle="Moments along the way" />

      <div className="mt-8">
        <Coverflow
          items={storyPhotos}
          maxCardWidth={270}
          renderItem={(photo, i, isActive) => (
            <motion.article
              layoutId={isActive ? `photo-${i}` : undefined}
              className="relative overflow-hidden rounded-xl border border-gold/40 bg-white shadow-card"
              onClick={isActive ? () => setZoomed(i) : undefined}
              style={{ cursor: isActive ? 'zoom-in' : 'pointer' }}
            >
              <Photo src={photo.src} alt={photo.caption} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine/85 via-wine/40 to-transparent px-4 pb-3 pt-10">
                <p className="font-display text-[13px] italic text-ivory">{photo.caption}</p>
              </div>
            </motion.article>
          )}
        />
      </div>

      <AnimatePresence>
        {zoomed !== null && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-wine-deep/80 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomed(null)}
            role="dialog"
            aria-label="Enlarged photo"
          >
            <motion.div
              layoutId={`photo-${zoomed}`}
              className="relative w-full max-w-sm overflow-hidden rounded-2xl"
              style={{ cursor: 'zoom-out' }}
            >
              <Photo src={storyPhotos[zoomed].src} alt={storyPhotos[zoomed].caption} />
              <div className="bg-white/90 px-4 py-3 text-center">
                <p className="font-display text-sm italic text-wine">{storyPhotos[zoomed].caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

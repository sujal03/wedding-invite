import { useEffect, useRef, useState } from 'react';
import { GaneshEmblem } from './Decor/Emblems';
import { heroPhoto, storyPhotos, wedding } from '../data/wedding';

/** Full-screen loader: gold Ganesh emblem with a thin circular progress ring.
 *  Preloads fonts, photos and the song; only releases at 100%. */
export function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    const urls = [heroPhoto, ...storyPhotos.map((p) => p.src), 'song.mp3'];
    let loaded = 0;
    const total = urls.length + 1; // + fonts stylesheet

    const bump = () => {
      loaded += 1;
      setProgress(Math.round((loaded / total) * 100));
    };

    const fontLink = document.querySelector<HTMLLinkElement>('link[rel="stylesheet"][href*="fonts.googleapis"]');
    if (fontLink) {
      if (fontLink.sheet) bump();
      else fontLink.addEventListener('load', bump, { once: true });
    } else {
      bump();
    }

    urls.forEach((url) => {
      const isAudio = url.endsWith('.mp3');
      if (isAudio) {
        // Probe the song but don't block long: a 404 resolves fast.
        const timeout = setTimeout(bump, 3000);
        fetch(url, { method: 'HEAD' })
          .then((res) => {
            clearTimeout(timeout);
            if (res.ok) new Audio(url).preload = 'auto';
            bump();
          })
          .catch(() => {
            clearTimeout(timeout);
            bump();
          });
        return;
      }
      const img = new Image();
      img.onload = bump;
      img.onerror = bump;
      img.src = url;
    });
  }, []);

  useEffect(() => {
    if (progress >= 100 && !done.current) {
      done.current = true;
      setFading(true);
      const t = setTimeout(onDone, 700);
      return () => clearTimeout(t);
    }
  }, [progress, onDone]);

  const R = 46;
  const C = 2 * Math.PI * R;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-ivory to-blush"
      style={{ opacity: fading ? 0 : 1, transition: 'opacity .6s ease' }}
    >
      <div className="relative h-32 w-32">
        <GaneshEmblem className="h-24 w-24 translate-x-4 translate-y-4 text-wine gold-sheen" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" stroke="#e5d3b3" strokeWidth="2" />
          <circle
            cx="50"
            cy="50"
            r={R}
            fill="none"
            stroke="#d4af37"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C - (C * progress) / 100}
            style={{ transition: 'stroke-dashoffset 0.3s ease' }}
          />
        </svg>
      </div>
      <p className="mt-6 font-body text-xs uppercase tracking-widest2 text-wine/70">
        {progress < 100 ? `Loading ${progress}%` : 'Welcome'}
      </p>
      <p className="mt-2 font-display text-sm italic text-wine/50">{wedding.date}</p>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { Howl } from 'howler';
import { PlayIcon, PauseIcon } from './Decor/Emblems';
import { wedding } from '../data/wedding';
import { useApp } from '../context/AppContext';

type Mode = 'loading' | 'player' | 'link';

/** Floating music button. If public/song.mp3 exists: Howler loop with a
 *  2s fade-in after the book opens, play/pause control. If it's missing,
 *  falls back to an "Our song" link. Unlocks audio on first tap (iOS). */
export function MusicButton() {
  const { bookOpened, audioOn, setAudioOn } = useApp();
  const howl = useRef<Howl | null>(null);
  const [mode, setMode] = useState<Mode>('loading');
  const wanted = useRef(false);

  useEffect(() => {
    let settled = false;
    const src = wedding.song.mp3;
    fetch(src, { method: 'HEAD' })
      .then((res) => {
        settled = true;
        setMode(res.ok ? 'player' : 'link');
        
      })
      .catch(() => {
        settled = true;
        setMode('link');
      });
    const t = setTimeout(() => {
      if (!settled) setMode('link');
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (mode !== 'player' || !bookOpened || howl.current) return;
    const h = new Howl({ src: [wedding.song.mp3], loop: true, volume: 0, html5: true });
    howl.current = h;
    if (wanted.current) {
      h.play();
      h.fade(0, 0.7, 2000);
    }
  }, [mode, bookOpened]);

  useEffect(() => {
    wanted.current = audioOn;
    const h = howl.current;
    if (!h) return;
    if (audioOn) {
      if (!h.playing()) h.play();
      h.fade(h.volume(), 0.7, 800);
    } else {
      h.fade(h.volume(), 0, 600);
      setTimeout(() => h.pause(), 650);
    }
  }, [audioOn]);

  const toggle = () => {
    if (mode === 'link') {
      window.open(wedding.song.youtubeUrl, '_blank', 'noopener');
      return;
    }
    setAudioOn(!audioOn);
  };

  const active = audioOn || (mode === 'player' && bookOpened);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={mode === 'link' ? 'Open our song' : audioOn ? 'Pause music' : 'Play music'}
      className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-wine/90 text-ivory shadow-book backdrop-blur active:scale-90"
      style={{
        opacity: bookOpened ? 1 : 0,
        pointerEvents: bookOpened ? 'auto' : 'none',
        transition: 'opacity .6s ease',
      }}
    >
      {mode === 'link' ? (
        <span className="font-body text-[10px] font-semibold tracking-wide">♪</span>
      ) : audioOn ? (
        <PauseIcon className="h-5 w-5" />
      ) : (
        <PlayIcon className="h-5 w-5" />
      )}
      {active && audioOn && mode === 'player' && (
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-wine/30" />
      )}
    </button>
  );
}

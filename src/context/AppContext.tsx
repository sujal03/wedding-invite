import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

interface AppState {
  bookOpened: boolean;
  audioOn: boolean;
  photosLoaded: boolean;
  openBook: () => void;
  setAudioOn: (on: boolean) => void;
  setPhotosLoaded: () => void;
  replay: () => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [bookOpened, setBookOpened] = useState(false);
  const [audioOn, setAudioOn] = useState(false);
  const [photosLoaded, setPhotosLoadedState] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('bookOpened') === '1') setBookOpened(true);
  }, []);

  const openBook = useCallback(() => {
    setBookOpened(true);
    try {
      sessionStorage.setItem('bookOpened', '1');
    } catch {
      /* private mode */
    }
  }, []);

  const setPhotosLoaded = useCallback(() => setPhotosLoadedState(true), []);

  const replay = useCallback(() => {
    setBookOpened(false);
    try {
      sessionStorage.removeItem('bookOpened');
    } catch {
      /* private mode */
    }
    window.scrollTo({ top: 0 });
  }, []);

  const value = useMemo(
    () => ({ bookOpened, audioOn, photosLoaded, openBook, setAudioOn, setPhotosLoaded, replay }),
    [bookOpened, audioOn, photosLoaded, openBook, setPhotosLoaded, replay],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppState {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

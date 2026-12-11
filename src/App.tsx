import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { useSmoothScroll } from './lib/useSmoothScroll';
import { Loader } from './components/Loader';
import { BookCover } from './components/Book/BookCover';
import { FirstPage } from './components/Invite/FirstPage';
import { TasselScroll } from './components/SaveTheDate/TasselScroll';
import { Festivities } from './components/Carousels/Festivities';
import { OurStory } from './components/Carousels/OurStory';
import { Reception } from './components/Reception';
import { LocationSection } from './components/LocationSection';
import { Closing } from './components/Closing';
import { Petals } from './components/Petals';
import { MusicButton } from './components/MusicButton';
import { CornerRoses, Garland } from './components/Decor/Flourish';

function Experience() {
  const { bookOpened, audioOn, setAudioOn } = useApp();
  const [loaded, setLoaded] = useState(false);
  useSmoothScroll(bookOpened);

  // Fades the music in automatically ~2s after the book opens.
  useEffect(() => {
    if (!bookOpened) return;
    const t = setTimeout(() => {
      if (!audioOn) setAudioOn(true);
    }, 2000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookOpened]);

  if (!loaded) {
    return <Loader onDone={() => setLoaded(true)} />;
  }

  return (
    <>
      <BookCover />
      <Garland />
      <CornerRoses />
      <Petals active={bookOpened} />
      <MusicButton />

      <main
        aria-hidden={!bookOpened}
        style={{
          opacity: bookOpened ? 1 : 0,
          transition: 'opacity .8s ease',
        }}
      >
        <FirstPage />
        <TasselScroll />
        <Festivities />
        <OurStory />
        <Reception />
        <LocationSection />
        <Closing />
      </main>
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Experience />
    </AppProvider>
  );
}

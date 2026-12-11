/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  WEDDING DETAILS — edit everything here, nothing else.
 *  Leave a value as [SQUARE BRACKETS] and it will render as a placeholder
 *  until you fill it in.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const wedding = {
  groom: {
    name: '[GROOM NAME]',
    parents: '[GROOM FATHER] & [GROOM MOTHER]',
  },
  bride: {
    name: '[BRIDE NAME]',
    parents: '[BRIDE FATHER] & [BRIDE MOTHER]',
  },

  date: '[DAY, DATE MONTH YEAR]',
  muhurat: '[MUHURAT TIME]',
  /** ISO string the countdown and .ics file use. Replace with the real
   *  muhurat date/time, e.g. '2026-02-14T19:30:00+05:30'. */
  muhuratISO: '2026-02-14T19:30:00+05:30',

  venue: {
    name: '[VENUE NAME, FULL ADDRESS]',
    address: '[VENUE NAME, FULL ADDRESS]',
    mapsUrl: '[PASTE MAPS LINK]',
  },

  /** Copy language: English / Hindi / Hinglish (UI copy ships in English). */
  language: 'English',

  closing: {
    line: 'With love, the',
    familyA: '[FAMILY A]',
    familyB: '[FAMILY B]',
  },

  /** Music: drop an MP3 at public/song.mp3 for the built-in player.
   *  If the file is missing, the floating button links to youtubeUrl. */
  song: {
    mp3: 'song.mp3',
    youtubeUrl: '[YOUTUBE LINK]',
  },
} as const;

export type FunctionKey =
  | 'mataPujan'
  | 'haldi'
  | 'mehendi'
  | 'sangeet'
  | 'baraatPheras'
  | 'reception';

export interface WeddingFunction {
  key: FunctionKey;
  name: string;
  dayDate: string;
  time: string;
  place: string;
  dressCode: string;
  theme: string;
  swatch: string;
  swatchText: string;
}

export const functions: WeddingFunction[] = [
  {
    key: 'mataPujan',
    name: 'Mata Pujan',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: 'Traditional',
    theme: 'beige',
    swatch: '#e8dcc4',
    swatchText: '#5a4a30',
  },
  {
    key: 'haldi',
    name: 'Haldi',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: 'Wear yellow',
    theme: 'yellow',
    swatch: '#f2c94c',
    swatchText: '#5a4a10',
  },
  {
    key: 'mehendi',
    name: 'Mehendi',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: 'Wear green',
    theme: 'green',
    swatch: '#4e7c4a',
    swatchText: '#f2f7ee',
  },
  {
    key: 'sangeet',
    name: 'Sangeet',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: 'Indo-western',
    theme: 'purple & pink',
    swatch: 'linear-gradient(135deg, #7b3f8c 0%, #e0639a 100%)',
    swatchText: '#fdf6ef',
  },
  {
    key: 'baraatPheras',
    name: 'Baraat & Pheras',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: 'Festive',
    theme: 'red & gold',
    swatch: 'linear-gradient(135deg, #a4232f 0%, #d4af37 100%)',
    swatchText: '#fdf6ef',
  },
  {
    key: 'reception',
    name: 'Reception',
    dayDate: '[____]',
    time: '[____]',
    place: '[____]',
    dressCode: '[____]',
    theme: 'wine & gold',
    swatch: 'linear-gradient(135deg, #6e1f2f 0%, #d4af37 100%)',
    swatchText: '#fdf6ef',
  },
];

/** Our Story photos. Drop portrait photos into the `public/photos/` folder
 *  with these exact names: photo1.jpg … photo8.jpg (jpg, png or webp). */
export const storyPhotos = [
  { src: 'photos/photo1.jpg', caption: '[CAPTION 1]' },
  { src: 'photos/photo2.jpg', caption: '[CAPTION 2]' },
  { src: 'photos/photo3.jpg', caption: '[CAPTION 3]' },
  { src: 'photos/photo4.jpg', caption: '[CAPTION 4]' },
  { src: 'photos/photo5.jpg', caption: '[CAPTION 5]' },
  { src: 'photos/photo6.jpg', caption: '[CAPTION 6]' },
  { src: 'photos/photo7.jpg', caption: '[CAPTION 7]' },
  { src: 'photos/photo8.jpg', caption: '[CAPTION 8]' },
];

export const heroPhoto = 'photos/photo1.jpg';

export const siteMeta = {
  title: '[GROOM NAME] & [BRIDE NAME] — Wedding Invitation',
  description: `[DAY, DATE MONTH YEAR] · [VENUE NAME, FULL ADDRESS]`,
};

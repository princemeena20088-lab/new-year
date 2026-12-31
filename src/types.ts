export type PageNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export interface LightboxItem {
  src: string;
  caption: string;
  date?: string;
}

export const TOTAL_PAGES = 7;

export const PAGE_TITLES: Record<PageNumber, string> = {
  1: 'Welcome',
  2: 'A Little Message',
  3: 'Our Journey',
  4: 'A Promise',
  5: 'Little Surprise',
  6: 'My Promises',
  7: 'Our 2027',
};

/**
 * Exact uploaded media mapping from /public/assets/aistudio/
 * - Page 1: 1.jpg, 2.jpg, 3.mp4 (video uploaded in slot 3)
 * - Page 2: 4.jpg, 5.jpg, Voicenote, song
 * - Page 3: 6.jpg (13 Oct), 7.jpg (28 Oct), 8.jpg (14 Dec), 9.jpg (16 Dec), 10.jpg (24 Dec)
 * - Pages 4, 5, 6, 7: NO photographs
 */
export const MEDIA = {
  // Page 1
  photo1: '/assets/aistudio/1._jpg_68e6f8e4.jpg',
  photo2: '/assets/aistudio/2._jpg_9950c2b9.jpg',
  video3: '/assets/aistudio/3.mp4_119d1908.mp4',

  // Page 2
  photo4: '/assets/aistudio/4._jpg_4bbfdcc3.jpg',
  photo5: '/assets/aistudio/5._jpg_08943846.jpg',
  voiceNote: '/assets/aistudio/Voicenote_b9e44a6f.m4a',
  backgroundSong: '/assets/aistudio/song_1dadf858.mp3',

  // Page 3
  photo6: '/assets/aistudio/6._jpg_743c4e43.jpg', // 13 October 2026
  photo7: '/assets/aistudio/7._jpg_10b80228.jpg', // 28 October 2026
  photo8: '/assets/aistudio/8._jpg_0570d4b9.jpg', // 14 December 2026
  photo9: '/assets/aistudio/9._jpg_0b7aa41b.jpg', // 16 December 2026
  photo10: '/assets/aistudio/10._jpg_8fc22b2b.jpg', // 24 December 2026
  photo13: '/assets/aistudio/13.jpg_48ea1baf.jpg', // 16 December 2026 — Movie date theatre selfie
} as const;

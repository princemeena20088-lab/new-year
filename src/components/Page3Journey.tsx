import React from 'react';
import { LightboxItem, MEDIA } from '../types';
import { PolaroidFrame, RibbonBow } from './RomanticDecor';
import { CinemaTicketWidget, TrainJourneyWidget } from './UniqueExperiences';

interface Page3JourneyProps {
  onZoomPhoto: (item: LightboxItem) => void;
}

interface TimelineEntry {
  id: string;
  heading: string;
  dateLabel?: string;
  paragraphs: string[];
  photo?: {
    src: string;
    alt: string;
    caption: string;
    date: string;
    tilt: string;
    backNote?: string;
  };
  highlight?: boolean;
}

/**
 * STRICT PRESERVATION:
 * Every personal paragraph below preserves the EXACT original Hindi/Hinglish wording
 * provided by Priyansh — no translations, no spelling/grammar changes, no shortening,
 * no rearranging. Only suitable emojis are kept/added gently.
 */
const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'first-dm',
    heading: '15 SEPTEMBER 2026 — OUR FIRST DM',
    dateLabel: '15 September 2026',
    paragraphs: [
      '15 sep apni 1st dm chat kisko pata tha ye apni baate dhire dhire etni close ho jaegi mera toh kisi se koi connection build krne ka irada bhi nhi tha bas Mera mind thik ni rehta tha toh mood fresh krne gc me aara tha fir dhire dhire apni baat huii',
      'Sach bolu toh meko esa hi lagta he god ne mere acche ke liye meri life ko happy krne ke liye meko terse milaya 🫠♥️',
    ],
  },
  {
    id: 'friendship-special',
    heading: 'OUR FRIENDSHIP BECAME SOMETHING SPECIAL',
    dateLabel: 'September 2026',
    paragraphs: [
      'Fir dhire dhire apan acche friends ban gye, fir jab mene teri family photos dekhi toh sach me meko bhout apna sa closely feel hua yrr jese ye toh mere apne log he uske baad se hi meko kuch alag sa feel hone laga or dhire dhir idk par tu meko bhout apni si lagne lag gyi par mene kudhko control kara nhi priyansh, but sach me teko dekhte hi terse baat krne ke baad esa hi lagta ye mere apne he meko esa feel kabhi ni hua sud tu bhout acchi he eseleye ya kuch or,',
    ],
  },
  {
    id: 'birthday',
    heading: '29 SEPTEMBER 2026 — MY BIRTHDAY',
    dateLabel: '29 September 2026',
    paragraphs: [
      '29 sep mere birthday pe jab tune wish kra meri edit banai meko bhout accha or special feel hua tha, suru me toh gc valo ne pura mood kharab kr diya par tune sab thik kr diya uske baad apni baate hue calls pe lambi ese fir acche friend ban gye',
    ],
  },
  {
    id: 'first-meeting',
    heading: '12 OCTOBER 2026 — OUR FIRST MEETING',
    dateLabel: '12 October 2026',
    paragraphs: [
      '12oct apni 1st meeting, me bhout insecure tha, apne looks se, apni body language se sabse, meko toh esa lag ra tha syd ishika meko dekh ke hi bhag jaegi idk but meko bhout overthinkig ho ri thi 😭',
      'Fir jab me terse Mila toh sab thik ho gya apni 1st meeting jab me terse Mila tha 😭 ✋🏻',
      'Vese moment toh bhout akword tha suru me but dhire dhire sab thik ho gya or, jab me apni 1st meeting ke photos dekhta hu toh meko bhout accha or bura feel hora he ki mere photos bekar aae he bekar dikh ra tha but jo time tha vo best time tha jab me ja ra tha toh meko rona aa gya, kuki me terse bhout jyada pyar krta hu 😭 👉🏻👈🏻',
    ],
  },
  {
    id: 'became-us',
    heading: '13 OCTOBER 2026 — THE DAY WE BECAME US',
    dateLabel: '13 October 2026',
    highlight: true,
    paragraphs: [
      'The day we officially began our relationship. ♥️✨',
    ],
    photo: {
      src: MEDIA.photo6,
      alt: '13 October 2026 — The day we became us',
      caption: 'The day we became us ♥',
      date: '13 October 2026',
      tilt: 'sm:-rotate-2 rotate-[-1deg]',
      backNote: 'The way you look at me here still makes my heart melt. 🥹',
    },
  },
  {
    id: 'second-meeting',
    heading: '26 OCTOBER 2026 — OUR SECOND MEETING',
    dateLabel: '26 October 2026',
    paragraphs: [
      'Fir me baad me terse firse milne aa gya 26oct ko fir aoan ghume moj masti ki or 28 oct ko apni 1st cheek kiss 💋',
    ],
  },
  {
    id: 'first-cheek-kiss',
    heading: '28 OCTOBER 2026 — OUR FIRST CHEEK KISS',
    dateLabel: '28 October 2026',
    highlight: true,
    paragraphs: [
      'My 1st kiss 😭✋🏻 me eske bare me jyada bak bak ni krunga bas ye meko hamesha chahiye 🥺👉🏻 👈🏻',
    ],
    photo: {
      src: MEDIA.photo7,
      alt: '28 October 2026 — Our first cheek kiss with lipstick marks',
      caption: 'Our first cheek kiss 💋',
      date: '28 October 2026',
      tilt: 'sm:rotate-2 rotate-[1deg]',
      backNote: 'My favourite lipstick art forever. Never washing that smile off! 💋',
    },
  },
  {
    id: 'met-again',
    heading: '14 DECEMBER 2026 — WE MET AGAIN',
    dateLabel: '14 December 2026',
    paragraphs: [
      'Uske baad me terse milne dec 14 ko aaya ha es time apne bich ladai ho gyi bhout kuch hua me us baat ke liye abhi bhi guilty but par sach bolu toh jab tu merse dur jati he meko essa feel hota he toh meko bilkul accha ni hota or me thoda naraj ho jata hu teko pura apna samajhta hu toh me thoda haq bhi jatata hu but esse apna bond or strong ho gya shona 💋 😭 I love you soo much ishika 😭🥺👉🏻👈🏻',
    ],
    photo: {
      src: MEDIA.photo8,
      alt: '14 December 2026 — We met again',
      caption: 'Even stronger together 🥹',
      date: '14 December 2026',
      tilt: 'sm:-rotate-2 rotate-[-1deg]',
      backNote: 'No matter the little fights, choosing you gets easier every day. ♥',
    },
  },
  {
    id: 'cafe-date',
    heading: 'OUR CAFE DATE ☕❤️',
    dateLabel: 'December 2026',
    paragraphs: [
      'And fir apni cafe date bhout jyada best thi bhout enjoy kara sachhi me or mene teko bhout sara hug kara tha yrr 😭',
      'Maje aa gye 😋👉🏻👈🏻',
      'Or godi me bhi uthaya tha haww kitni cutu or meri lag ri thi tu meko 💋😭',
    ],
  },
  {
    id: 'fever',
    heading: '15 DECEMBER 2026 — WE BOTH GOT FEVER',
    dateLabel: '15 December 2026',
    paragraphs: [
      'Fir 15 dec ko dono ko fever ho gya toh mil ni pae',
    ],
  },
  {
    id: 'first-lip-kiss',
    heading: '16 DECEMBER 2026 — OUR FIRST LIP KISS',
    dateLabel: '16 December 2026',
    highlight: true,
    paragraphs: [
      'Nd apni 1st kiss bhi 16 dec ko bhi thi jab bhi vo time yaad krta hu hb tej ho jati he meko sach me bhout accha feel hota he 😭✋🏻',
      'Meko toh hamesha kissi chahiye abb terse me or jyada chipku ho gyaa 😭😭',
      'Tune meko bigad diya abb sambhalna bhi padega cutu 💋',
    ],
    photo: {
      src: MEDIA.photo9,
      alt: '16 December 2026 — Our first lip kiss',
      caption: 'My heart still races 🥹💋',
      date: '16 December 2026',
      tilt: 'sm:rotate-2 rotate-[1deg]',
      backNote: 'I smiled for the rest of the entire day after this moment. 🫠',
    },
  },
  {
    id: 'movie-date',
    heading: '16 DECEMBER 2026 — OUR MOVIE DATE 🎬',
    dateLabel: '16 December 2026',
    paragraphs: [
      'Fir 17 dec ko apni movie date bhout achhi gyi sach me yrr kya ho rom-com movie thi ettha meri life ki sabse Best movie thi sachhi me maje aa gye 😭🔪',
    ],
    photo: {
      src: MEDIA.photo13,
      alt: '16 December 2026 — Our movie date theatre selfie',
      caption: 'Our movie date 🎬♥',
      date: '16 December 2026',
      tilt: 'sm:-rotate-2 rotate-[-1deg]',
      backNote: 'Best rom-com ever — mostly because you were sitting right beside me. 🍿',
    },
  },
  {
    id: 'came-back',
    heading: '24 DECEMBER 2026 — I CAME BACK AGAIN',
    dateLabel: '24 December 2026',
    highlight: true,
    paragraphs: [
      'Fir bhaii meko jane ka bilkul man ni kr ra tha but me 24 dec ko firse aa gya yrr 😭 meko es baat pe sachhi me belive ni ho ra me terse kis hadd tak pyar krta hu me train me 12hr khade khad aaya tha me bhari train me chadh gya me chahta toh cancle nhi kr sakta tha bheed dekh ke but meko terse milna tha toh me aa gya 😭✌🏻',
      'I love you soo much ishika 😭🥺👉🏻👈🏻',
    ],
    photo: {
      src: MEDIA.photo10,
      alt: '24 December 2026 — Sunset hug after coming back again',
      caption: '12 hours just to hold you ♥',
      date: '24 December 2026',
      tilt: 'sm:-rotate-1 rotate-[1deg]',
      backNote: 'I would stand in a hundred crowded trains just for one sunset hug like this. 🥹',
    },
  },
];

export const Page3Journey: React.FC<Page3JourneyProps> = ({ onZoomPhoto }) => {
  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 animate-page-enter">
      {/* Page Heading */}
      <section className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <div className="flex justify-center mb-3">
          <RibbonBow className="w-14 h-8" color="#c94c76" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-2">
          Chapter Three · Our Timeline
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3c2230] leading-tight text-balance">
          Our Journey ❤️
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e]">
          Every date, every little memory, and every feeling — exactly the way I lived it with you.
        </p>
      </section>

      {/* Vertical Timeline */}
      <div className="relative">
        {/* Central spine line (left-aligned on mobile, centered on md+) */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-4 md:left-1/2 md:-translate-x-1/2 w-[1.5px] bg-gradient-to-b from-[#e8b3c6] via-[#d7bde8] to-[#e6c989]"
        />

        <div className="space-y-10 sm:space-y-14">
          {TIMELINE_ENTRIES.map((entry, idx) => {
            const isEven = idx % 2 === 0;
            const hasPhoto = !!entry.photo;

            return (
              <article
                key={entry.id}
                className="relative pl-12 md:pl-0"
              >
                {/* Heart marker dot on timeline */}
                <span
                  aria-hidden="true"
                  className={`absolute left-[7px] md:left-1/2 md:-translate-x-1/2 top-5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] border-2 ${
                    entry.highlight
                      ? 'bg-[#c94c76] border-[#fff5f8] text-white shadow-[0_0_0_4px_rgba(201,76,118,0.18)]'
                      : 'bg-[#fff5f8] border-[#d695ae] text-[#c94c76]'
                  }`}
                >
                  ♥
                </span>

                {hasPhoto && entry.photo ? (
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 items-center ${
                      isEven ? '' : 'md:[&>*:first-child]:order-2'
                    }`}
                  >
                    {/* Story card */}
                    <div
                      className={`rounded-2xl p-6 sm:p-7 border transition-shadow ${
                        entry.highlight
                          ? 'bg-[#fff9fb] border-[#e6c989] shadow-[0_14px_32px_-14px_rgba(200,162,88,0.3)]'
                          : 'bg-white/95 border-[#efd4e0] shadow-[0_12px_28px_-14px_rgba(92,36,59,0.14)]'
                      }`}
                    >
                      {entry.dateLabel && (
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#9b657c] font-medium mb-1.5 tabular-nums">
                          {entry.dateLabel}
                        </p>
                      )}
                      <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#3c2230] leading-snug mb-3.5">
                        {entry.heading}
                      </h2>
                      <div className="space-y-3">
                        {entry.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="font-hand text-[23px] sm:text-[25px] leading-[1.35] text-[#4a2839]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                      {entry.id === 'movie-date' && <CinemaTicketWidget />}
                      {entry.id === 'came-back' && <TrainJourneyWidget />}
                    </div>

                    {/* Polaroid photo */}
                    <div className="max-w-[290px] w-full mx-auto">
                      <PolaroidFrame
                        src={entry.photo.src}
                        alt={entry.photo.alt}
                        caption={entry.photo.caption}
                        date={entry.photo.date}
                        backNote={entry.photo.backNote}
                        tilt={entry.photo.tilt}
                        tapePosition={idx % 2 === 0 ? 'top' : 'corners'}
                        onZoom={onZoomPhoto}
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    className={`md:w-[46%] ${
                      isEven ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                    }`}
                  >
                    <div className="rounded-2xl bg-white/95 border border-[#efd4e0] p-6 sm:p-7 shadow-[0_12px_28px_-14px_rgba(92,36,59,0.14)]">
                      {entry.dateLabel && (
                        <p className="text-[11px] uppercase tracking-[0.18em] text-[#9b657c] font-medium mb-1.5 tabular-nums">
                          {entry.dateLabel}
                        </p>
                      )}
                      <h2 className="font-display text-2xl sm:text-[26px] font-semibold text-[#3c2230] leading-snug mb-3.5">
                        {entry.heading}
                      </h2>
                      <div className="space-y-3">
                        {entry.paragraphs.map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="font-hand text-[23px] sm:text-[25px] leading-[1.35] text-[#4a2839]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Emotional Transition to Page 4 */}
      <section className="mt-16 max-w-2xl mx-auto text-center rounded-2xl border border-[#eed4df] bg-gradient-to-br from-[#fff5f8] via-white to-[#f5effc] p-7 sm:p-9 shadow-[0_14px_32px_-16px_rgba(92,36,59,0.16)]">
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-2">
          And this is only the beginning…
        </p>
        <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#3c2230] leading-snug">
          From Our First Message to Every Tomorrow
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e] leading-relaxed">
          Every date above means the whole world to me. Next, I wrote a quiet little promise just for you inside an envelope.
        </p>
      </section>
    </div>
  );
};

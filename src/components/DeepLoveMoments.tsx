import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { RibbonBow } from './RomanticDecor';

/**
 * 1. PAGE 1 — Soft Handwritten Dedication Card
 */
export const DedicationVowNote: React.FC = () => (
  <section className="max-w-xl mx-auto mt-8 text-center px-2">
    <div className="relative rounded-2xl border border-[#efd4e0] bg-gradient-to-br from-[#fff7fa] via-white to-[#f6effc] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_14px_34px_-16px_rgba(92,36,59,0.14)]">
      <div
        aria-hidden="true"
        className="flex items-center justify-center gap-2 text-[#c8a258] mb-3"
      >
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#d4b06a]" />
        <span className="text-xs">♥</span>
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#d4b06a]" />
      </div>
      <p className="font-hand text-[24px] sm:text-[27px] leading-[1.38] text-[#452335]">
        &ldquo;If I had to live 2026 all over again, I would still find you on 15 September — just so I could fall in love with you twice.&rdquo;
      </p>
      <p className="mt-2.5 text-[11px] uppercase tracking-[0.2em] text-[#9b657c] font-medium">
        Always yours · Priyansh
      </p>
    </div>
  </section>
);

/**
 * 2. PAGE 4 — "Little Things I Quietly Love About You"
 * Five delicate petal notes that softly unfold when tapped.
 */
const QUIET_NOTES = [
  'The way your eyes light up whenever you smile right at me. 🥹',
  'How calm and safe the whole world feels the moment I hug you. 🧸',
  'How even on my worst days, one message from you fixes my entire mood. ♥',
  'The cute way you look at me when you are trying not to blush. 🫠',
  'That out of everyone in the entire world, you chose to stay with me. 🧿',
];

export const QuietThingsINotice: React.FC = () => {
  const [opened, setOpened] = useState<Record<number, boolean>>({});
  const openCount = Object.values(opened).filter(Boolean).length;

  return (
    <section className="max-w-xl mx-auto mt-10 rounded-2xl border border-[#ebd0dc] bg-white/92 backdrop-blur-sm p-6 sm:p-8 shadow-[0_16px_40px_-18px_rgba(92,36,59,0.16)]">
      <div className="text-center mb-6">
        <div className="flex justify-center mb-2">
          <RibbonBow className="w-11 h-6" color="#d4638a" />
        </div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b657c] font-medium tabular-nums">
          Little Things I Notice · {openCount} of {QUIET_NOTES.length}
        </p>
        <h3 className="font-display text-3xl sm:text-[34px] font-semibold text-[#3c2230] leading-tight mt-1">
          Quietly Falling For You
        </h3>
        <p className="text-xs sm:text-sm text-[#765063] mt-1">
          Tap each petal to read one tiny thing I love about you.
        </p>
      </div>

      <div className="space-y-3">
        {QUIET_NOTES.map((note, idx) => {
          const isOpen = !!opened[idx];
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setOpened((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              className={`w-full text-left rounded-xl border px-4 py-3.5 transition-all duration-300 cursor-pointer ${
                isOpen
                  ? 'bg-gradient-to-r from-[#fff5f8] via-[#fffdf9] to-[#f6effc] border-[#e2c27e] shadow-[0_8px_20px_-12px_rgba(200,162,88,0.3)]'
                  : 'bg-[#fff9fb] border-[#f0d8e3] hover:bg-[#fceef3]'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-[#c94c76] text-white'
                        : 'bg-[#f8dfea] text-[#a54c6f]'
                    }`}
                  >
                    {isOpen ? '♥' : idx + 1}
                  </span>
                  {isOpen ? (
                    <p className="font-hand text-[22px] sm:text-[24px] leading-snug text-[#3f2032] animate-page-enter">
                      {note}
                    </p>
                  ) : (
                    <span className="text-sm text-[#8e6076] italic">
                      Tap to open petal {idx + 1}…
                    </span>
                  )}
                </div>
                {!isOpen && (
                  <Heart className="w-4 h-4 text-[#d88aa7] shrink-0" />
                )}
              </div>
            </button>
          );
        })}
      </div>

      {openCount === QUIET_NOTES.length && (
        <p className="mt-5 text-center font-hand text-2xl text-[#b13d64] animate-page-enter">
          And honestly… I could write a thousand more. ♥
        </p>
      )}
    </section>
  );
};

/**
 * 3. PAGE 7 — Silent Prayer Under the Stars + Flying Kisses Overlay Button
 */
interface FlyingKiss {
  id: number;
  left: string;
  glyph: string;
}

export const SilentPrayerSection: React.FC = () => {
  const [kisses, setKisses] = useState<FlyingKiss[]>([]);
  const [kissCount, setKissCount] = useState(0);

  const sendFlyingKiss = () => {
    setKissCount((c) => c + 1);
    const batch: FlyingKiss[] = Array.from({ length: 6 }, (_, i) => ({
      id: Date.now() + i,
      left: `${16 + Math.random() * 68}%`,
      glyph: i % 2 === 0 ? '💋' : i % 3 === 0 ? '💗' : '♥',
    }));
    setKisses((prev) => [...prev, ...batch]);
    window.setTimeout(() => {
      const ids = new Set(batch.map((b) => b.id));
      setKisses((prev) => prev.filter((k) => !ids.has(k.id)));
    }, 3200);
  };

  return (
    <section className="relative z-10 mt-10 max-w-2xl mx-auto rounded-2xl border border-[#f3dfad]/32 bg-gradient-to-br from-[#2b1536]/82 via-[#20102a]/88 to-[#311834]/82 backdrop-blur-md p-7 sm:p-9 text-center shadow-[0_22px_54px_-18px_rgba(0,0,0,0.55)] overflow-hidden">
      {/* Floating kisses burst */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-40"
      >
        {kisses.map((k) => (
          <span
            key={k.id}
            className="absolute bottom-14 text-2xl sm:text-3xl text-[#f7a8c5]"
            style={{
              left: k.left,
              animation: 'floatUp 3.1s cubic-bezier(0.22, 0.61, 0.36, 1) forwards',
            }}
          >
            {k.glyph}
          </span>
        ))}
      </div>

      {/* Subtle crescent moon emblem */}
      <div className="flex justify-center mb-3" aria-hidden="true">
        <svg viewBox="0 0 60 60" className="w-11 h-11 text-[#f3dfad] drop-shadow-[0_0_16px_rgba(243,223,173,0.45)]">
          <path
            d="M39 10A21 21 0 1 0 49 41A16 16 0 1 1 39 10Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <circle cx="43" cy="18" r="1.8" fill="#fff7dc" />
          <circle cx="49" cy="27" r="1.2" fill="#f7a8c5" />
        </svg>
      </div>

      <p className="text-[11px] uppercase tracking-[0.22em] text-[#e7ce9c] font-medium mb-2">
        My Silent Prayer For You
      </p>

      <p className="font-hand text-[26px] sm:text-[30px] leading-[1.4] text-[#fdf4f8] max-w-lg mx-auto">
        &ldquo;No matter how many winters pass, my favourite place will always be right beside you. May every smile of yours stay safe, every dream come true, and my hand never let go of yours.&rdquo;
      </p>

      <div className="mt-6 flex flex-col items-center gap-2.5">
        <button
          type="button"
          onClick={sendFlyingKiss}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d8648c] to-[#b5406b] hover:from-[#c7547b] hover:to-[#a0345c] text-white text-sm font-medium shadow-[0_10px_26px_-6px_rgba(216,100,140,0.55)] active:scale-95 transition-all cursor-pointer min-h-[44px]"
        >
          <Sparkles className="w-4 h-4" />
          Catch a Flying Kiss 💋
        </button>

        {kissCount > 0 && (
          <p className="text-xs text-[#f6cde0] tabular-nums">
            {kissCount} flying {kissCount === 1 ? 'kiss' : 'kisses'} caught — mwaah! 🥹
          </p>
        )}
      </div>
    </section>
  );
};

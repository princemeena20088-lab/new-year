import React, { useState } from 'react';
import { Lock, Unlock, KeyRound, Heart } from 'lucide-react';
import { LightboxItem, MEDIA } from '../types';
import {
  CuteTeddySvg,
  HeartBurstOverlay,
  PolaroidFrame,
  RibbonBow,
  VideoPolaroid,
} from './RomanticDecor';
import { TimeTogetherCounter } from './LoveExtras';
import { DedicationVowNote } from './DeepLoveMoments';

interface Page1WelcomeProps {
  unlocked: boolean;
  onUnlock: () => void;
  onOpenSurprise: () => void;
  onZoomPhoto: (item: LightboxItem) => void;
}

const CUTE_ERRORS = [
  "Aww, not quite that one, cutie. Try our special word again! 🥺",
  "Hmm, close! Think of the word we promised each other… 🧸",
  "Oops, that key didn't fit our little lock. Give it another try! 🎀",
];

export const Page1Welcome: React.FC<Page1WelcomeProps> = ({
  unlocked,
  onUnlock,
  onOpenSurprise,
  onZoomPhoto,
}) => {
  const [input, setInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [errorCount, setErrorCount] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (unlocked) {
      onOpenSurprise();
      return;
    }
    const cleaned = input.trim().toLowerCase().replace(/\s+/g, '');
    if (cleaned === 'iloveyou') {
      setErrorMsg('');
      setShowBurst(true);
      onUnlock();
      setTimeout(() => setShowBurst(false), 1800);
    } else {
      setErrorMsg(CUTE_ERRORS[errorCount % CUTE_ERRORS.length]);
      setErrorCount((c) => c + 1);
      setShaking(false);
      requestAnimationFrame(() => setShaking(true));
      setTimeout(() => setShaking(false), 450);
    }
  };

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-16 animate-page-enter">
      <HeartBurstOverlay active={showBurst} tone="rose" />

      {/* Heading Section */}
      <section className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
        <div className="flex items-center justify-center gap-3 mb-4">
          <RibbonBow className="w-14 h-8" color="#d4638a" />
          <span className="text-xs uppercase tracking-[0.22em] text-[#9b657c] font-medium">
            New Year 2027 · From Priyansh
          </span>
          <RibbonBow className="w-14 h-8 scale-x-[-1]" color="#d4638a" />
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#3c2230] leading-[1.08] tracking-tight text-balance">
          A Little World Made Just For You, Ishika 🧸🎀
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[#6f4c5e] leading-relaxed max-w-xl mx-auto">
          This little world has been created especially for you, my favourite person. 🥹♥️
        </p>
      </section>

      {/* Scrapbook Polaroid Trio — 1.jpg, 2.jpg, 3.mp4 */}
      <section
        aria-label="Our favourite moments"
        className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 lg:gap-9 items-center max-w-4xl mx-auto mb-12 sm:mb-16 px-2 sm:px-0"
      >
        <div className="max-w-[290px] w-full mx-auto">
          <PolaroidFrame
            src={MEDIA.photo1}
            alt="Priyansh holding Ishika and smiling"
            caption="My safe place"
            backNote="Holding you like this is still my favourite feeling in the whole world. 🥹"
            tilt="sm:-rotate-3 rotate-[-1.5deg]"
            tapePosition="top"
            onZoom={onZoomPhoto}
          />
        </div>

        <div className="max-w-[300px] w-full mx-auto sm:-mt-5">
          <PolaroidFrame
            src={MEDIA.photo2}
            alt="Ishika kissing Priyansh on the cheek"
            caption="My favourite smile"
            backNote="Every time I see this photo, I literally blush all over again. 💋"
            tilt="sm:rotate-1 rotate-[1deg]"
            tapePosition="corners"
            onZoom={onZoomPhoto}
          />
        </div>

        <div className="max-w-[290px] w-full mx-auto">
          <VideoPolaroid
            src={MEDIA.video3}
            caption="Dancing with you"
            tilt="sm:rotate-3 rotate-[-1deg]"
          />
        </div>
      </section>

      {/* Password Gate Card */}
      <section className="max-w-md mx-auto">
        <div
          className={`relative bg-white/92 backdrop-blur-sm rounded-2xl border p-6 sm:p-8 text-center transition-all duration-500 ${
            unlocked
              ? 'border-[#e6c989] shadow-[0_18px_40px_-14px_rgba(200,162,88,0.35)]'
              : 'border-[#efd4e0] shadow-[0_16px_38px_-14px_rgba(92,36,59,0.16)]'
          } ${shaking ? 'animate-shake' : ''}`}
        >
          <div className="flex justify-center -mt-14 mb-3">
            <div className="bg-[#fff8fa] rounded-full p-2 border border-[#efd4e0] shadow-sm animate-float-slow">
              <CuteTeddySvg className="w-14 h-14" />
            </div>
          </div>

          {!unlocked ? (
            <>
              <div className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#9b5d77] font-medium mb-2">
                <Lock className="w-3.5 h-3.5" />
                <span>Secret Entry</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3c2230]">
                Enter Our Special Word
              </h2>
              <p className="mt-2 text-sm text-[#765063]">
                The rest of our scrapbook is gently tucked behind our one special password.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="relative">
                  <KeyRound
                    className="w-4 h-4 text-[#b37490] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder="Type the password here…"
                    autoComplete="off"
                    aria-label="Enter secret password"
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#fff7fa] border border-[#e7c5d4] text-[#3c2230] placeholder:text-[#b28a9d] text-center font-medium tracking-[0.14em] uppercase focus:border-[#c94c76] focus:bg-white transition-colors"
                  />
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="text-sm text-[#b02d56] bg-[#fff0f4] border border-[#f5c7d7] rounded-xl px-4 py-2.5"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white font-medium text-sm tracking-wide shadow-[0_10px_22px_-8px_rgba(201,76,118,0.6)] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Unlock className="w-4 h-4" />
                  Unlock Our World
                </button>
              </form>
            </>
          ) : (
            <div className="animate-page-enter">
              <div className="inline-flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#a67d2e] font-medium mb-2">
                <Unlock className="w-3.5 h-3.5" />
                <span>Unlocked with love</span>
              </div>
              <h2 className="font-display text-3xl font-semibold text-[#3c2230]">
                Welcome Home, My Love
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#6f4c5e] leading-relaxed">
                You knew our word by heart. Whenever you are ready, step inside the little world I made just for you.
              </p>

              <button
                type="button"
                onClick={onOpenSurprise}
                className="mt-6 w-full h-12 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white font-medium text-base tracking-wide shadow-[0_12px_24px_-8px_rgba(201,76,118,0.6)] transition-all cursor-pointer inline-flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-current" />
                Open Your Surprise ♥
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Live ticking time-together counter */}
      <TimeTogetherCounter />

      {/* Soft heartfelt dedication note */}
      <DedicationVowNote />
    </div>
  );
};

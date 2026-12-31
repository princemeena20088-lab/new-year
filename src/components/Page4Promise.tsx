import React, { useState } from 'react';
import { MailOpen, RotateCcw } from 'lucide-react';
import { CuteTeddySvg, RibbonBow } from './RomanticDecor';
import { WinterGlassWidget } from './UniqueExperiences';
import { QuietThingsINotice } from './DeepLoveMoments';

/**
 * Page 4 — A Little Promise For Us
 * Strictly English only. NO photographs.
 */
export const Page4Promise: React.FC = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 animate-page-enter">
      {/* Heading */}
      <section className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <div className="flex justify-center mb-3">
          <RibbonBow className="w-14 h-8" color="#d4638a" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-2">
          Chapter Four · A Handwritten Letter
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3c2230] leading-tight text-balance">
          A Little Promise For Us 🥺♥️
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e]">
          {opened
            ? 'Read this slowly, my love.'
            : 'Tap the envelope seal below to open your letter.'}
        </p>
      </section>

      {/* Interactive Envelope + Letter */}
      <section className="max-w-2xl mx-auto">
        {!opened ? (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setOpened(true)}
              aria-label="Open love letter envelope"
              className="group relative w-full max-w-[440px] aspect-[16/11] rounded-2xl cursor-pointer focus-visible:outline-offset-4 transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Envelope shadow base */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#fde5ee] via-[#fff7fa] to-[#f4e9f9] border border-[#e8bfd0] shadow-[0_22px_50px_-18px_rgba(110,42,72,0.28)] overflow-hidden">
                {/* Decorative inner gold frame */}
                <div className="absolute inset-3 rounded-xl border border-dashed border-[#dbb978]/65" />

                {/* Left and right diagonal envelope folds */}
                <svg
                  viewBox="0 0 440 300"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,300 220,152 0,0" fill="#fbdbe7" fillOpacity="0.65" />
                  <polygon points="440,300 220,152 440,0" fill="#f7d0df" fillOpacity="0.55" />
                  <polygon points="0,300 220,140 440,300" fill="#fff2f6" />
                  <path d="M0 300 L220 140 L440 300" stroke="#e5b8cb" strokeWidth="1.5" fill="none" />
                  {/* Top flap */}
                  <polygon
                    points="0,0 440,0 220,162"
                    fill="#fde6ef"
                    className="origin-top transition-transform duration-500 ease-out group-hover:translate-y-[-3px]"
                  />
                  <path d="M0 0 L220 162 L440 0" stroke="#e2afc5" strokeWidth="1.6" fill="none" />
                </svg>

                {/* Wax heart seal */}
                <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#d95b85] to-[#a72e56] shadow-[0_8px_20px_-4px_rgba(167,46,86,0.55)] border-2 border-[#f4d7a0] flex items-center justify-center text-white text-2xl transition-transform duration-300 group-hover:scale-110">
                    ♥
                  </div>
                </div>

                {/* Addressed to label */}
                <div className="absolute bottom-5 left-0 right-0 text-center">
                  <p className="font-hand text-2xl text-[#6e3b53]">
                    For My Ishika 🧸
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setOpened(true)}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white text-sm font-medium shadow-[0_10px_24px_-8px_rgba(201,76,118,0.55)] transition-colors cursor-pointer min-h-[44px]"
            >
              <MailOpen className="w-4 h-4" />
              Open Envelope
            </button>
          </div>
        ) : (
          <article className="animate-page-enter relative letter-paper rounded-2xl border border-[#ebd0dc] shadow-[0_22px_50px_-18px_rgba(92,36,59,0.2)] px-6 py-9 sm:px-11 sm:py-12 overflow-hidden">
            {/* Subtle top ribbon border */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f3c6d7] via-[#e2c27e] to-[#d9c7f0]"
            />

            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-display italic text-lg text-[#a06880]">
                My dearest Ishika,
              </span>
              <RibbonBow className="w-11 h-6 shrink-0" color="#c8a258" />
            </div>

            <div className="space-y-5 font-hand text-[25px] sm:text-[28px] leading-[1.42] text-[#3c2230]">
              <p>
                Ishika, I know we have quite a few misunderstandings and there are many things between us, but baby, it's okay. As long as we stay together and keep trying, things will get better.
              </p>
              <p>
                I just want you to show a little effort from your side too, so I don't end up feeling demotivated. Because honestly, I am a huge overthinker, and sometimes I need you to understand me and help me feel better. 🥺👉🏻👈🏻
              </p>
              <p>
                And I promise that neither of us made a wrong decision by choosing each other. 🫠♥️
              </p>
              <p>
                I will give you so much love and always stand by your side, my Shona. 😭🥺
              </p>
              <p>
                My babe girl! 🧿🧸
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#eedae3] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div>
                <p className="font-hand text-[30px] sm:text-[34px] font-semibold text-[#b83b64] leading-tight">
                  Always yours, Priyansh 🧸🎀
                </p>
              </div>
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <CuteTeddySvg className="w-12 h-12" />
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fff5f8] hover:bg-[#fce7ef] text-[#7c455f] border border-[#ebd0dc] text-xs font-medium transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Fold Back
                </button>
              </div>
            </div>
          </article>
        )}
      </section>

      <QuietThingsINotice />

      <WinterGlassWidget />
    </div>
  );
};

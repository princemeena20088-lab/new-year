import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Heart,
  KeyRound,
  RotateCcw,
  Sparkles,
  Unlock,
} from 'lucide-react';
import { CuteTeddySvg, HeartBurstOverlay, RibbonBow } from './RomanticDecor';

export interface MysteryCardData {
  id: number;
  question: string;
  acceptedAnswers: string[];
  hint: string;
  answerLabel: string;
  revealMessage: string;
}

interface MysteryCardsDeckProps {
  cards: MysteryCardData[];
}

interface CardTheme {
  roman: string;
  subtitle: string;
  tiltClass: string;
  offsetClass: string;
  coverBg: string;
  backPlateBg: string;
  borderColor: string;
  accentText: string;
  sealBg: string;
  sealRing: string;
  inputBg: string;
  buttonBg: string;
  revealedBg: string;
  ornamentColor: string;
  shapeStyle: React.CSSProperties;
}

const CARD_THEMES: Record<number, CardTheme> = {
  1: {
    roman: 'I',
    subtitle: 'First Secret',
    tiltClass: 'md:-rotate-[1.4deg] md:hover:rotate-0',
    offsetClass: '',
    coverBg:
      'bg-gradient-to-br from-[#fff9fb] via-[#fdebf1] to-[#f8dce6]',
    backPlateBg: 'bg-gradient-to-br from-[#f2c8d8]/55 to-[#e5d4f6]/45',
    borderColor: 'border-[#e8bdd0]',
    accentText: 'text-[#ad3b63]',
    sealBg: 'bg-gradient-to-br from-[#dd6d94] via-[#c74974] to-[#9c2e54]',
    sealRing: 'border-[#f4deb0]',
    inputBg: 'bg-white/80 border-[#e7bfd1] focus:border-[#c94c76]',
    buttonBg: 'bg-gradient-to-r from-[#d45782] to-[#b53964] hover:from-[#c24670] hover:to-[#9e2e55]',
    revealedBg: 'bg-gradient-to-br from-[#fffdf9] via-[#fff5f8] to-[#f6effc]',
    ornamentColor: '#d37d9c',
    shapeStyle: {
      borderRadius: '30px 14px 30px 14px',
    },
  },
  2: {
    roman: 'II',
    subtitle: 'Second Secret',
    tiltClass: 'md:rotate-[1.3deg] md:hover:rotate-0',
    offsetClass: 'md:mt-9',
    coverBg:
      'bg-gradient-to-br from-[#fcfaff] via-[#f1eafa] to-[#e7dcf5]',
    backPlateBg: 'bg-gradient-to-br from-[#dac9f1]/55 to-[#f5d2df]/45',
    borderColor: 'border-[#d8c7ee]',
    accentText: 'text-[#6e4b91]',
    sealBg: 'bg-gradient-to-br from-[#9e7bc4] via-[#7f59a8] to-[#5e3d82]',
    sealRing: 'border-[#f2deb4]',
    inputBg: 'bg-white/80 border-[#d6c5ec] focus:border-[#7f59a8]',
    buttonBg: 'bg-gradient-to-r from-[#8b66b4] to-[#6d4896] hover:from-[#7a55a2] hover:to-[#5b3882]',
    revealedBg: 'bg-gradient-to-br from-[#fffdf9] via-[#f6f1fc] to-[#fff4f8]',
    ornamentColor: '#9c7dc0',
    shapeStyle: {
      borderRadius: '14px 30px 14px 30px',
    },
  },
  3: {
    roman: 'III',
    subtitle: 'Third Secret',
    tiltClass: 'md:rotate-[0.9deg] md:hover:rotate-0',
    offsetClass: 'md:-mt-2',
    coverBg:
      'bg-gradient-to-br from-[#fffaf5] via-[#fdedf2] to-[#f5e1e9]',
    backPlateBg: 'bg-gradient-to-br from-[#f0d8a8]/55 to-[#f4c6d6]/50',
    borderColor: 'border-[#e6caa2]',
    accentText: 'text-[#9e435f]',
    sealBg: 'bg-gradient-to-br from-[#d99d6a] via-[#c76478] to-[#9b3855]',
    sealRing: 'border-[#fff0cd]',
    inputBg: 'bg-white/80 border-[#e7c9b6] focus:border-[#b94d6d]',
    buttonBg: 'bg-gradient-to-r from-[#cb667e] to-[#a93f5d] hover:from-[#b9546c] hover:to-[#94314d]',
    revealedBg: 'bg-gradient-to-br from-[#fffdf8] via-[#fff2f5] to-[#fdf4e4]',
    ornamentColor: '#c9955d',
    shapeStyle: {
      borderRadius: '14px 30px 30px 14px',
    },
  },
  4: {
    roman: 'IV',
    subtitle: 'Final Secret',
    tiltClass: 'md:-rotate-[1.1deg] md:hover:rotate-0',
    offsetClass: 'md:mt-7',
    coverBg:
      'bg-gradient-to-br from-[#fffdf7] via-[#fbf1df] to-[#f3e6f6]',
    backPlateBg: 'bg-gradient-to-br from-[#edd7a7]/58 to-[#dfd0f2]/45',
    borderColor: 'border-[#e3c88e]',
    accentText: 'text-[#946b24]',
    sealBg: 'bg-gradient-to-br from-[#e2bf73] via-[#c99b44] to-[#9e7328]',
    sealRing: 'border-[#fff6df]',
    inputBg: 'bg-white/80 border-[#e5ce9c] focus:border-[#b88b37]',
    buttonBg: 'bg-gradient-to-r from-[#cc9f47] to-[#ab7e2c] hover:from-[#b88c38] hover:to-[#966d22]',
    revealedBg: 'bg-gradient-to-br from-[#fffef9] via-[#fdf5e6] to-[#f6effc]',
    ornamentColor: '#c8a258',
    shapeStyle: {
      borderRadius: '30px 14px 14px 30px',
    },
  },
};

const SealGlyph: React.FC<{ id: number; className?: string }> = ({ id, className = 'w-6 h-6' }) => {
  switch (id) {
    case 1:
      return <Heart className={`${className} fill-current`} />;
    case 2:
      return <CalendarHeart className={className} />;
    case 3:
      return <Sparkles className={className} />;
    default:
      return <KeyRound className={className} />;
  }
};

const CornerFiligree: React.FC<{ color: string; className?: string }> = ({
  color,
  className = '',
}) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-7 h-7 pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <path
      d="M2 34V12C2 6.477 6.477 2 12 2H34"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />
    <path
      d="M7 22V14C7 10.134 10.134 7 14 7H22"
      stroke={color}
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeOpacity="0.45"
    />
    <circle cx="9.5" cy="9.5" r="1.5" fill={color} fillOpacity="0.7" />
  </svg>
);

const MiniSparkleBurst: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const pieces = [
    { tx: '-58px', ty: '-52px', glyph: '✦', color: '#c8a258', delay: '0ms' },
    { tx: '58px', ty: '-48px', glyph: '♥', color: '#d45a84', delay: '40ms' },
    { tx: '-74px', ty: '8px', glyph: '♥', color: '#a17ec7', delay: '60ms' },
    { tx: '72px', ty: '14px', glyph: '✦', color: '#e1bc6f', delay: '20ms' },
    { tx: '-26px', ty: '-74px', glyph: '✦', color: '#e1bc6f', delay: '80ms' },
    { tx: '28px', ty: '-72px', glyph: '♥', color: '#d45a84', delay: '50ms' },
    { tx: '-40px', ty: '52px', glyph: '✦', color: '#a17ec7', delay: '70ms' },
    { tx: '42px', ty: '50px', glyph: '✦', color: '#c8a258', delay: '90ms' },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 flex items-center justify-center z-30 overflow-visible"
      aria-hidden="true"
    >
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute text-lg"
          style={
            {
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': `${i % 2 === 0 ? 22 : -22}deg`,
              color: p.color,
              animation: `burstHeart 950ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay} forwards`,
            } as React.CSSProperties
          }
        >
          {p.glyph}
        </span>
      ))}
    </div>
  );
};

interface InteractiveKeepsakeCardProps {
  card: MysteryCardData;
  isOpen: boolean;
  isUnlocked: boolean;
  inputValue: string;
  errorMsg: string;
  isShaking: boolean;
  justUnlocked: boolean;
  onToggleOpen: () => void;
  onInputChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const InteractiveKeepsakeCard: React.FC<InteractiveKeepsakeCardProps> = ({
  card,
  isOpen,
  isUnlocked,
  inputValue,
  errorMsg,
  isShaking,
  justUnlocked,
  onToggleOpen,
  onInputChange,
  onSubmit,
}) => {
  const theme = CARD_THEMES[card.id] || CARD_THEMES[1];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [viewMode, setViewMode] = useState<'answer' | 'question'>('answer');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isOpen || isUnlocked) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  // Card is showing back face when user flipped it open OR once it's unlocked
  const showBack = isOpen || isUnlocked;

  return (
    <div
      className={`relative group perspective-deck transition-transform duration-500 ease-out ${theme.offsetClass} ${
        !showBack ? theme.tiltClass : ''
      } ${isShaking ? 'animate-shake' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <MiniSparkleBurst active={justUnlocked} />

      {/* Layered offset backplate for tactile scrapbook depth */}
      <div
        aria-hidden="true"
        style={theme.shapeStyle}
        className={`absolute inset-0 translate-x-2 translate-y-2.5 ${theme.backPlateBg} border border-white/60 blur-[0.5px] transition-transform duration-500 ease-out ${
          showBack
            ? 'translate-x-2.5 translate-y-3 opacity-85'
            : 'group-hover:translate-x-3 group-hover:translate-y-3.5'
        }`}
      />

      {/* 3D tilt wrapper */}
      <div
        className="relative transition-transform duration-200 ease-out"
        style={{
          transform: !showBack
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
            : 'rotateX(0deg) rotateY(0deg)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Inner 3D flip container */}
        <div
          className={`relative min-h-[348px] sm:min-h-[364px] w-full transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] transform-style-3d ${
            showBack ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT FACE — Sealed Keepsake Envelope / Locket Cover */}
          <button
            type="button"
            onClick={onToggleOpen}
            aria-label={`Open mystery card ${card.id}`}
            style={theme.shapeStyle}
            className={`absolute inset-0 w-full h-full backface-hidden card-sheen-sweep ${theme.coverBg} border ${theme.borderColor} shadow-[0_18px_38px_-16px_rgba(88,36,60,0.22),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 flex flex-col items-center justify-between text-center cursor-pointer focus-visible:outline-offset-4 ${
              showBack ? 'pointer-events-none' : ''
            }`}
          >
            {/* Delicate inner hairline frame */}
            <div
              aria-hidden="true"
              style={{ borderRadius: 'inherit' }}
              className="absolute inset-2.5 border border-[#d6b67d]/35 pointer-events-none"
            />

            {/* Filigree corners */}
            <CornerFiligree color={theme.ornamentColor} className="absolute top-3.5 left-3.5" />
            <CornerFiligree
              color={theme.ornamentColor}
              className="absolute top-3.5 right-3.5 -scale-x-100"
            />
            <CornerFiligree
              color={theme.ornamentColor}
              className="absolute bottom-3.5 left-3.5 -scale-y-100"
            />
            <CornerFiligree
              color={theme.ornamentColor}
              className="absolute bottom-3.5 right-3.5 -scale-x-100 -scale-y-100"
            />

            {/* Top decorative flap curve */}
            <svg
              viewBox="0 0 320 76"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 w-full h-20 opacity-75 pointer-events-none"
            >
              <path
                d="M0 0 H320 V10 C255 68 65 68 0 10 Z"
                fill="#ffffff"
                fillOpacity="0.45"
              />
              <path
                d="M8 10 C75 64 245 64 312 10"
                stroke={theme.ornamentColor}
                strokeOpacity="0.38"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
            </svg>

            {/* Card numeral header */}
            <div className="relative z-10 pt-2">
              <span className={`font-display text-sm tracking-[0.26em] uppercase ${theme.accentText} opacity-80`}>
                Secret {theme.roman}
              </span>
            </div>

            {/* Embossed Wax Seal Medallion */}
            <div className="relative z-10 flex flex-col items-center">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full border border-dashed border-[#c8a258]/40 transition-transform duration-700 group-hover:rotate-45"
                />
                <div
                  className={`w-[78px] h-[78px] rounded-full ${theme.sealBg} border-2 ${theme.sealRing} text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-108 animate-seal-glow`}
                >
                  <SealGlyph id={card.id} className="w-7 h-7" />
                </div>
              </div>

              <h3 className="mt-6 font-display text-[26px] font-semibold text-[#3c2230] leading-tight">
                {theme.subtitle}
              </h3>
              <p className="mt-1 font-hand text-[21px] text-[#7a4e64]">
                Sealed just for you…
              </p>
            </div>

            {/* Quiet tap affordance */}
            <div className="relative z-10 pb-1 flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#8b5d72] group-hover:text-[#3c2230] transition-colors">
              <span>Tap seal to open</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </button>

          {/* BACK FACE — Either Question Form OR Luminous Unlocked Keepsake */}
          <div
            style={theme.shapeStyle}
            className={`relative w-full min-h-[348px] sm:min-h-[364px] backface-hidden rotate-y-180 border ${
              isUnlocked ? 'border-[#dfc082]' : theme.borderColor
            } ${
              isUnlocked ? theme.revealedBg : 'bg-white/94 backdrop-blur-md'
            } shadow-[0_22px_44px_-18px_rgba(88,36,60,0.22),inset_0_1px_0_rgba(255,255,255,0.9)] p-6 sm:p-7 flex flex-col justify-between overflow-hidden ${
              !showBack ? 'pointer-events-none' : ''
            }`}
          >
            {/* Inner ornamental double border */}
            <div
              aria-hidden="true"
              style={{ borderRadius: 'inherit' }}
              className={`absolute inset-2.5 border pointer-events-none ${
                isUnlocked ? 'border-[#d6b267]/55 border-dashed' : 'border-[#ecd7e1]/70'
              }`}
            />

            {/* Soft internal ambient glow */}
            <div
              aria-hidden="true"
              className={`absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl pointer-events-none ${
                isUnlocked ? 'bg-[#f4d99b]/35' : 'bg-[#f4c6d7]/28'
              }`}
            />

            {isUnlocked && viewMode === 'answer' ? (
              /* UNLOCKED REVEAL FACE */
              <div className="relative z-10 flex flex-col justify-between flex-1 text-center">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs tracking-[0.22em] uppercase text-[#a07628]">
                    Secret {theme.roman}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#9f7524]">
                    <Check className="w-3.5 h-3.5" />
                    Unlocked
                  </span>
                </div>

                <div className="my-5">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-[#fae8be] to-[#ecc880] text-[#7c5615] shadow-sm mb-3">
                    <SealGlyph id={card.id} className="w-5 h-5" />
                  </div>

                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#a07628] font-medium">
                    Answer · {card.answerLabel}
                  </p>

                  {/* Delicate gold flourish divider */}
                  <div
                    aria-hidden="true"
                    className="my-3 flex items-center justify-center gap-2 text-[#c8a258]"
                  >
                    <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#d4b06a]" />
                    <span className="text-xs">✦</span>
                    <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#d4b06a]" />
                  </div>

                  <p className="font-hand text-[25px] sm:text-[27px] leading-[1.36] text-[#3c2230]">
                    {card.revealMessage}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => setViewMode('question')}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#8f687a] hover:text-[#3c2230] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Read Question
                  </button>
                </div>
              </div>
            ) : (
              /* QUESTION INPUT FACE */
              <div className="relative z-10 flex flex-col justify-between flex-1">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-full ${theme.sealBg} text-white flex items-center justify-center text-xs shadow-sm`}
                    >
                      <SealGlyph id={card.id} className="w-3.5 h-3.5" />
                    </span>
                    <span className={`font-display text-xs tracking-[0.22em] uppercase ${theme.accentText}`}>
                      Secret {theme.roman}
                    </span>
                  </div>

                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => setViewMode('answer')}
                      className="text-[11px] uppercase tracking-[0.12em] text-[#a07628] hover:text-[#6f4f12] transition-colors cursor-pointer font-medium"
                    >
                      Back to Secret
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onToggleOpen}
                      className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-[#9b7184] hover:text-[#3c2230] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      Fold
                    </button>
                  )}
                </div>

                <div className="my-2">
                  <h3 className="font-display text-[25px] sm:text-[27px] font-semibold text-[#3c2230] leading-[1.24] text-balance">
                    {card.question}
                  </h3>
                </div>

                {!isUnlocked ? (
                  <form onSubmit={onSubmit} className="mt-4 space-y-3">
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => onInputChange(e.target.value)}
                        placeholder="Type your answer…"
                        aria-label={`Answer for card ${card.id}`}
                        className={`w-full h-12 pl-4 pr-24 rounded-full border text-[#3c2230] placeholder:text-[#ac8598] text-sm transition-colors shadow-inner ${theme.inputBg}`}
                      />
                      <button
                        type="submit"
                        className={`absolute right-1.5 h-9 px-4 rounded-full ${theme.buttonBg} text-white text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-1 shadow-sm`}
                      >
                        <Unlock className="w-3 h-3" />
                        Reveal
                      </button>
                    </div>

                    <div className="pt-2.5 border-t border-[#f0dce5] flex items-start justify-between gap-2">
                      <p className="font-hand text-[19px] leading-snug text-[#8a5d73]">
                        {card.hint}
                      </p>
                    </div>

                    {errorMsg && (
                      <p
                        role="alert"
                        className="text-xs text-[#a82a52] bg-[#fff0f4] border border-[#f5c7d7] rounded-xl px-3.5 py-2"
                      >
                        {errorMsg}
                      </p>
                    )}
                  </form>
                ) : (
                  <div className="mt-4 pt-3 border-t border-[#eedcc0] text-center">
                    <p className="text-xs text-[#9b7324] font-medium">
                      Already unlocked — Answer: {card.answerLabel}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export const MysteryCardsDeck: React.FC<MysteryCardsDeckProps> = ({ cards }) => {
  const [openCards, setOpenCards] = useState<Record<number, boolean>>({});
  const [cardInputs, setCardInputs] = useState<Record<number, string>>({});
  const [cardErrors, setCardErrors] = useState<Record<number, string>>({});
  const [unlockedCards, setUnlockedCards] = useState<Record<number, boolean>>({});
  const [shakingCard, setShakingCard] = useState<number | null>(null);
  const [justUnlockedId, setJustUnlockedId] = useState<number | null>(null);
  const [celebrating, setCelebrating] = useState(false);

  const unlockedCount = Object.values(unlockedCards).filter(Boolean).length;
  const allUnlocked = unlockedCount === cards.length;

  const ambientOrbs = useMemo(
    () => [
      { left: '6%', top: '14%', size: 8, color: '#e6b8cb', delay: '0s' },
      { left: '92%', top: '18%', size: 10, color: '#d6c1ee', delay: '1.2s' },
      { left: '11%', top: '82%', size: 7, color: '#e4c788', delay: '2.1s' },
      { left: '88%', top: '78%', size: 9, color: '#e8b8cc', delay: '0.7s' },
      { left: '50%', top: '6%', size: 6, color: '#e4c788', delay: '1.7s' },
    ],
    [],
  );

  const handleToggleOpen = (id: number) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmit = (e: React.FormEvent, card: MysteryCardData) => {
    e.preventDefault();
    const raw = (cardInputs[card.id] || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (card.acceptedAnswers.includes(raw)) {
      setCardErrors((prev) => ({ ...prev, [card.id]: '' }));
      setJustUnlockedId(card.id);
      window.setTimeout(() => setJustUnlockedId((curr) => (curr === card.id ? null : curr)), 1050);

      setUnlockedCards((prev) => {
        const next = { ...prev, [card.id]: true };
        const count = Object.values(next).filter(Boolean).length;
        if (count === cards.length) {
          setCelebrating(true);
          window.setTimeout(() => setCelebrating(false), 2200);
        }
        return next;
      });
    } else {
      setCardErrors((prev) => ({
        ...prev,
        [card.id]: 'Not quite, cutie — try again! You know this one. 🥺',
      }));
      setShakingCard(card.id);
      window.setTimeout(() => setShakingCard((curr) => (curr === card.id ? null : curr)), 450);
    }
  };

  return (
    <section
      aria-label="Four mystery cards"
      className="relative max-w-5xl mx-auto rounded-[32px] border border-[#ebd1dc] bg-gradient-to-br from-[#fff7fa]/92 via-[#fffdfe]/88 to-[#f4edfb]/92 backdrop-blur-md shadow-[0_26px_64px_-24px_rgba(92,36,59,0.2)] px-5 py-10 sm:px-9 sm:py-12 overflow-hidden"
    >
      <HeartBurstOverlay active={celebrating} tone="gold" />

      {/* Soft ambient light blooms */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#f7c8d9]/32 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#dcc8f4]/34 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[#f5e4be]/24 blur-3xl"
      />

      {/* Subtle floating sparkle dust inside stage */}
      {ambientOrbs.map((orb, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full animate-orb-drift"
          style={{
            left: orb.left,
            top: orb.top,
            width: orb.size,
            height: orb.size,
            backgroundColor: orb.color,
            filter: 'blur(0.5px)',
            animationDelay: orb.delay,
          }}
        />
      ))}

      {/* Refined inner gold frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[24px] border border-[#dfc28a]/35"
      />

      {/* Editorial Header + 4-Charm Constellation Progress */}
      <div className="relative z-10 text-center max-w-xl mx-auto mb-10 sm:mb-12">
        <div className="flex items-center justify-center gap-3 mb-2">
          <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#d4b06a]" />
          <RibbonBow className="w-11 h-6" color="#c8a258" />
          <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#d4b06a]" />
        </div>

        <p className="text-xs uppercase tracking-[0.22em] text-[#9b657c] font-medium mb-1.5 tabular-nums">
          Little Secrets · {unlockedCount} of {cards.length} Unlocked
        </p>

        <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#3c2230] leading-[1.08] text-balance">
          Four Mystery Cards For You
        </h2>

        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e] leading-relaxed">
          Tap each wax-sealed keepsake to reveal a question written just for you. Unlimited tries!
        </p>

        {/* Connected 4-Charm Key Meter */}
        <div
          className="mt-6 flex items-center justify-center"
          aria-label={`${unlockedCount} of ${cards.length} secrets unlocked`}
        >
          {cards.map((c, idx) => {
            const lit = !!unlockedCards[c.id];
            return (
              <React.Fragment key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (!lit) handleToggleOpen(c.id);
                  }}
                  title={`Secret ${c.id}`}
                  aria-label={`Jump to secret ${c.id}`}
                  className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-300 cursor-pointer border ${
                    lit
                      ? 'bg-gradient-to-br from-[#fae7bc] to-[#cfa34d] border-[#b78a35] text-[#4b310a] shadow-[0_0_16px_rgba(208,164,77,0.45)] animate-charm-pop'
                      : openCards[c.id]
                      ? 'bg-[#fce8ef] border-[#cf6c8f] text-[#b13b64]'
                      : 'bg-white/80 border-[#e4cbd6] text-[#ae8699] hover:border-[#cf6c8f]'
                  }`}
                >
                  {lit ? '✦' : c.id}
                </button>
                {idx < cards.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`w-10 sm:w-14 h-[1.5px] transition-colors duration-500 ${
                      lit && unlockedCards[cards[idx + 1].id]
                        ? 'bg-gradient-to-r from-[#d4a954] to-[#d4a954]'
                        : lit
                        ? 'bg-gradient-to-r from-[#d4a954] to-[#e6d0db]'
                        : 'bg-[#e6d0db]'
                    }`}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Asymmetric Staggered 3D Keepsake Deck */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-9 lg:gap-11 max-w-4xl mx-auto pb-2 md:pb-6">
        {cards.map((card) => (
          <InteractiveKeepsakeCard
            key={card.id}
            card={card}
            isOpen={!!openCards[card.id]}
            isUnlocked={!!unlockedCards[card.id]}
            inputValue={cardInputs[card.id] || ''}
            errorMsg={cardErrors[card.id] || ''}
            isShaking={shakingCard === card.id}
            justUnlocked={justUnlockedId === card.id}
            onToggleOpen={() => handleToggleOpen(card.id)}
            onInputChange={(val) => {
              setCardInputs((prev) => ({ ...prev, [card.id]: val }));
              if (cardErrors[card.id]) {
                setCardErrors((prev) => ({ ...prev, [card.id]: '' }));
              }
            }}
            onSubmit={(e) => handleSubmit(e, card)}
          />
        ))}
      </div>

      {/* All-Unlocked Celebration Silk Banner */}
      {allUnlocked && (
        <div className="relative z-10 mt-10 max-w-3xl mx-auto rounded-[24px] border border-[#e2c27e] bg-gradient-to-r from-[#fff5df]/95 via-[#fff3f7]/95 to-[#f3ebfc]/95 p-7 sm:p-9 text-center shadow-[0_20px_48px_-16px_rgba(200,162,88,0.34)] animate-page-enter overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-2 rounded-[18px] border border-dashed border-[#d8b468]/45 pointer-events-none"
          />
          <div className="relative z-10">
            <div className="flex justify-center mb-3 animate-float-slow">
              <CuteTeddySvg className="w-16 h-16" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#3c2230] leading-tight">
              Yayyy! You unlocked all our little secrets! 🥹🎀
            </h3>
            <p className="mt-2.5 text-sm sm:text-base text-[#6f4c5e] max-w-lg mx-auto">
              Every single answer is a memory I hold so close to my heart. Turn the page when you are ready for our full story!
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

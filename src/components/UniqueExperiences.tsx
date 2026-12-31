import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Flame,
  Heart,
  RotateCcw,
  Scissors,
  Sparkles,
  Ticket,
  TrainFront,
} from 'lucide-react';
import { HeartBurstOverlay } from './RomanticDecor';

/* -------------------------------------------------------------------------- */
/* 1. PAGE 3 — Retro 16 Dec Cinema Ticket with Interactive "Approved" Stamp   */
/* -------------------------------------------------------------------------- */
export const CinemaTicketWidget: React.FC = () => {
  const [stamped, setStamped] = useState(false);

  const handleStamp = () => {
    setStamped(true);
    try {
      navigator.vibrate?.(45);
    } catch {
      // Ignore if vibration unsupported
    }
  };

  return (
    <div className="mt-5 relative max-w-md rounded-xl border border-dashed border-[#d9a6b9] bg-gradient-to-r from-[#fff8fa] via-[#fffdf9] to-[#fdf1f6] px-5 py-4 shadow-[0_8px_20px_-10px_rgba(105,42,70,0.18)] overflow-hidden">
      {/* Side perforated ticket notches */}
      <span
        aria-hidden="true"
        className="w-4 h-4 rounded-full bg-[#fff4f8] border-r border-[#d9a6b9] absolute -left-2 top-1/2 -translate-y-1/2"
      />
      <span
        aria-hidden="true"
        className="w-4 h-4 rounded-full bg-[#fff4f8] border-l border-[#d9a6b9] absolute -right-2 top-1/2 -translate-y-1/2"
      />

      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#9b6079] font-semibold">
            <Ticket className="w-3.5 h-3.5" />
            <span>Admit Two · 16 Dec 2026</span>
          </div>
          <p className="font-display text-xl font-semibold text-[#3c2230] leading-tight mt-0.5">
            Best Rom-Com Ever
          </p>
          <p className="text-[11px] text-[#7c5266] mt-0.5">
            Row ♥ · Seats: Priyansh &amp; Ishika
          </p>
        </div>

        {!stamped ? (
          <button
            type="button"
            onClick={handleStamp}
            className="px-3.5 py-2 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white text-[11px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px]"
          >
            Stamp Ticket
          </button>
        ) : (
          <div className="animate-stamp-slam border-2 border-[#b83b64] text-[#b83b64] rounded-md px-2.5 py-1 text-center shrink-0 bg-[#fff5f8]/80">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] leading-none">
              Best Date
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.16em] mt-0.5">
              Ever ♥
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. PAGE 3 — Interactive "12-Hour Train Journey" Window Slider              */
/* -------------------------------------------------------------------------- */
export const TrainJourneyWidget: React.FC = () => {
  const [hour, setHour] = useState(0);

  const stage =
    hour < 4
      ? {
          label: `Hour ${hour} of 12 · Departed`,
          caption: 'Packed train, zero seat… still smiling thinking of you.',
          sky: 'linear-gradient(180deg, #1b1734 0%, #3a234f 68%, #6d3a5c 100%)',
          sunColor: '#f5e8c2',
          sunY: 82,
          isNight: true,
        }
      : hour < 9
      ? {
          label: `Hour ${hour} of 12 · Halfway There`,
          caption: 'Feet tired, headphones on… counting minutes till I see you.',
          sky: 'linear-gradient(180deg, #3c2a5d 0%, #8c527a 58%, #e29b9d 100%)',
          sunColor: '#ffdcb2',
          sunY: 54,
          isNight: false,
        }
      : hour < 12
      ? {
          label: `Hour ${hour} of 12 · Almost Arrived`,
          caption: 'Heart racing faster than the train right now…',
          sky: 'linear-gradient(180deg, #c26a8b 0%, #f1a79d 55%, #fae0a5 100%)',
          sunColor: '#fff2cc',
          sunY: 36,
          isNight: false,
        }
      : {
          label: 'Hour 12 of 12 · Straight Into Your Hug ♥',
          caption: 'Every single second standing was 1000% worth it, Shona.',
          sky: 'linear-gradient(180deg, #d76f8f 0%, #f6b394 48%, #ffe59e 100%)',
          sunColor: '#fff9de',
          sunY: 28,
          isNight: false,
        };

  return (
    <div className="mt-5 rounded-2xl border border-[#e8cad6] bg-white/95 p-4 sm:p-5 shadow-[0_12px_26px_-14px_rgba(92,36,59,0.16)]">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#9b5d77] font-semibold">
          <TrainFront className="w-3.5 h-3.5" />
          12-Hour Train Window
        </span>
        <span className="text-[11px] font-medium text-[#7d4e64] tabular-nums">
          {stage.label}
        </span>
      </div>

      {/* Scenic train window */}
      <div
        className="relative h-28 sm:h-32 rounded-xl overflow-hidden border-2 border-[#e4c2cf] transition-all duration-500"
        style={{ background: stage.sky }}
      >
        {/* Stars visible at night */}
        {stage.isNight && (
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <span className="absolute top-3 left-[15%] text-white/80 text-[9px]">✦</span>
            <span className="absolute top-6 left-[38%] text-white/65 text-[8px]">✦</span>
            <span className="absolute top-4 left-[64%] text-white/80 text-[10px]">✦</span>
            <span className="absolute top-7 left-[84%] text-white/70 text-[8px]">✦</span>
          </div>
        )}

        {/* Rising moon / sun */}
        <span
          aria-hidden="true"
          className="absolute w-9 h-9 rounded-full transition-all duration-500 shadow-[0_0_24px_rgba(255,235,175,0.65)]"
          style={{
            backgroundColor: stage.sunColor,
            left: `${12 + (hour / 12) * 70}%`,
            top: `${stage.sunY}%`,
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Silhouette hills */}
        <svg
          viewBox="0 0 400 60"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 right-0 w-full h-12 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M0 36 Q80 10 165 32 T340 24 L400 32 V60 H0 Z" fill="#2c1726" fillOpacity="0.48" />
          <path d="M0 44 Q110 24 220 42 T400 38 V60 H0 Z" fill="#23121e" fillOpacity="0.72" />
        </svg>

        {/* Moving heart/train marker along bottom tracks */}
        <div
          className="absolute bottom-2.5 text-lg transition-all duration-200 select-none"
          style={{ left: `${4 + (hour / 12) * 86}%`, transform: 'translateX(-50%)' }}
          aria-hidden="true"
        >
          {hour === 12 ? '🤗' : '🚂'}
        </div>
      </div>

      {/* Interactive slider */}
      <input
        type="range"
        min={0}
        max={12}
        step={1}
        value={hour}
        onChange={(e) => setHour(Number(e.target.value))}
        aria-label="Slide through the 12-hour train journey"
        className="mt-3 w-full accent-[#c94c76] cursor-pointer h-1.5 rounded-lg bg-[#f2dae4]"
      />

      <p className="mt-2 text-center font-hand text-[21px] text-[#4e283b] leading-snug">
        {stage.caption}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. PAGE 4 — "Cold Winter Glass" Foggy Window Wipe-to-Reveal                */
/* -------------------------------------------------------------------------- */
export const WinterGlassWidget: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const [cleared, setCleared] = useState(false);

  const W = 520;
  const H = 190;

  const paintFog = useCallback(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, W, H);

    // Soft icy frosted-rose condensation layer
    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, 'rgba(232, 236, 246, 0.96)');
    grad.addColorStop(0.5, 'rgba(246, 234, 242, 0.95)');
    grad.addColorStop(1, 'rgba(227, 224, 242, 0.96)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Tiny misty condensation droplets
    for (let i = 0; i < 65; i++) {
      const dx = (i * 83 + 19) % W;
      const dy = (i * 47 + 13) % H;
      const r = 1.5 + (i % 4) * 1.1;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#6c5167';
    ctx.font = '600 24px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Wipe the cold winter glass ❄️', W / 2, H / 2 - 4);
    ctx.font = '500 13px "DM Sans", sans-serif';
    ctx.fillStyle = '#8b6d85';
    ctx.fillText('Rub gently with your finger or mouse', W / 2, H / 2 + 22);

    setCleared(false);
  }, []);

  useEffect(() => {
    paintFog();
  }, [paintFog]);

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * W,
      y: ((e.clientY - rect.top) / rect.height) * H,
    };
  };

  const wipeAt = (x: number, y: number) => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineWidth = 44;
    const prev = lastRef.current;
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    lastRef.current = { x, y };
  };

  const checkCleared = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, W, H).data;
    let empty = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 24) {
      total++;
      if (data[i] < 120) empty++;
    }
    if (total > 0 && empty / total > 0.46) {
      setCleared(true);
    }
  };

  return (
    <div className="mt-10 max-w-xl mx-auto rounded-2xl border border-[#e9cfe0] bg-white/90 p-5 sm:p-6 shadow-[0_14px_34px_-16px_rgba(92,36,59,0.16)]">
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="text-[11px] uppercase tracking-[0.2em] text-[#8d5c78] font-medium">
          A Tiny Winter Note
        </span>
        <button
          type="button"
          onClick={paintFog}
          className="inline-flex items-center gap-1 text-[11px] text-[#9b657c] hover:text-[#3c2230] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          Re-fog
        </button>
      </div>

      <div className="relative w-full aspect-[520/190] rounded-xl overflow-hidden border border-[#e5d2de] bg-gradient-to-br from-[#fff2f6] via-[#fffaf5] to-[#f3ecfb] select-none">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <p className="font-hand text-[26px] sm:text-[30px] leading-tight text-[#4c2438]">
            Even in this winter cold, you&apos;re my warmest place. 🥺♥️
          </p>
        </div>

        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerDown={(e) => {
            if (cleared) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drawingRef.current = true;
            lastRef.current = null;
            const p = getPt(e);
            wipeAt(p.x, p.y);
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || cleared) return;
            const p = getPt(e);
            wipeAt(p.x, p.y);
          }}
          onPointerUp={() => {
            drawingRef.current = false;
            lastRef.current = null;
            checkCleared();
          }}
          onPointerCancel={() => {
            drawingRef.current = false;
            lastRef.current = null;
          }}
          aria-label="Foggy winter window — wipe to reveal hidden message"
          className={`absolute inset-0 w-full h-full touch-none transition-opacity duration-700 ${
            cleared ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-grab active:cursor-grabbing'
          }`}
        />
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 4. PAGE 5 — Funny "Who Is More Likely To…" Couple Game                     */
/* -------------------------------------------------------------------------- */
interface LikelyItem {
  q: string;
  priyanshMsg: string;
  ishikaMsg: string;
}

const LIKELY_ITEMS: LikelyItem[] = [
  {
    q: 'Who overthinks first over a 2-minute late reply?',
    priyanshMsg: '100% guilty! Priyansh already wrote 4 imaginary stories. 😂',
    ishikaMsg: 'Wait really?! Nice try, we both know it’s Priyansh. 🤣',
  },
  {
    q: 'Who asks for "one more kiss" first?',
    priyanshMsg: 'Caught red-handed! Certified chipku boy. 💋😭',
    ishikaMsg: 'Plot twist: she says "last one" and means five more. 😋',
  },
  {
    q: 'Who falls asleep on call saying "I’m wide awake!"?',
    priyanshMsg: 'Two seconds later: literal snoring noises. 😴',
    ishikaMsg: 'Cute sleepy baby caught in 4K! 🧸💤',
  },
  {
    q: 'Who starts cute mini drama just to get pampered?',
    priyanshMsg: 'Okay fine… maybe just for extra hugs from Shona. 🥺',
    ishikaMsg: 'EXPOSED! Drama queen deserves 100 kisses anyway. 👑😂',
  },
  {
    q: 'Who refuses to let the barber touch too much hair?',
    priyanshMsg: 'Boys ka makeup = hairs! Protected at all costs. 😂✂️',
    ishikaMsg: 'Haha impossible — Priyansh guards his hair like treasure! 🤣',
  },
];

export const FunnyCoupleQuiz: React.FC = () => {
  const [picks, setPicks] = useState<Record<number, 'priyansh' | 'ishika'>>({});
  const [prankPos, setPrankPos] = useState({ x: 0, y: 0 });
  const [dodgeCount, setDodgeCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const dodgeLabels = ['No', 'Nope!', 'Nice try 😂', 'Wrong btn', 'Broken lol', 'Click Yes!'];

  const moveNoButton = () => {
    const nextX = (Math.random() - 0.5) * 140;
    const nextY = (Math.random() - 0.5) * 58;
    setPrankPos({ x: nextX, y: nextY });
    setDodgeCount((c) => c + 1);
  };

  return (
    <section className="max-w-2xl mx-auto mt-12 space-y-8">
      {/* Who Is More Likely To… */}
      <div className="rounded-2xl border border-[#eed1de] bg-white/94 p-6 sm:p-8 shadow-[0_16px_38px_-16px_rgba(92,36,59,0.16)]">
        <div className="text-center mb-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-1">
            Bonus Funny Game
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#3c2230]">
            Who Is More Likely To…? 😂
          </h3>
          <p className="text-xs sm:text-sm text-[#765063] mt-1">
            Tap honestly — no lying allowed!
          </p>
        </div>

        <div className="space-y-4">
          {LIKELY_ITEMS.map((item, idx) => {
            const pick = picks[idx];
            return (
              <div
                key={idx}
                className="rounded-xl border border-[#f2dce5] bg-[#fff9fb] p-4"
              >
                <p className="text-sm sm:text-base font-medium text-[#3c2230] mb-3">
                  {idx + 1}. {item.q}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPicks((p) => ({ ...p, [idx]: 'priyansh' }))}
                    className={`py-2 px-3 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer min-h-[40px] ${
                      pick === 'priyansh'
                        ? 'bg-[#c94c76] text-white border-[#c94c76]'
                        : 'bg-white text-[#5d3347] border-[#e7c6d4] hover:bg-[#fceaf1]'
                    }`}
                  >
                    Priyansh
                  </button>
                  <button
                    type="button"
                    onClick={() => setPicks((p) => ({ ...p, [idx]: 'ishika' }))}
                    className={`py-2 px-3 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer min-h-[40px] ${
                      pick === 'ishika'
                        ? 'bg-[#7a549c] text-white border-[#7a549c]'
                        : 'bg-white text-[#5d3347] border-[#e7c6d4] hover:bg-[#f2eafb]'
                    }`}
                  >
                    Ishika
                  </button>
                </div>
                {pick && (
                  <p className="mt-2.5 font-hand text-[21px] text-[#7a3c58] animate-page-enter">
                    {pick === 'priyansh' ? item.priyanshMsg : item.ishikaMsg}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Playful Runaway "No" Button */}
      <div className="relative rounded-2xl border border-[#e6c989] bg-gradient-to-br from-[#fff7fa] via-white to-[#f5edfc] p-6 sm:p-8 text-center shadow-[0_14px_34px_-16px_rgba(92,36,59,0.16)] overflow-hidden">
        <HeartBurstOverlay active={accepted} tone="rose" />
        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3c2230]">
          One Serious Question… 🥺
        </h3>
        <p className="mt-1.5 text-sm sm:text-base text-[#6f4c5e]">
          Will you stay my cute chipku baby in 2027 too?
        </p>

        {!accepted ? (
          <div className="mt-6 flex items-center justify-center gap-4 min-h-[68px] relative">
            <button
              type="button"
              onClick={() => setAccepted(true)}
              className="px-6 py-2.5 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white text-sm font-medium shadow-md cursor-pointer min-h-[44px] z-10"
            >
              YES, Always! ♥
            </button>
            <button
              type="button"
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              onTouchStart={(e) => {
                e.preventDefault();
                moveNoButton();
              }}
              style={{
                transform: `translate(${prankPos.x}px, ${prankPos.y}px)`,
              }}
              className="px-5 py-2.5 rounded-full bg-[#f4e7ee] text-[#7b5868] border border-[#e2c6d4] text-sm font-medium transition-transform duration-150 cursor-pointer min-h-[44px]"
            >
              {dodgeLabels[dodgeCount % dodgeLabels.length]}
            </button>
          </div>
        ) : (
          <div className="mt-5 animate-page-enter">
            <p className="font-hand text-3xl text-[#b83b64]">
              Yayyy!! Locked in — no take-backs allowed! 😂💋
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 5. PAGE 6 — Press & Hold "Heartbeat Sync" (with vibration if supported)    */
/* -------------------------------------------------------------------------- */
export const HeartbeatSyncWidget: React.FC = () => {
  const [holding, setHolding] = useState(false);
  const [synced, setSynced] = useState(false);
  const holdTimerRef = useRef<number | null>(null);
  const vibeIntervalRef = useRef<number | null>(null);

  const stopHold = useCallback(() => {
    setHolding(false);
    if (holdTimerRef.current) window.clearTimeout(holdTimerRef.current);
    if (vibeIntervalRef.current) window.clearInterval(vibeIntervalRef.current);
    try {
      navigator.vibrate?.(0);
    } catch {
      // Ignore
    }
  }, []);

  const startHold = () => {
    if (holding) return;
    setHolding(true);
    try {
      navigator.vibrate?.([70, 90, 70]);
    } catch {
      // Ignore
    }
    vibeIntervalRef.current = window.setInterval(() => {
      try {
        navigator.vibrate?.([70, 90, 70]);
      } catch {
        // Ignore
      }
    }, 1050);
    holdTimerRef.current = window.setTimeout(() => {
      setSynced(true);
    }, 2400);
  };

  useEffect(() => stopHold, [stopHold]);

  return (
    <div className="mt-6 max-w-md mx-auto rounded-2xl border border-[#f3dfad]/28 bg-[#21112d]/76 backdrop-blur-md p-6 text-center shadow-[0_18px_42px_-16px_rgba(0,0,0,0.45)]">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#e7ce9c] font-medium mb-1.5">
        Press &amp; Hold
      </p>
      <p className="font-hand text-2xl text-[#fdf4f8] mb-5">
        Hold the heart to feel mine beating for you
      </p>

      <div className="relative flex items-center justify-center h-28">
        {holding && (
          <>
            <span
              aria-hidden="true"
              className="absolute w-20 h-20 rounded-full border-2 border-[#f495b7] animate-heartbeat-ripple"
            />
            <span
              aria-hidden="true"
              className="absolute w-20 h-20 rounded-full border border-[#f3dfad] animate-heartbeat-ripple"
              style={{ animationDelay: '0.45s' }}
            />
          </>
        )}

        <button
          type="button"
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            startHold();
          }}
          onPointerUp={stopHold}
          onPointerCancel={stopHold}
          onPointerLeave={stopHold}
          aria-label="Press and hold to feel heartbeat"
          className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-all cursor-pointer select-none touch-none border-2 ${
            holding
              ? 'bg-gradient-to-br from-[#e2638f] to-[#b1335f] border-[#fae5b2] text-white shadow-[0_0_32px_rgba(242,120,164,0.75)] animate-lub-dub'
              : 'bg-gradient-to-br from-[#3a1f49] to-[#281533] border-[#f3dfad]/55 text-[#f6a5c1] hover:border-[#f3dfad]'
          }`}
        >
          <Heart className="w-8 h-8 fill-current" />
        </button>
      </div>

      <p className="mt-3 text-xs sm:text-sm text-[#e8d5e2] min-h-[20px]">
        {synced
          ? 'Even miles apart, this is how fast it beats for you, Shona. ♥'
          : holding
          ? 'Lub-dub… keep holding…'
          : 'Tap and hold your finger on the heart'}
      </p>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 6. PAGE 7 — Release a Sky Lantern for 2027                                 */
/* -------------------------------------------------------------------------- */
interface FloatingLantern {
  id: number;
  text: string;
  left: string;
}

const WISHES_KEY = 'ishika_2027_lantern_wishes_v1';

export const SkyLanternWidget: React.FC = () => {
  const [wish, setWish] = useState('');
  const [flying, setFlying] = useState<FloatingLantern[]>([]);
  const [savedWishes, setSavedWishes] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(WISHES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const releaseLantern = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wish.trim();
    if (!cleaned) return;

    const id = Date.now();
    const left = `${18 + Math.random() * 64}%`;
    setFlying((prev) => [...prev, { id, text: cleaned, left }]);
    setSavedWishes((prev) => {
      const next = [cleaned, ...prev].slice(0, 5);
      try {
        window.localStorage.setItem(WISHES_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    setWish('');

    window.setTimeout(() => {
      setFlying((prev) => prev.filter((l) => l.id !== id));
    }, 7600);
  };

  return (
    <section className="relative z-10 mt-10 max-w-2xl mx-auto rounded-2xl border border-[#f3dfad]/38 bg-[#23122d]/82 backdrop-blur-md p-6 sm:p-8 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.55)]">
      {/* Live floating lanterns overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-30"
      >
        {flying.map((l) => (
          <div
            key={l.id}
            className="absolute bottom-20 -translate-x-1/2 animate-lantern-float flex flex-col items-center"
            style={{ left: l.left }}
          >
            <div className="w-28 min-h-[112px] rounded-[28px_28px_16px_16px] bg-gradient-to-b from-[#fff2c2] via-[#f9c57a] to-[#e4865f] border border-[#fff7da] shadow-[0_0_40px_rgba(255,204,112,0.75)] p-3 flex items-center justify-center text-center">
              <p className="font-hand text-base leading-tight text-[#4c2414] break-words">
                {l.text}
              </p>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#fff5d1] shadow-[0_0_12px_#ffd479] -mt-1" />
          </div>
        ))}
      </div>

      <div className="text-center mb-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#f3dfad] font-medium mb-1">
          Make a Wish Together
        </p>
        <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white">
          Release a 2027 Sky Lantern ✨
        </h3>
        <p className="mt-1.5 text-sm text-[#e6d1e0]">
          Write a wish for us in 2027 and watch it float into the fireworks sky.
        </p>
      </div>

      <form onSubmit={releaseLantern} className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          value={wish}
          maxLength={90}
          onChange={(e) => setWish(e.target.value)}
          placeholder="Type your secret 2027 wish…"
          aria-label="Write your 2027 wish"
          className="flex-1 h-12 px-4 rounded-full bg-white/10 border border-[#f3dfad]/35 text-white placeholder:text-[#d8c1d2] text-sm focus:border-[#f3dfad] focus:bg-white/15 transition-colors"
        />
        <button
          type="submit"
          className="h-12 px-6 rounded-full bg-gradient-to-r from-[#f7df9f] to-[#dfb15d] hover:from-[#fae6b3] hover:to-[#e5bd70] text-[#2c1528] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0 shadow-[0_8px_24px_-6px_rgba(243,223,173,0.45)]"
        >
          <Flame className="w-4 h-4" />
          Release Lantern
        </button>
      </form>

      {savedWishes.length > 0 && (
        <div className="mt-5 pt-4 border-t border-white/12">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#e7ce9c]/80 mb-2 text-center">
            Wishes floating in our 2027 sky
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {savedWishes.map((w, i) => (
              <span
                key={i}
                className="text-xs px-3 py-1 rounded-full bg-white/8 border border-[#f3dfad]/25 text-[#fae8bc]"
              >
                ✦ {w}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* 7. PAGE 7 — Funny "Haircut Peace Treaty" Signable Pact                     */
/* -------------------------------------------------------------------------- */
export const HaircutTreatyWidget: React.FC = () => {
  const [cm, setCm] = useState(1);
  const [signed, setSigned] = useState(false);
  const [hasInk, setHasInk] = useState(false);
  const sigRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);

  const verdict =
    cm === 0
      ? 'Zero trim! My queen truly understands boys’ makeup. 🥹👑'
      : cm <= 2
      ? 'Safe zone! Cute trim approved, hair drama avoided. 😎'
      : cm <= 3
      ? 'Careful Shona… entering emotional damage territory! 🥺'
      : 'WAIT NOOO!! Not the buzzcut please 😭😭';

  const getPt = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 400,
      y: ((e.clientY - rect.top) / rect.height) * 120,
    };
  };

  const clearSig = () => {
    const c = sigRef.current;
    const ctx = c?.getContext('2d');
    if (c && ctx) ctx.clearRect(0, 0, c.width, c.height);
    setHasInk(false);
    setSigned(false);
  };

  return (
    <section className="relative z-10 mt-10 max-w-2xl mx-auto rounded-2xl border border-[#f3dfad]/45 bg-[#fffaf2] text-[#3c2230] p-6 sm:p-8 shadow-[0_22px_54px_-18px_rgba(0,0,0,0.55)]">
      <div className="text-center mb-5">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#9e6e24] font-semibold">
          <Scissors className="w-3.5 h-3.5" />
          Official 2027 Agreement
        </span>
        <h3 className="font-display text-3xl font-semibold text-[#3c2230] mt-1">
          The Haircut Peace Treaty 😂
        </h3>
        <p className="text-xs sm:text-sm text-[#765063] mt-1">
          Clause 1: Priyansh&apos;s hair is his makeup. Pick the allowed trim &amp; sign below!
        </p>
      </div>

      {/* Trim Slider */}
      <div className="rounded-xl bg-[#fff3de] border border-[#ebd2a2] p-4 mb-5">
        <div className="flex items-center justify-between text-xs font-semibold text-[#7a5418] mb-2">
          <span>Allowed Hair Trim</span>
          <span className="tabular-nums">{cm} cm</span>
        </div>
        <input
          type="range"
          min={0}
          max={5}
          step={1}
          value={cm}
          onChange={(e) => {
            setCm(Number(e.target.value));
            if (signed) setSigned(false);
          }}
          aria-label="Allowed haircut trim in centimeters"
          className="w-full accent-[#c94c76] cursor-pointer"
        />
        <p className="mt-2 font-hand text-[22px] text-[#5c2c40] text-center">
          {verdict}
        </p>
      </div>

      {/* Signature Pad */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#8c6475] font-medium">
            Ishika&apos;s Official Signature
          </span>
          <button
            type="button"
            onClick={clearSig}
            className="text-[11px] text-[#9b5d77] hover:text-[#3c2230] cursor-pointer"
          >
            Clear
          </button>
        </div>
        <div className="relative rounded-xl border border-dashed border-[#d9b882] bg-white overflow-hidden">
          {!hasInk && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center font-hand text-2xl text-[#ccb4c0]"
            >
              Sign with your finger here…
            </span>
          )}
          <canvas
            ref={sigRef}
            width={400}
            height={120}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drawingRef.current = true;
              lastRef.current = getPt(e);
              setHasInk(true);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              const c = sigRef.current;
              const ctx = c?.getContext('2d');
              if (!ctx) return;
              const pt = getPt(e);
              const prev = lastRef.current || pt;
              ctx.strokeStyle = '#9e2e56';
              ctx.lineWidth = 2.6;
              ctx.lineCap = 'round';
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(pt.x, pt.y);
              ctx.stroke();
              lastRef.current = pt;
            }}
            onPointerUp={() => {
              drawingRef.current = false;
              lastRef.current = null;
            }}
            onPointerCancel={() => {
              drawingRef.current = false;
              lastRef.current = null;
            }}
            aria-label="Signature box for haircut treaty"
            className="w-full h-28 touch-none cursor-crosshair block"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          disabled={!hasInk}
          onClick={() => setSigned(true)}
          className={`w-full sm:w-auto px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 min-h-[44px] transition-colors ${
            hasInk
              ? 'bg-[#c94c76] hover:bg-[#b13d64] text-white cursor-pointer'
              : 'bg-[#eadde3] text-[#a68c98] cursor-not-allowed'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Seal Treaty
        </button>

        {signed && (
          <span className="animate-stamp-slam inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#9a6b1d] border border-[#c8a258] bg-[#fff3d6] px-3 py-1.5 rounded-md">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Treaty Locked · {cm} cm max!
          </span>
        )}
      </div>
    </section>
  );
};

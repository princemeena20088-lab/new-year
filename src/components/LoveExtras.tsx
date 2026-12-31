import React, { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { HeartBurstOverlay } from './RomanticDecor';

function getElapsedParts(sinceMs: number, nowMs: number) {
  const diff = Math.max(0, Math.floor((nowMs - sinceMs) / 1000));
  const days = Math.floor(diff / 86400);
  const hours = Math.floor((diff % 86400) / 3600);
  const minutes = Math.floor((diff % 3600) / 60);
  const seconds = diff % 60;
  return { days, hours, minutes, seconds };
}

/**
 * Live ticking "Time Together" counter (Page 1)
 * Switches cleanly between "Became Us · 13 Oct 2026" and "First DM · 15 Sep 2026".
 */
export const TimeTogetherCounter: React.FC = () => {
  const [mode, setMode] = useState<'us' | 'dm'>('us');
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const sinceMs =
    mode === 'us'
      ? new Date('2026-10-13T00:00:00').getTime()
      : new Date('2026-09-15T00:00:00').getTime();

  const { days, hours, minutes, seconds } = getElapsedParts(sinceMs, now);
  const units = [
    { label: 'Days', value: String(days) },
    { label: 'Hours', value: String(hours).padStart(2, '0') },
    { label: 'Minutes', value: String(minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <section
      aria-label="Time together counter"
      className="max-w-xl mx-auto mt-10 sm:mt-12 rounded-2xl border border-[#efd4e0] bg-white/85 backdrop-blur-sm px-5 py-6 sm:px-7 sm:py-6 shadow-[0_14px_34px_-16px_rgba(92,36,59,0.14)] text-center"
    >
      <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#fceef3] border border-[#f2d6e2] mb-4">
        <button
          type="button"
          onClick={() => setMode('us')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'us'
              ? 'bg-[#c94c76] text-white shadow-sm'
              : 'text-[#7d4961] hover:text-[#3c2230]'
          }`}
        >
          Since Became Us
        </button>
        <button
          type="button"
          onClick={() => setMode('dm')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            mode === 'dm'
              ? 'bg-[#c94c76] text-white shadow-sm'
              : 'text-[#7d4961] hover:text-[#3c2230]'
          }`}
        >
          Since First DM
        </button>
      </div>

      <p className="text-[11px] uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-3">
        {mode === 'us' ? '13 October 2026 · Still counting' : '15 September 2026 · Where it began'}
      </p>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-xl bg-[#fff7fa] border border-[#f2dbe5] py-2.5 px-1 sm:py-3"
          >
            <div className="font-display text-2xl sm:text-3xl font-semibold text-[#3c2230] tabular-nums leading-none">
              {u.value}
            </div>
            <div className="mt-1 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#946279]">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

/**
 * Mini "Tap to Send a Hug" button persisted in localStorage (Page 6)
 */
const HUGS_STORAGE_KEY = 'ishika_hugs_sent_count_v1';

export const SendHugWidget: React.FC = () => {
  const [count, setCount] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem(HUGS_STORAGE_KEY);
      return saved ? Math.max(0, parseInt(saved, 10) || 0) : 0;
    } catch {
      return 0;
    }
  });
  const [bursting, setBursting] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleHug = () => {
    const next = count + 1;
    setCount(next);
    try {
      window.localStorage.setItem(HUGS_STORAGE_KEY, String(next));
    } catch {
      // Ignore storage quota errors
    }
    setBursting(false);
    requestAnimationFrame(() => setBursting(true));
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setBursting(false), 1200);
  };

  return (
    <div className="relative mt-10 max-w-md mx-auto rounded-2xl border border-[#f3dfad]/30 bg-[#251332]/72 backdrop-blur-md p-6 text-center shadow-[0_18px_42px_-16px_rgba(0,0,0,0.45)]">
      <HeartBurstOverlay active={bursting} tone="gold" />
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#e7ce9c] font-medium mb-2">
        Whenever you miss me
      </p>
      <p className="font-hand text-2xl text-[#fdf4f8] mb-4">
        Tap below to send a warm hug to Priyansh 🧸
      </p>

      <button
        type="button"
        onClick={handleHug}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#d8648c] to-[#b5456d] hover:from-[#c7547b] hover:to-[#a2385f] text-white text-sm font-medium shadow-[0_10px_24px_-6px_rgba(216,100,140,0.55)] active:scale-95 transition-all cursor-pointer min-h-[44px]"
      >
        <Heart className="w-4 h-4 fill-current" />
        Send a Hug
      </button>

      <p className="mt-3 text-xs text-[#e8d5e2] tabular-nums">
        {count === 0
          ? 'Waiting for your very first hug…'
          : `${count} ${count === 1 ? 'hug' : 'hugs'} sent with love ♥`}
      </p>
    </div>
  );
};

/**
 * Midnight 2027 Countdown (Page 7)
 * Automatically triggers a grand fireworks volley the moment Jan 1, 2027 00:00 arrives!
 */
export const Midnight2027Countdown: React.FC<{ onMidnight: () => void }> = ({
  onMidnight,
}) => {
  const targetMs = new Date('2027-01-01T00:00:00').getTime();
  const [now, setNow] = useState(() => Date.now());
  const firedRef = useRef(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= targetMs && !firedRef.current) {
        firedRef.current = true;
        onMidnight();
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [onMidnight, targetMs]);

  const remaining = Math.max(0, Math.floor((targetMs - now) / 1000));
  const isNewYear = remaining <= 0;

  if (isNewYear) {
    return (
      <div className="inline-flex items-center gap-2 mt-4 mb-2 px-4 py-1.5 rounded-full bg-[#f3dfad]/15 border border-[#f3dfad]/40 text-xs sm:text-sm text-[#fae8bc]">
        <Sparkles className="w-3.5 h-3.5" />
        <span>It&apos;s 2027 — Happy New Year, My Love! 🎆</span>
      </div>
    );
  }

  const days = Math.floor(remaining / 86400);
  const hours = Math.floor((remaining % 86400) / 3600);
  const minutes = Math.floor((remaining % 3600) / 60);
  const seconds = remaining % 60;

  const blocks = [
    ...(days > 0 ? [{ label: 'Days', value: String(days) }] : []),
    { label: 'Hrs', value: String(hours).padStart(2, '0') },
    { label: 'Min', value: String(minutes).padStart(2, '0') },
    { label: 'Sec', value: String(seconds).padStart(2, '0') },
  ];

  return (
    <div className="mt-5 mb-2 flex flex-col items-center">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#f3dfad]/85 mb-2.5">
        Countdown to Our 2027
      </p>
      <div className="inline-flex items-center gap-2 sm:gap-3">
        {blocks.map((b) => (
          <div
            key={b.label}
            className="min-w-[58px] rounded-xl bg-white/10 backdrop-blur-sm border border-[#f3dfad]/30 px-3 py-2 text-center"
          >
            <div className="font-display text-2xl font-bold text-[#fae8bc] tabular-nums leading-none">
              {b.value}
            </div>
            <div className="mt-0.5 text-[10px] uppercase tracking-[0.14em] text-[#e8d5e2]">
              {b.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Generates a high-res portrait keepsake/lockscreen PNG for Page 7 (Priyansh ♥ Ishika · 2027)
 */
export function buildNewYearCardCanvas(): HTMLCanvasElement {
  const w = 1080;
  const h = 1440;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  // Deep midnight rose-plum backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#160b22');
  bg.addColorStop(0.5, '#2b1331');
  bg.addColorStop(1, '#1a0c21');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Warm rose & gold ambient glows
  const g1 = ctx.createRadialGradient(w / 2, 360, 40, w / 2, 360, 460);
  g1.addColorStop(0, 'rgba(243, 213, 146, 0.24)');
  g1.addColorStop(1, 'rgba(243, 213, 146, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, w, h);

  const g2 = ctx.createRadialGradient(w / 2, 980, 40, w / 2, 980, 480);
  g2.addColorStop(0, 'rgba(232, 118, 159, 0.22)');
  g2.addColorStop(1, 'rgba(232, 118, 159, 0)');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, w, h);

  // Decorative stars
  for (let i = 0; i < 90; i++) {
    const sx = (i * 173 + 67) % w;
    const sy = (i * 251 + 43) % h;
    const r = 1 + (i % 3) * 1.1;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(247, 223, 157, 0.72)' : 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stylized firework bursts
  const drawBurst = (bx: number, by: number, rad: number, color: string) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    for (let i = 0; i < 16; i++) {
      const ang = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(bx + Math.cos(ang) * rad * 0.28, by + Math.sin(ang) * rad * 0.28);
      ctx.lineTo(bx + Math.cos(ang) * rad, by + Math.sin(ang) * rad);
      ctx.stroke();
    }
    ctx.restore();
  };
  drawBurst(230, 290, 95, 'rgba(246, 165, 193, 0.45)');
  drawBurst(850, 320, 110, 'rgba(243, 223, 173, 0.48)');
  drawBurst(820, 1140, 82, 'rgba(230, 184, 245, 0.36)');

  // Outer gold border frame
  ctx.strokeStyle = 'rgba(243, 223, 173, 0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(58, 58, w - 116, h - 116);

  ctx.save();
  ctx.setLineDash([12, 10]);
  ctx.strokeStyle = 'rgba(246, 165, 193, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(86, 86, w - 172, h - 172);
  ctx.restore();

  // Header kicker
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f3dfad';
  ctx.font = '600 26px "DM Sans", sans-serif';
  ctx.fillText('HAPPY NEW YEAR', w / 2, 270);

  // Giant glowing 2027
  ctx.fillStyle = '#fae6b1';
  ctx.font = '700 210px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('2027', w / 2, 475);

  // Flourish divider
  ctx.strokeStyle = 'rgba(243, 223, 173, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 170, 560);
  ctx.lineTo(w / 2 - 36, 560);
  ctx.moveTo(w / 2 + 36, 560);
  ctx.lineTo(w / 2 + 170, 560);
  ctx.stroke();

  ctx.fillStyle = '#f6a5c1';
  ctx.font = '38px serif';
  ctx.fillText('♥', w / 2, 573);

  // Names
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 76px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Priyansh & Ishika', w / 2, 695);

  // Sweet keepsake quote
  ctx.fillStyle = '#f7e5ef';
  ctx.font = '46px "Caveat", cursive';
  ctx.fillText('My favourite chapter of 2026,', w / 2, 830);
  ctx.fillText('and my whole heart for 2027 & always.', w / 2, 895);

  // Milestone dates
  ctx.fillStyle = '#e7ce9c';
  ctx.font = '500 24px "DM Sans", sans-serif';
  ctx.fillText('15 Sep 2026  ·  13 Oct 2026  ·  28 Oct 2026  ·  16 Dec 2026', w / 2, 1020);

  // Final stamp
  ctx.fillStyle = '#f6a5c1';
  ctx.font = '700 54px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('I LOVE YOU, ISHIKA! ♥', w / 2, 1185);

  ctx.fillStyle = 'rgba(243, 223, 173, 0.85)';
  ctx.font = '500 22px "DM Sans", sans-serif';
  ctx.fillText('Forever & Always Yours · Priyansh', w / 2, 1265);

  return c;
}

import React, { useEffect, useRef, useState } from 'react';
import { MailOpen, RotateCcw } from 'lucide-react';
import { RibbonBow } from './RomanticDecor';
import { SendHugWidget } from './LoveExtras';
import { HeartbeatSyncWidget } from './UniqueExperiences';

/**
 * Page 6 — My Promises To You
 * Strictly English only. NO photographs.
 * Deep twilight plum-lavender atmosphere with:
 * - Animated glowing constellation gradually forming a heart
 * - Growing blossom tree SVG representing a growing relationship
 * - Interactive opening envelope revealing the exact promises letter
 */
const ConstellationHeart: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const W = 520;
    const H = 310;
    canvas.width = W;
    canvas.height = H;

    // Heart parametric star points
    const count = 24;
    const heartStars = Array.from({ length: count }, (_, i) => {
      const t = (i / count) * Math.PI * 2;
      const x = 16 * Math.pow(Math.sin(t), 3);
      const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);
      return {
        x: W / 2 + x * 6.8,
        y: H / 2 - y * 6.5 + 8,
        phase: Math.random() * Math.PI * 2,
        r: 2 + (i % 3) * 0.9,
      };
    });

    // Background ambient stars
    const bgStars = Array.from({ length: 48 }, (_, i) => ({
      x: ((i * 97 + 31) % W),
      y: ((i * 61 + 19) % H),
      r: 0.7 + (i % 3) * 0.5,
      phase: i * 0.8,
    }));

    const startTime = performance.now();

    const draw = (now: number) => {
      const elapsed = (now - startTime) / 1000;
      // Gradually trace constellation around heart over 6 seconds, then gently pulse
      const progress = Math.min(1, elapsed / 5.5);
      const edgesToShow = Math.floor(progress * count);
      const partialEdge = progress * count - edgesToShow;

      ctx.clearRect(0, 0, W, H);

      // Ambient twinkling stars
      for (const s of bgStars) {
        const alpha = 0.2 + 0.45 * (0.5 + 0.5 * Math.sin(elapsed * 1.6 + s.phase));
        ctx.fillStyle = `rgba(252, 238, 210, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft inner heart radial glow once mostly drawn
      if (progress > 0.35) {
        const glowAlpha = Math.min(0.22, (progress - 0.35) * 0.32);
        const grad = ctx.createRadialGradient(W / 2, H / 2 + 6, 10, W / 2, H / 2 + 6, 130);
        grad.addColorStop(0, `rgba(244, 152, 186, ${glowAlpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(244, 152, 186, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);
      }

      // Connecting constellation lines
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(247, 219, 159, 0.72)';
      ctx.shadowColor = 'rgba(247, 219, 159, 0.55)';
      ctx.shadowBlur = 8;

      for (let i = 0; i < edgesToShow; i++) {
        const a = heartStars[i];
        const b = heartStars[(i + 1) % count];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Partial animated edge
      if (progress < 1 && edgesToShow < count) {
        const a = heartStars[edgesToShow];
        const b = heartStars[(edgesToShow + 1) % count];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(a.x + (b.x - a.x) * partialEdge, a.y + (b.y - a.y) * partialEdge);
        ctx.stroke();
      }

      // Glowing heart stars
      for (let i = 0; i < count; i++) {
        const s = heartStars[i];
        const lit = i <= edgesToShow ? 1 : 0.28;
        const pulse = 0.78 + 0.22 * Math.sin(elapsed * 2.4 + s.phase);
        const alpha = lit * pulse;

        ctx.shadowColor = i % 2 === 0 ? '#f7db9f' : '#f498ba';
        ctx.shadowBlur = lit === 1 ? 14 : 4;
        ctx.fillStyle =
          i % 2 === 0
            ? `rgba(255, 240, 200, ${alpha.toFixed(3)})`
            : `rgba(255, 194, 218, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, lit === 1 ? s.r * pulse : s.r * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative mx-auto max-w-[520px] rounded-2xl border border-white/12 bg-[#1e122b]/55 backdrop-blur-sm p-2 shadow-[0_20px_50px_-18px_rgba(0,0,0,0.55)]">
      <canvas
        ref={canvasRef}
        className="w-full h-auto block rounded-xl"
        aria-label="Glowing constellation gradually forming a heart"
      />
      <p className="text-center text-[11px] uppercase tracking-[0.2em] text-[#e7ce9c]/85 py-2">
        Written in the stars · For You &amp; Me
      </p>
    </div>
  );
};

const GrowingBlossomTree: React.FC = () => (
  <div className="flex flex-col items-center">
    <svg
      viewBox="0 0 240 210"
      className="w-48 sm:w-56 h-auto"
      aria-label="Growing blossom tree representing a growing relationship"
    >
      {/* Subtle ground glow */}
      <ellipse cx="120" cy="192" rx="68" ry="8" fill="#f3c4d6" fillOpacity="0.16" />

      {/* Trunk & branches */}
      <path
        d="M120 192 C120 160, 118 134, 120 102"
        stroke="#dfb8a0"
        strokeWidth="5.5"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
      />
      <path
        d="M120 142 C102 126, 86 118, 68 104"
        stroke="#dfb8a0"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
        style={{ animationDelay: '0.4s' }}
      />
      <path
        d="M120 132 C140 116, 158 108, 174 94"
        stroke="#dfb8a0"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
        style={{ animationDelay: '0.55s' }}
      />
      <path
        d="M120 112 C108 94, 98 80, 92 64"
        stroke="#dfb8a0"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
        style={{ animationDelay: '0.75s' }}
      />
      <path
        d="M120 108 C134 88, 144 74, 152 58"
        stroke="#dfb8a0"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
        style={{ animationDelay: '0.85s' }}
      />
      <path
        d="M120 102 C120 82, 121 66, 120 44"
        stroke="#dfb8a0"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        pathLength="1"
        className="animate-draw-stem"
        style={{ animationDelay: '0.95s' }}
      />

      {/* Glowing blossoms */}
      {[
        { cx: 68, cy: 100, r: 13, fill: '#f4a3c0', delay: '1.2s' },
        { cx: 88, cy: 86, r: 15, fill: '#f7c5d8', delay: '1.35s' },
        { cx: 92, cy: 62, r: 14, fill: '#f2d9a3', delay: '1.45s' },
        { cx: 118, cy: 42, r: 16, fill: '#f5b0cb', delay: '1.55s' },
        { cx: 152, cy: 56, r: 15, fill: '#e5cbf4', delay: '1.65s' },
        { cx: 174, cy: 92, r: 13, fill: '#f4a3c0', delay: '1.75s' },
        { cx: 154, cy: 82, r: 14, fill: '#f7c5d8', delay: '1.85s' },
        { cx: 120, cy: 76, r: 18, fill: '#f8d7e4', delay: '1.95s' },
        { cx: 104, cy: 104, r: 12, fill: '#f2d9a3', delay: '2.05s' },
        { cx: 138, cy: 104, r: 12, fill: '#e5cbf4', delay: '2.15s' },
      ].map((b, i) => (
        <g
          key={i}
          className="animate-bloom"
          style={{ animationDelay: b.delay }}
        >
          <circle cx={b.cx} cy={b.cy} r={b.r} fill={b.fill} fillOpacity="0.82" />
          <circle cx={b.cx} cy={b.cy} r={b.r * 0.35} fill="#fff7fa" fillOpacity="0.85" />
        </g>
      ))}
    </svg>
    <p className="font-hand text-xl text-[#f3dce6]/90 mt-1">
      Growing stronger with every season ✦
    </p>
  </div>
);

export const Page6Promises: React.FC = () => {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 animate-page-enter text-[#fdf6f9]">
      {/* Heading */}
      <section className="text-center max-w-2xl mx-auto mb-10">
        <div className="flex justify-center mb-3">
          <RibbonBow className="w-14 h-8" color="#f3dfad" />
        </div>
        <p className="text-xs uppercase tracking-[0.22em] text-[#e7ce9c] font-medium mb-2">
          Chapter Six · Under The Stars
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight text-balance">
          My Promises To You, Shona 🧸♥️
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#e3cfe0]">
          Look up at the stars forming our heart — and open the letter below whenever you are ready.
        </p>
      </section>

      {/* Visual Experience: Constellation Heart + Growing Blossom Tree */}
      <section className="grid grid-cols-1 md:grid-cols-[1.35fr_0.9fr] gap-8 items-center mb-12">
        <ConstellationHeart />
        <GrowingBlossomTree />
      </section>

      {/* Twilight Envelope Opening Animation + Exact Promises Letter */}
      <section className="max-w-2xl mx-auto">
        {!opened ? (
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => setOpened(true)}
              aria-label="Open promises envelope"
              className="group relative w-full max-w-[440px] aspect-[16/11] rounded-2xl cursor-pointer transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#351e43] via-[#2b1738] to-[#3f2144] border border-[#f3dfad]/40 shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] overflow-hidden">
                <div className="absolute inset-3 rounded-xl border border-dashed border-[#f3dfad]/35" />

                <svg
                  viewBox="0 0 440 300"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polygon points="0,300 220,152 0,0" fill="#462755" fillOpacity="0.6" />
                  <polygon points="440,300 220,152 440,0" fill="#3a2048" fillOpacity="0.65" />
                  <polygon points="0,300 220,140 440,300" fill="#2f193c" />
                  <path d="M0 300 L220 140 L440 300" stroke="#f3dfad" strokeOpacity="0.45" strokeWidth="1.4" fill="none" />
                  <polygon points="0,0 440,0 220,162" fill="#402250" />
                  <path d="M0 0 L220 162 L440 0" stroke="#f3dfad" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
                </svg>

                {/* Gold wax seal */}
                <div className="absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#f6e4b5] to-[#c99d4a] shadow-[0_0_26px_rgba(243,223,173,0.45)] flex items-center justify-center text-[#2f1637] text-2xl transition-transform duration-300 group-hover:scale-110">
                    ♥
                  </div>
                </div>

                <div className="absolute bottom-5 left-0 right-0 text-center">
                  <p className="font-hand text-2xl text-[#f7e7c4]">
                    Sealed with every promise ✦
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setOpened(true)}
              className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f3dfad] hover:bg-[#faebc5] text-[#24132a] text-sm font-semibold shadow-[0_12px_28px_-8px_rgba(243,223,173,0.45)] transition-colors cursor-pointer min-h-[44px]"
            >
              <MailOpen className="w-4 h-4" />
              Open My Promises
            </button>
          </div>
        ) : (
          <article className="animate-page-enter relative rounded-2xl border border-[#f3dfad]/40 bg-gradient-to-br from-[#2a1736]/95 via-[#22132e]/95 to-[#311a3a]/95 backdrop-blur-md shadow-[0_24px_60px_-18px_rgba(0,0,0,0.6)] px-6 py-9 sm:px-11 sm:py-12 overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#f4a5c1] via-[#f3dfad] to-[#cbb0ef]"
            />

            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="font-display italic text-lg text-[#f3dfad]">
                My promises, from the bottom of my heart,
              </span>
              <RibbonBow className="w-11 h-6 shrink-0" color="#f3dfad" />
            </div>

            <div className="space-y-5 font-hand text-[26px] sm:text-[29px] leading-[1.42] text-[#fdf4f8]">
              <p>My little Shona, my cutu baby. 😭🧸</p>
              <p>I promise that I will always stay by your side.</p>
              <p>I will support you through everything and never intentionally walk away from you.</p>
              <p>I want to marry you, and I see you as my future wife. 🥰✌🏻💋😭</p>
              <p>Just understand me whenever I make a mistake, and help me through difficult moments.</p>
              <p>
                I never get angry with you without a reason. But when I do, it usually means that something has really hurt me. At those times, I just need your understanding, comfort and reassurance, baby. 🥺🧿
              </p>
              <p>I love you so much. 🫠😭🥺</p>
            </div>

            <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <p className="font-hand text-[32px] sm:text-[36px] font-semibold text-[#f3dfad] leading-tight">
                Always yours, Priyansh 🧸🎀
              </p>
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-[#f7e7ef] border border-white/15 text-xs font-medium transition-colors cursor-pointer self-start sm:self-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Fold Back
              </button>
            </div>
          </article>
        )}
      </section>

      {/* Interactive Send a Hug counter (saved in localStorage) */}
      <SendHugWidget />

      {/* Press & hold heartbeat sync with subtle mobile vibration */}
      <HeartbeatSyncWidget />
    </div>
  );
};

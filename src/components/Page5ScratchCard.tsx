import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Download, Gift, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { HeartBurstOverlay, RibbonBow } from './RomanticDecor';
import { FunnyCoupleQuiz } from './UniqueExperiences';

/**
 * Page 5 — A Little Surprise For You
 * Strictly English only. NO photographs.
 * Genuine mouse + touch canvas scratch card with high-res PNG export & native share.
 */
const REWARD_TITLE = 'Unlimited lips kiss 💋😭';
const CUTE_MESSAGES = [
  'Redeemable anytime, anywhere, with unlimited love. No expiry date! 🥹',
  "Your favourite little coupon, made with lots of love. Don't lose it, cutie! 🎀",
  'A tiny coupon for my favourite person, with a lifetime supply of love! 🧸♥️',
];

const CARD_W = 560;
const CARD_H = 340;
const REVEAL_THRESHOLD = 0.42;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
): number {
  const words = text.split(' ');
  let line = '';
  let y = startY;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, cx, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}

/**
 * Generates a high-resolution standalone PNG of the revealed coupon card
 * so Save as PNG, Download, and Share always output the full beautiful card.
 */
function buildRewardCardCanvas(): HTMLCanvasElement {
  const w = 1200;
  const h = 760;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  // Soft romantic gradient background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#fff2f7');
  bg.addColorStop(0.5, '#fffdfe');
  bg.addColorStop(1, '#f3ebfc');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle ambient glow circles
  const glow1 = ctx.createRadialGradient(220, 160, 20, 220, 160, 320);
  glow1.addColorStop(0, 'rgba(244, 173, 198, 0.35)');
  glow1.addColorStop(1, 'rgba(244, 173, 198, 0)');
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, w, h);

  const glow2 = ctx.createRadialGradient(980, 600, 20, 980, 600, 340);
  glow2.addColorStop(0, 'rgba(204, 180, 238, 0.35)');
  glow2.addColorStop(1, 'rgba(204, 180, 238, 0)');
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, w, h);

  // Outer card
  ctx.save();
  ctx.shadowColor = 'rgba(105, 42, 70, 0.16)';
  ctx.shadowBlur = 42;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, 64, 58, w - 128, h - 116, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Solid champagne-gold border
  drawRoundedRect(ctx, 64, 58, w - 128, h - 116, 36);
  ctx.strokeStyle = '#d9b46c';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Dashed inner coupon border
  ctx.save();
  ctx.setLineDash([12, 10]);
  drawRoundedRect(ctx, 94, 88, w - 188, h - 176, 24);
  ctx.strokeStyle = '#e7b9cc';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // Decorative top ribbon line
  const topBar = ctx.createLinearGradient(120, 0, w - 120, 0);
  topBar.addColorStop(0, '#f3c6d7');
  topBar.addColorStop(0.5, '#d9b46c');
  topBar.addColorStop(1, '#d3c0ef');
  ctx.fillStyle = topBar;
  ctx.fillRect(280, 128, w - 560, 4);

  // Corner sparkles / hearts
  ctx.fillStyle = '#c94c76';
  ctx.font = '32px serif';
  ctx.textAlign = 'center';
  ctx.fillText('♥', 142, 152);
  ctx.fillText('♥', w - 142, 152);
  ctx.fillStyle = '#c8a258';
  ctx.fillText('✦', 142, h - 126);
  ctx.fillText('✦', w - 142, h - 126);

  // Header kicker
  ctx.fillStyle = '#9f617a';
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OFFICIAL LOVE COUPON · FOR ISHIKA', w / 2, 194);

  // Reward headline
  ctx.fillStyle = '#b13762';
  ctx.font = '700 66px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(REWARD_TITLE, w / 2, 294);

  // Subtitle divider
  ctx.strokeStyle = '#ecd3de';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(310, 344);
  ctx.lineTo(w - 310, 344);
  ctx.stroke();

  // Cute messages
  ctx.fillStyle = '#4e2b3c';
  ctx.font = '500 26px "DM Sans", sans-serif';
  let y = 406;
  y = wrapText(ctx, CUTE_MESSAGES[0], w / 2, y, 860, 38) + 18;
  y = wrapText(ctx, CUTE_MESSAGES[1], w / 2, y, 860, 38) + 18;
  wrapText(ctx, CUTE_MESSAGES[2], w / 2, y, 860, 38);

  // Footer signature
  ctx.fillStyle = '#c8a258';
  ctx.font = '600 22px "DM Sans", sans-serif';
  ctx.fillText('Valid Forever · From Priyansh with Love 🧸🎀', w / 2, h - 132);

  return c;
}

export const Page5ScratchCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);

  const [percent, setPercent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [burstActive, setBurstActive] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const paintScratchLayer = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CARD_W, CARD_H);

    // Metallic rose-champagne foil gradient
    const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    grad.addColorStop(0, '#e5b0c5');
    grad.addColorStop(0.28, '#f0d8a8');
    grad.addColorStop(0.55, '#dfa4bc');
    grad.addColorStop(0.82, '#d5c0eb');
    grad.addColorStop(1, '#e8bc8f');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    // Soft shimmering diagonal sheen lines
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 18;
    for (let i = -CARD_H; i < CARD_W + CARD_H; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + CARD_H * 0.65, CARD_H);
      ctx.stroke();
    }
    ctx.restore();

    // Subtle decorative dots
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    for (let x = 28; x < CARD_W; x += 48) {
      for (let y = 28; y < CARD_H; y += 48) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Center prompt on foil
    ctx.save();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#5c2d43';
    ctx.font = '600 32px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Scratch Gently Here', CARD_W / 2, CARD_H / 2 - 8);
    ctx.fillStyle = '#734157';
    ctx.font = '500 15px "DM Sans", sans-serif';
    ctx.fillText('Use your finger or mouse to uncover your gift 🎀', CARD_W / 2, CARD_H / 2 + 24);
    ctx.restore();

    strokeCountRef.current = 0;
    setPercent(0);
    setRevealed(false);
    setStatusMsg('');
  }, []);

  useEffect(() => {
    paintScratchLayer();
  }, [paintScratchLayer]);

  const measureProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = ctx.getImageData(0, 0, CARD_W, CARD_H).data;
    let transparent = 0;
    const step = 16; // Sample every 4th pixel (4 bytes per px * 4)
    let total = 0;
    for (let i = 3; i < img.length; i += step) {
      total++;
      if (img[i] < 128) transparent++;
    }
    const ratio = total > 0 ? transparent / total : 0;
    setPercent(Math.min(100, Math.round(ratio * 100)));

    if (ratio >= REVEAL_THRESHOLD && !revealed) {
      setRevealed(true);
      setBurstActive(true);
      setTimeout(() => setBurstActive(false), 1800);
    }
  }, [revealed]);

  const getCoords = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CARD_W,
      y: ((e.clientY - rect.top) / rect.height) * CARD_H,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 48;

    const prev = lastPointRef.current;
    if (prev) {
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current++;
    if (strokeCountRef.current % 4 === 0) {
      measureProgress();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    lastPointRef.current = null;
    const { x, y } = getCoords(e);
    scratchAt(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    const { x, y } = getCoords(e);
    scratchAt(x, y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureProgress();
  };

  const downloadPng = (label = 'Saved as PNG! 🎀') => {
    const outCanvas = buildRewardCardCanvas();
    outCanvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'ishika-unlimited-kisses-coupon.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatusMsg(label);
    }, 'image/png');
  };

  const handleShare = () => {
    const outCanvas = buildRewardCardCanvas();
    outCanvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'ishika-unlimited-kisses-coupon.png', {
        type: 'image/png',
      });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({
            title: 'A Special Love Coupon For Ishika',
            text: 'Unlimited lips kiss — Redeemable anytime, anywhere, with unlimited love!',
            files: [file],
          });
          setStatusMsg('Shared with love! ♥');
        } catch {
          // User dismissed share sheet — no scary error
        }
      } else {
        downloadPng('Sharing is not supported on this device, so we downloaded your coupon instead! 🎀');
      }
    }, 'image/png');
  };

  return (
    <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 animate-page-enter">
      <HeartBurstOverlay active={burstActive} tone="gold" />

      {/* Heading */}
      <section className="text-center max-w-xl mx-auto mb-10">
        <div className="flex justify-center mb-3">
          <RibbonBow className="w-14 h-8" color="#c8a258" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-2">
          Chapter Five · Interactive Gift
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3c2230] leading-tight text-balance">
          A Little Surprise Is Waiting For You! 🎀
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e]">
          Scratch the card to reveal your special reward. 🥹
        </p>
      </section>

      {/* Interactive Scratch Card Container */}
      <section className="max-w-[560px] mx-auto">
        <div className="relative w-full aspect-[560/340] rounded-2xl overflow-hidden border-2 border-[#dfc082] bg-white shadow-[0_22px_48px_-18px_rgba(105,42,70,0.24)] select-none">
          {/* Hidden Reward Beneath Foil */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-5 sm:p-8 text-center bg-gradient-to-br from-[#fff3f7] via-[#fffdfe] to-[#f4edfb]">
            <div className="absolute inset-2.5 sm:inset-3 rounded-xl border border-dashed border-[#e5b3c7] pointer-events-none" />
            <div className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#9b5d77] font-medium mb-2">
              <Gift className="w-3.5 h-3.5" />
              <span>Special Love Coupon</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-[#b13762] leading-tight">
              {REWARD_TITLE}
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#4e2b3c] max-w-md leading-relaxed">
              {CUTE_MESSAGES[0]}
            </p>
            <p className="mt-2 font-hand text-lg sm:text-xl text-[#8c4f69]">
              No expiry date · Made by Priyansh 🧸♥️
            </p>
          </div>

          {/* Interactive Scratch Canvas Layer */}
          <canvas
            ref={canvasRef}
            width={CARD_W}
            height={CARD_H}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label="Scratch card surface — drag to reveal your surprise"
            className={`absolute inset-0 w-full h-full touch-none transition-opacity duration-700 ${
              revealed ? 'opacity-0 pointer-events-none' : 'opacity-100 cursor-crosshair'
            }`}
          />
        </div>

        {/* Scratch Progress Status */}
        <div className="mt-4 flex items-center justify-between gap-4 px-1">
          <p className="text-xs text-[#7d5367] tabular-nums">
            {revealed ? '100% revealed — enjoy your reward!' : `Scratched: ${percent}%`}
          </p>
          <button
            type="button"
            onClick={paintScratchLayer}
            className="inline-flex items-center gap-1 text-xs text-[#9b5d77] hover:text-[#3c2230] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Card
          </button>
        </div>

        {/* Full Messages & Save / Download / Share Controls once revealed */}
        {revealed ? (
          <div className="mt-8 rounded-2xl border border-[#e6c989] bg-[#fffaf4] p-6 sm:p-7 text-center shadow-[0_14px_34px_-16px_rgba(200,162,88,0.3)] animate-page-enter">
            <div className="flex items-center justify-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#a67d2e] font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Coupon Unlocked</span>
            </div>

            <div className="space-y-2.5 text-sm sm:text-base text-[#4e2b3c] max-w-lg mx-auto mb-6">
              {CUTE_MESSAGES.map((msg, i) => (
                <p key={i} className="leading-relaxed">
                  {msg}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => downloadPng('Saved your coupon as PNG! 🎀')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                Save as PNG
              </button>
              <button
                type="button"
                onClick={() => downloadPng('Coupon downloaded! Don’t lose it, cutie! 🥹')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-[#fceaf1] text-[#5c3045] border border-[#e6c4d3] text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7a549c] hover:bg-[#654185] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>

            {statusMsg && (
              <p className="mt-4 text-xs font-medium text-[#8a6521]" role="status">
                {statusMsg}
              </p>
            )}
          </div>
        ) : (
          <p className="mt-6 text-center text-xs text-[#9c7285]">
            Keep scratching with your finger or mouse to unlock your coupon & save it as a keepsake.
          </p>
        )}
      </section>

      {/* Bonus funny couple quiz + playful runaway No button */}
      <FunnyCoupleQuiz />
    </div>
  );
};

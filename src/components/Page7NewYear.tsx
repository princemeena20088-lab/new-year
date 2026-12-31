import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Share2, Sparkles } from 'lucide-react';
import { RibbonBow } from './RomanticDecor';
import { buildNewYearCardCanvas, Midnight2027Countdown } from './LoveExtras';
import { HaircutTreatyWidget, SkyLanternWidget } from './UniqueExperiences';
import { SilentPrayerSection } from './DeepLoveMoments';

/**
 * Page 7 — Our 2027 / New Year Letter (Grand Finale)
 * STRICT PRESERVATION:
 * Every personal paragraph MUST remain in the EXACT original Hindi/Hinglish wording
 * provided by Priyansh — no translation, no spelling/grammar changes, no shortening,
 * no rearranging, keeping original parentheses and wording.
 * NO photographs.
 */
interface FireworksHandle {
  launchBurst: (count?: number) => void;
}

const FireworksCanvas: React.FC<{ burstSignal: number }> = ({ burstSignal }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const handleRef = useRef<FireworksHandle | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      maxLife: number;
      color: string;
      size: number;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const palette = ['#f6a5c1', '#f7df9d', '#ffffff', '#e6b8f5', '#ff7aa8', '#ffd27f'];
    const particles: Particle[] = [];
    let rafId = 0;

    const spawnFirework = (x?: number, y?: number) => {
      const fx = x ?? width * (0.12 + Math.random() * 0.76);
      const fy = y ?? height * (0.1 + Math.random() * 0.42);
      const count = 34 + Math.floor(Math.random() * 18);
      const color = palette[Math.floor(Math.random() * palette.length)];

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
        const speed = 1.6 + Math.random() * 3.8;
        particles.push({
          x: fx,
          y: fy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 58 + Math.floor(Math.random() * 28),
          color: i % 4 === 0 ? '#ffffff' : color,
          size: 1.8 + Math.random() * 2.1,
        });
      }
    };

    handleRef.current = {
      launchBurst: (n = 4) => {
        for (let i = 0; i < n; i++) {
          setTimeout(() => spawnFirework(), i * 240);
        }
      },
    };

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', onResize);

    // Launch initial celebratory volley
    handleRef.current.launchBurst(4);
    const intervalId = window.setInterval(() => {
      spawnFirework();
    }, 2100);

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        p.vy += 0.04; // soft gravity
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.x += p.vx;
        p.y += p.vy;

        const alpha = 1 - p.life / p.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(intervalId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (burstSignal > 0) {
      handleRef.current?.launchBurst(6);
    }
  }, [burstSignal]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

const FestiveBalloons: React.FC = () => {
  const balloons = useMemo(
    () => [
      { left: '4%', top: '18%', color: '#f3a6c2', size: 'w-11 h-14', delay: '0s' },
      { left: '9%', top: '34%', color: '#f3dfad', size: 'w-9 h-12', delay: '1.1s' },
      { left: '89%', top: '16%', color: '#ffffff', size: 'w-10 h-13', delay: '0.6s' },
      { left: '92%', top: '36%', color: '#f3a6c2', size: 'w-11 h-14', delay: '1.8s' },
      { left: '5%', top: '66%', color: '#ffffff', size: 'w-9 h-12', delay: '2.2s' },
      { left: '91%', top: '68%', color: '#f3dfad', size: 'w-10 h-13', delay: '0.9s' },
    ],
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="hidden sm:block fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {balloons.map((b, i) => (
        <div
          key={i}
          className="absolute animate-balloon opacity-75"
          style={{ left: b.left, top: b.top, animationDelay: b.delay }}
        >
          <div
            className={`${b.size} rounded-full relative shadow-[inset_-6px_-8px_16px_rgba(0,0,0,0.12),0_10px_24px_rgba(0,0,0,0.2)]`}
            style={{ backgroundColor: b.color }}
          >
            <span className="absolute top-2.5 left-2.5 w-2 h-3 rounded-full bg-white/55 -rotate-25" />
          </div>
          <div className="mx-auto w-0 h-0 border-l-[4px] border-r-[4px] border-b-[5px] border-transparent border-b-white/60 -mt-0.5" />
          <div className="mx-auto w-[1px] h-14 bg-white/35" />
        </div>
      ))}
    </div>
  );
};

export const Page7NewYear: React.FC = () => {
  const [burstSignal, setBurstSignal] = useState(0);
  const [cardMsg, setCardMsg] = useState('');

  const handleMidnight = useCallback(() => {
    setBurstSignal((s) => s + 1);
  }, []);

  const downloadNewYearCard = (label = 'Saved your 2027 keepsake card! 🎆') => {
    const outCanvas = buildNewYearCardCanvas();
    outCanvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'priyansh-ishika-2027.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setCardMsg(label);
    }, 'image/png');
  };

  const handleShareCard = () => {
    const outCanvas = buildNewYearCardCanvas();
    outCanvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'priyansh-ishika-2027.png', {
        type: 'image/png',
      });
      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        try {
          await navigator.share({
            title: 'Happy New Year 2027 — Priyansh & Ishika',
            text: 'I love you, Ishika! Happy New Year 2027 ♥',
            files: [file],
          });
          setCardMsg('Shared with love! ♥');
        } catch {
          // User cancelled share sheet
        }
      } else {
        downloadNewYearCard('Sharing is not available here, so we downloaded your 2027 card! 🎀');
      }
    }, 'image/png');
  };

  return (
    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-12 animate-page-enter text-[#fdf6f9]">
      <FireworksCanvas burstSignal={burstSignal} />
      <FestiveBalloons />

      {/* Festive Hero Header */}
      <section className="relative z-10 text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <div className="flex items-center justify-center gap-3 mb-3">
          <RibbonBow className="w-14 h-8" color="#f3dfad" />
          <span className="text-xs uppercase tracking-[0.24em] text-[#f3dfad] font-medium">
            Grand Finale · Our New Year
          </span>
          <RibbonBow className="w-14 h-8 scale-x-[-1]" color="#f3dfad" />
        </div>

        {/* Glowing 2027 */}
        <p className="font-display text-6xl sm:text-8xl font-bold tracking-[0.06em] gold-shimmer drop-shadow-[0_0_26px_rgba(243,223,173,0.35)] leading-none mb-3 tabular-nums">
          2027
        </p>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-white leading-tight text-balance">
          HAPPY NEW YEAR, MY ISHIKA! 🎆🥹♥️
        </h1>

        <Midnight2027Countdown onMidnight={handleMidnight} />

        <button
          type="button"
          onClick={() => setBurstSignal((s) => s + 1)}
          className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/12 hover:bg-white/22 text-[#f7e5b9] border border-[#f3dfad]/40 text-xs sm:text-sm font-medium transition-colors cursor-pointer min-h-[42px]"
        >
          <Sparkles className="w-4 h-4" />
          Launch More Fireworks
        </button>
      </section>

      {/* Complete Original Hindi/Hinglish New Year Letter (EXACT WORDING PRESERVED) */}
      <article className="relative z-10 max-w-2xl mx-auto rounded-2xl border border-[#f3dfad]/45 bg-[#23122b]/82 backdrop-blur-md shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65)] px-6 py-9 sm:px-11 sm:py-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#f6a5c1] via-[#f3dfad] to-[#ffffff]"
        />

        <div className="space-y-5 font-hand text-[26px] sm:text-[29px] leading-[1.44] text-[#fdf4f8]">
          <p className="text-[#f3dfad] font-semibold text-[32px]">2027,</p>

          <p>
            Ye year mere like ka sabse best year hoga kukki es year me sabse jyada happy rehne vala hu kukki mere sath, ishika he 😭♥️
          </p>

          <p>
            Es year me bilkul bhi akela feel nhi krunga, na akele rahunga 🥺
          </p>

          <p>
            Abb mere paas meko samjhne vala meko pyar krne vala or hamesha mere sath rehne vala bhi hee 🥹♥️
          </p>

          <p className="text-[#f8e6ee]/95">
            (bas ek chij meko mere hairs sach me bhout pyare he jese tere liye tera makeup 🥺😭 boys ka makup unke hairs hi hote he unknown 😭 so please me hairs cut karva lunga but jyada chhote nhi kr paunga 😭)
          </p>

          <p>
            Nd ishika meko pura bharosa he es year apan bhout jyada close ho janege ek dusre ko or acche se smakhenge 🥹❤️
          </p>

          <p>
            I know apne bich kahi baar bhout ladia misunderstanding hogi es year buttt
          </p>

          <p className="text-[#fae6ba]">
            (Ek baat yaad rakhna me aapse sabse jyada pyar krta hu es duniya me 🫠♥️)
          </p>

          <p>
            Or cutu aap apni life me bhout aage badho, aapka ye year bhout accha jae me bhagwan se prayer krta hu mera baccha hamesha Happy or healthy rahe 🫠♥️
          </p>

          <p>I love you soo much ishika 😭🥺</p>

          <p>Mera cutu bacha 🍼👄</p>

          <p>My babe gurrll 🧿🧸 mwaah 💋💗</p>
        </div>
      </article>

      {/* Release a Sky Lantern for 2027 */}
      <SkyLanternWidget />

      {/* Funny signable Haircut Peace Treaty */}
      <HaircutTreatyWidget />

      {/* Silent prayer under the stars + flying kisses */}
      <SilentPrayerSection />

      {/* Grand Final Celebration Message */}
      <section className="relative z-10 mt-12 max-w-2xl mx-auto text-center rounded-2xl border border-[#f3dfad]/50 bg-gradient-to-br from-[#3a183b]/85 via-[#2a1230]/90 to-[#3d2134]/85 p-8 sm:p-10 shadow-[0_24px_60px_-18px_rgba(246,165,193,0.3)]">
        <p className="text-xs uppercase tracking-[0.24em] text-[#f3dfad] mb-3">
          Cheers to Us · 2027 &amp; Always
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white leading-tight drop-shadow-[0_0_24px_rgba(246,165,193,0.5)]">
          I LOVE YOU, ISHIKA! 🥹♥️
        </h2>
        <p className="mt-3 font-hand text-2xl sm:text-3xl text-[#f7c8d9]">
          — Forever &amp; always yours, Priyansh 🧸🎀
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setBurstSignal((s) => s + 1)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f3dfad] hover:bg-[#faeac2] text-[#24132a] text-sm font-semibold transition-colors cursor-pointer min-h-[44px] shadow-[0_10px_28px_-8px_rgba(243,223,173,0.55)]"
          >
            <Sparkles className="w-4 h-4" />
            Celebrate Again 🎆
          </button>

          <button
            type="button"
            onClick={() => downloadNewYearCard()}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white/22 text-[#fdf6f9] border border-[#f3dfad]/40 text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
          >
            <Download className="w-4 h-4" />
            Save 2027 Card
          </button>

          <button
            type="button"
            onClick={handleShareCard}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/12 hover:bg-white/22 text-[#fdf6f9] border border-[#f6a5c1]/40 text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>

        {cardMsg && (
          <p className="mt-4 text-xs text-[#f3dfad]" role="status">
            {cardMsg}
          </p>
        )}
      </section>
    </div>
  );
};

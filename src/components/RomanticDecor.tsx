import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Lock,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
  Heart,
} from 'lucide-react';
import { LightboxItem, PAGE_TITLES, PageNumber, TOTAL_PAGES } from '../types';

export const RibbonBow: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-7',
  color = '#d86c91',
}) => (
  <svg
    viewBox="0 0 80 46"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Tails */}
    <path
      d="M36 24C30 31 23 39 17 43C22 41 28 38 34 32"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.88"
    />
    <path
      d="M44 24C50 31 57 39 63 43C58 41 52 38 46 32"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.88"
    />
    {/* Left loop */}
    <path
      d="M38 22C28 9 10 4 8 16C6 27 24 29 38 22Z"
      fill={color}
      fillOpacity="0.2"
      stroke={color}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Right loop */}
    <path
      d="M42 22C52 9 70 4 72 16C74 27 56 29 42 22Z"
      fill={color}
      fillOpacity="0.2"
      stroke={color}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Center knot */}
    <ellipse cx="40" cy="22" rx="5.2" ry="4.5" fill={color} />
    <ellipse cx="38.7" cy="20.7" rx="1.6" ry="1.1" fill="#fff5f8" opacity="0.65" />
  </svg>
);

export const CuteTeddySvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Ears */}
    <circle cx="24" cy="21" r="9.5" fill="#d9b294" stroke="#8a5d42" strokeWidth="1.6" />
    <circle cx="24" cy="21" r="4.8" fill="#f3d2cc" />
    <circle cx="56" cy="21" r="9.5" fill="#d9b294" stroke="#8a5d42" strokeWidth="1.6" />
    <circle cx="56" cy="21" r="4.8" fill="#f3d2cc" />
    {/* Body */}
    <ellipse cx="40" cy="56" rx="19" ry="17" fill="#d9b294" stroke="#8a5d42" strokeWidth="1.6" />
    <ellipse cx="40" cy="58" rx="11.5" ry="10.5" fill="#f3e1d2" />
    {/* Arms */}
    <ellipse cx="22" cy="52" rx="6.5" ry="9" transform="rotate(24 22 52)" fill="#d9b294" stroke="#8a5d42" strokeWidth="1.6" />
    <ellipse cx="58" cy="52" rx="6.5" ry="9" transform="rotate(-24 58 52)" fill="#d9b294" stroke="#8a5d42" strokeWidth="1.6" />
    {/* Head */}
    <ellipse cx="40" cy="34" rx="20" ry="16.5" fill="#dfb99c" stroke="#8a5d42" strokeWidth="1.6" />
    {/* Cheeks */}
    <ellipse cx="28" cy="37.5" rx="3.8" ry="2.4" fill="#f4a8bd" opacity="0.7" />
    <ellipse cx="52" cy="37.5" rx="3.8" ry="2.4" fill="#f4a8bd" opacity="0.7" />
    {/* Eyes */}
    <circle cx="32.5" cy="31.5" r="2.1" fill="#3c2230" />
    <circle cx="33.1" cy="30.8" r="0.7" fill="#ffffff" />
    <circle cx="47.5" cy="31.5" r="2.1" fill="#3c2230" />
    <circle cx="48.1" cy="30.8" r="0.7" fill="#ffffff" />
    {/* Muzzle */}
    <ellipse cx="40" cy="38.5" rx="6.5" ry="4.8" fill="#f7e8dc" />
    <path d="M38.2 36.7C38.2 35.8 41.8 35.8 41.8 36.7C41.8 37.8 40 38.7 40 38.7C40 38.7 38.2 37.8 38.2 36.7Z" fill="#6b4236" />
    <path d="M37 40.2C38.2 41.5 39.5 41.2 40 39.8C40.5 41.2 41.8 41.5 43 40.2" stroke="#6b4236" strokeWidth="1.2" strokeLinecap="round" />
    {/* Tiny heart held in center */}
    <path
      d="M40 62C40 62 31.5 56.5 31.5 51.2C31.5 48.2 34 46.2 36.7 46.2C38.2 46.2 39.4 47 40 48.1C40.6 47 41.8 46.2 43.3 46.2C46 46.2 48.5 48.2 48.5 51.2C48.5 56.5 40 62 40 62Z"
      fill="#d85b83"
      stroke="#9e3257"
      strokeWidth="1.1"
    />
    {/* Tiny bow under chin */}
    <circle cx="40" cy="46.2" r="2.2" fill="#c8a258" />
  </svg>
);

export const FloatingAmbient: React.FC<{ variant?: 'light' | 'twilight' | 'celebration' }> = ({
  variant = 'light',
}) => {
  const particles = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${(i * 6.5 + 3) % 94}%`,
        delay: `${(i * 1.45) % 14}s`,
        duration: `${14 + (i % 5) * 3}s`,
        size: 11 + (i % 4) * 5,
        kind: i % 3 === 0 ? 'star' : 'heart',
      })),
    [],
  );

  const starColor =
    variant === 'light' ? 'text-[#c8a258]/45' : 'text-[#f3dfad]/70';
  const heartColor =
    variant === 'light'
      ? 'text-[#e89bb5]/35'
      : variant === 'twilight'
      ? 'text-[#f0a8c4]/28'
      : 'text-[#f6a5c1]/40';

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          className={`absolute bottom-[-28px] select-none ${
            p.kind === 'star' ? starColor : heartColor
          }`}
          style={{
            left: p.left,
            fontSize: `${p.size}px`,
            animation: `floatUp ${p.duration} linear ${p.delay} infinite`,
          }}
        >
          {p.kind === 'star' ? '✦' : '♥'}
        </span>
      ))}
    </div>
  );
};

export const HeartBurstOverlay: React.FC<{ active: boolean; tone?: 'rose' | 'gold' }> = ({
  active,
  tone = 'rose',
}) => {
  const burstItems = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const dist = 85 + (i % 4) * 42;
        return {
          id: i,
          tx: `${Math.cos(angle) * dist}px`,
          ty: `${Math.sin(angle) * dist - 65}px`,
          rot: `${(i % 2 === 0 ? 1 : -1) * (18 + (i % 5) * 14)}deg`,
          delay: `${(i % 6) * 45}ms`,
          glyph: i % 3 === 0 ? '✦' : i % 5 === 0 ? '🎀' : '♥',
          size: 14 + (i % 4) * 6,
          color:
            i % 3 === 0
              ? tone === 'gold'
                ? '#f3dfad'
                : '#c8a258'
              : i % 2 === 0
              ? '#e4638c'
              : '#c9a6e8',
        };
      }),
    [tone],
  );

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 flex items-center justify-center z-50 overflow-hidden"
      aria-hidden="true"
    >
      {burstItems.map((b) => (
        <span
          key={b.id}
          className="absolute"
          style={
            {
              '--tx': b.tx,
              '--ty': b.ty,
              '--rot': b.rot,
              fontSize: `${b.size}px`,
              color: b.color,
              animation: `burstHeart 1250ms cubic-bezier(0.16, 1, 0.3, 1) ${b.delay} forwards`,
            } as React.CSSProperties
          }
        >
          {b.glyph}
        </span>
      ))}
    </div>
  );
};

interface PolaroidFrameProps {
  src: string;
  alt: string;
  caption?: string;
  date?: string;
  backNote?: string;
  tilt?: string;
  aspectClass?: string;
  tapePosition?: 'top' | 'corners' | 'none';
  onZoom?: (item: LightboxItem) => void;
  className?: string;
}

export const PolaroidFrame: React.FC<PolaroidFrameProps> = ({
  src,
  alt,
  caption,
  date,
  backNote,
  tilt = 'rotate-0',
  aspectClass = 'aspect-[4/5]',
  tapePosition = 'top',
  onZoom,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`perspective-deck ${className}`}>
      <div
        className={`relative transition-transform duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] transform-style-3d ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        {/* FRONT FACE */}
        <figure
          className={`group relative bg-white p-3 pb-5 sm:p-3.5 sm:pb-6 rounded-[4px] border border-[#f2dde5] polaroid-shadow polaroid-shadow-hover ${
            flipped ? 'pointer-events-none' : tilt
          } backface-hidden transition-transform`}
        >
          {tapePosition === 'top' && (
            <span
              aria-hidden="true"
              className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-1.5deg] rounded-[1px] z-10"
            />
          )}
          {tapePosition === 'corners' && (
            <>
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-2 -left-3 w-12 h-4 -rotate-35 rounded-[1px] z-10"
              />
              <span
                aria-hidden="true"
                className="washi-tape absolute -top-2 -right-3 w-12 h-4 rotate-35 rounded-[1px] z-10"
              />
            </>
          )}

          <div
            className={`relative w-full ${aspectClass} overflow-hidden rounded-[2px] bg-[#fdeef3] ${
              onZoom ? 'cursor-zoom-in' : ''
            }`}
            onClick={() => onZoom?.({ src, caption: caption || alt, date })}
            role={onZoom ? 'button' : undefined}
            tabIndex={onZoom ? 0 : undefined}
            onKeyDown={(e) => {
              if (onZoom && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                onZoom({ src, caption: caption || alt, date });
              }
            }}
            aria-label={onZoom ? `View larger photo: ${caption || alt}` : undefined}
          >
            {!imgError ? (
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#9e5c75]">
                <Heart className="w-7 h-7 mb-2 opacity-60" />
                <span className="font-hand text-lg">{caption || 'Our Memory'}</span>
              </div>
            )}
          </div>

          {(caption || date || backNote) && (
            <figcaption className="mt-3 text-center px-1">
              {caption && (
                <p className="font-hand text-[19px] sm:text-[21px] leading-tight text-[#4c2b3c]">
                  {caption}
                </p>
              )}
              {date && (
                <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#9c6e82] tabular-nums">
                  {date}
                </p>
              )}
              {backNote && (
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-[#b46d89] hover:text-[#3c2230] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
                >
                  Flip for note ↻
                </button>
              )}
            </figcaption>
          )}
        </figure>

        {/* BACK FACE (Optional handwritten memory note) */}
        {backNote && (
          <div
            className={`absolute inset-0 bg-[#fffaf6] rounded-[4px] border border-[#ebd0dc] polaroid-shadow p-6 flex flex-col items-center justify-between text-center backface-hidden rotate-y-180 ${
              !flipped ? 'pointer-events-none' : ''
            }`}
          >
            <div
              aria-hidden="true"
              className="absolute inset-2.5 border border-dashed border-[#e8bfd0]/70 rounded-[2px] pointer-events-none"
            />
            <span className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-[#a56f86]">
              {date || 'Memory Note'}
            </span>
            <p className="relative z-10 font-hand text-[22px] sm:text-[24px] leading-snug text-[#462536] my-3">
              {backNote}
            </p>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              className="relative z-10 text-[11px] uppercase tracking-[0.14em] text-[#b46d89] hover:text-[#3c2230] underline decoration-dotted underline-offset-4 transition-colors cursor-pointer"
            >
              Flip back ↺
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface VideoPolaroidProps {
  src: string;
  caption: string;
  tilt?: string;
  className?: string;
}

export const VideoPolaroid: React.FC<VideoPolaroidProps> = ({
  src,
  caption,
  tilt = 'rotate-0',
  className = '',
}) => {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  return (
    <figure
      className={`group relative bg-white p-3 pb-5 sm:p-3.5 sm:pb-6 rounded-[4px] border border-[#f2dde5] polaroid-shadow polaroid-shadow-hover ${tilt} ${className}`}
    >
      <span
        aria-hidden="true"
        className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[1.8deg] rounded-[1px] z-10"
      />
      <div
        className="relative w-full aspect-[4/5] overflow-hidden rounded-[2px] bg-[#fdeef3] cursor-pointer"
        onClick={togglePlay}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            togglePlay();
          }
        }}
        aria-label={isPlaying ? 'Pause memory clip' : 'Play memory clip'}
      >
        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              togglePlay();
            }}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-8 h-8 rounded-full bg-[#3c2230]/65 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#3c2230]/85 transition-colors cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            className="w-8 h-8 rounded-full bg-[#3c2230]/65 backdrop-blur-sm text-white flex items-center justify-center hover:bg-[#3c2230]/85 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>
      <figcaption className="mt-3 text-center px-1">
        <p className="font-hand text-[19px] sm:text-[21px] leading-tight text-[#4c2b3c]">
          {caption}
        </p>
        <p className="mt-0.5 text-[11px] tracking-[0.12em] uppercase text-[#9c6e82]">
          Moving memory
        </p>
      </figcaption>
    </figure>
  );
};

interface PageTopBarProps {
  currentPage: PageNumber;
  unlocked: boolean;
  onNavigate: (page: PageNumber) => void;
  dark?: boolean;
}

export const PageTopBar: React.FC<PageTopBarProps> = ({
  currentPage,
  unlocked,
  onNavigate,
  dark = false,
}) => {
  const pages: PageNumber[] = [1, 2, 3, 4, 5, 6, 7];

  return (
    <header
      className={`sticky top-0 z-30 w-full backdrop-blur-md transition-colors duration-300 border-b ${
        dark
          ? 'bg-[#191021]/78 border-white/12 text-[#fdf6f9]'
          : 'bg-[#fffafc]/82 border-[#f1dae4] text-[#3c2230]'
      }`}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate(1)}
          className={`font-display text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer ${
            dark ? 'text-[#f8e7c2]' : 'text-[#3c2230]'
          }`}
        >
          For Ishika ♥
        </button>

        <nav
          aria-label="Scrapbook pages"
          className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar"
        >
          {pages.map((p) => {
            const isCurrent = currentPage === p;
            const isLocked = !unlocked && p > 1;
            return (
              <button
                key={p}
                type="button"
                disabled={isLocked}
                onClick={() => onNavigate(p)}
                title={isLocked ? `Page ${p} locked` : `Page ${p}: ${PAGE_TITLES[p]}`}
                aria-label={isLocked ? `Page ${p} locked` : `Go to page ${p}: ${PAGE_TITLES[p]}`}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative flex items-center justify-center rounded-full transition-all duration-200 whitespace-nowrap shrink-0 tabular-nums ${
                  isCurrent
                    ? dark
                      ? 'w-7 h-7 sm:w-8 sm:h-8 bg-[#f3dfad] text-[#24132a] font-semibold text-xs shadow-sm'
                      : 'w-7 h-7 sm:w-8 sm:h-8 bg-[#c94c76] text-white font-semibold text-xs shadow-sm'
                    : isLocked
                    ? dark
                      ? 'w-6 h-6 sm:w-7 sm:h-7 bg-white/8 text-white/35 cursor-not-allowed text-[11px]'
                      : 'w-6 h-6 sm:w-7 sm:h-7 bg-[#f2e4ec] text-[#b493a3] cursor-not-allowed text-[11px]'
                    : dark
                    ? 'w-6 h-6 sm:w-7 sm:h-7 bg-white/12 text-[#f6e6ee] hover:bg-white/24 cursor-pointer text-[11px]'
                    : 'w-6 h-6 sm:w-7 sm:h-7 bg-[#fceaf1] text-[#844560] hover:bg-[#f7d2e1] cursor-pointer text-[11px]'
                }`}
              >
                {isLocked ? <Lock className="w-2.5 h-2.5" /> : p}
              </button>
            );
          })}
        </nav>

        <span
          className={`hidden sm:inline text-xs tracking-wide whitespace-nowrap shrink-0 tabular-nums ${
            dark ? 'text-[#e8d5df]' : 'text-[#84596f]'
          }`}
        >
          Page {currentPage} of {TOTAL_PAGES}
        </span>
      </div>
    </header>
  );
};

interface PageBottomNavProps {
  currentPage: PageNumber;
  onNavigate: (page: PageNumber) => void;
  nextDisabled?: boolean;
  nextLabel?: string;
  backLabel?: string;
  dark?: boolean;
}

export const PageBottomNav: React.FC<PageBottomNavProps> = ({
  currentPage,
  onNavigate,
  nextDisabled = false,
  nextLabel,
  backLabel = 'Back',
  dark = false,
}) => {
  const prevPage = currentPage > 1 ? ((currentPage - 1) as PageNumber) : null;
  const nextPage = currentPage < TOTAL_PAGES ? ((currentPage + 1) as PageNumber) : null;

  return (
    <footer className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-12 relative z-10">
      <div
        className={`pt-6 border-t flex items-center justify-between gap-4 ${
          dark ? 'border-white/15' : 'border-[#ecd5df]'
        }`}
      >
        {prevPage ? (
          <button
            type="button"
            onClick={() => onNavigate(prevPage)}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
              dark
                ? 'bg-white/10 text-[#fdf6f9] hover:bg-white/20 border border-white/15'
                : 'bg-white text-[#5d3347] hover:bg-[#fceaf1] border border-[#e9cbd8]'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            {backLabel}
          </button>
        ) : (
          <div aria-hidden="true" />
        )}

        <span
          className={`text-xs tracking-wide tabular-nums whitespace-nowrap shrink-0 ${
            dark ? 'text-[#e5cedb]' : 'text-[#8c6176]'
          }`}
        >
          {currentPage} / {TOTAL_PAGES} · {PAGE_TITLES[currentPage]}
        </span>

        {nextPage ? (
          <button
            type="button"
            disabled={nextDisabled}
            onClick={() => onNavigate(nextPage)}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap shrink-0 min-h-[44px] ${
              nextDisabled
                ? 'bg-[#e7d6de] text-[#a58695] cursor-not-allowed'
                : dark
                ? 'bg-[#f3dfad] text-[#24132a] hover:bg-[#faeac2] cursor-pointer shadow-md'
                : 'bg-[#c94c76] text-white hover:bg-[#b13d64] cursor-pointer shadow-[0_8px_20px_-6px_rgba(201,76,118,0.55)]'
            }`}
          >
            {nextLabel || 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate(1)}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
              dark
                ? 'bg-[#f3dfad] text-[#24132a] hover:bg-[#faeac2] shadow-md'
                : 'bg-[#c94c76] text-white hover:bg-[#b13d64]'
            }`}
          >
            Start Again ♥
          </button>
        )}
      </div>
    </footer>
  );
};

export const PhotoLightbox: React.FC<{
  item: LightboxItem | null;
  onClose: () => void;
}> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1e1019]/82 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close photo"
        className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>
      <div
        className="bg-white p-3 pb-5 sm:p-4 sm:pb-6 rounded-[6px] max-w-xl w-full max-h-[88vh] flex flex-col items-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.caption}
          referrerPolicy="no-referrer"
          className="w-full max-h-[70vh] object-contain rounded-[3px] bg-[#fdf3f7]"
        />
        <div className="mt-3 text-center">
          <p className="font-hand text-2xl text-[#3c2230]">{item.caption}</p>
          {item.date && (
            <p className="text-xs uppercase tracking-[0.14em] text-[#9b6a80] mt-0.5 tabular-nums">
              {item.date}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LightboxItem, MEDIA, PageNumber } from './types';
import {
  FloatingAmbient,
  PageBottomNav,
  PageTopBar,
  PhotoLightbox,
} from './components/RomanticDecor';
import { Page1Welcome } from './components/Page1Welcome';
import { Page2Message } from './components/Page2Message';
import { Page3Journey } from './components/Page3Journey';
import { Page4Promise } from './components/Page4Promise';
import { Page5ScratchCard } from './components/Page5ScratchCard';
import { Page6Promises } from './components/Page6Promises';
import { Page7NewYear } from './components/Page7NewYear';

export interface GlobalSongController {
  isPlaying: boolean;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  error: string;
  togglePlay: () => void;
  playAgain: () => void;
  pause: () => void;
  seek: (time: number) => void;
  toggleMute: () => void;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageNumber>(1);
  const [unlocked, setUnlocked] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  // Guard against accidental double-click navigation skipping pages
  const navLockRef = useRef(false);
  const isFirstMountRef = useRef(true);

  // Single persistent global background song instance (never unmounts on page changes)
  const songRef = useRef<HTMLAudioElement | null>(null);
  const [songHasStarted, setSongHasStarted] = useState(false);
  const [songPlaying, setSongPlaying] = useState(false);
  const [songMuted, setSongMuted] = useState(false);
  const [songTime, setSongTime] = useState(0);
  const [songDuration, setSongDuration] = useState(0);
  const [songError, setSongError] = useState('');

  // Optional callback so starting the global song can pause Page 2's voice note if active
  const pauseVoiceNoteRef = useRef<(() => void) | null>(null);

  const registerVoicePauser = useCallback((fn: (() => void) | null) => {
    pauseVoiceNoteRef.current = fn;
  }, []);

  const pauseSong = useCallback(() => {
    const s = songRef.current;
    if (s && !s.paused) {
      s.pause();
    }
    setSongPlaying(false);
  }, []);

  const toggleSong = useCallback(() => {
    const s = songRef.current;
    if (!s) return;
    setSongError('');
    if (s.paused) {
      // Ensure Page 2 voice note pauses immediately if it was playing
      pauseVoiceNoteRef.current?.();
      s.play()
        .then(() => {
          setSongHasStarted(true);
          setSongPlaying(true);
        })
        .catch(() => setSongError('Tap play again to start the song.'));
    } else {
      s.pause();
      setSongPlaying(false);
    }
  }, []);

  const playSongAgain = useCallback(() => {
    const s = songRef.current;
    if (!s) return;
    setSongError('');
    pauseVoiceNoteRef.current?.();
    s.currentTime = 0;
    setSongTime(0);
    s.play()
      .then(() => {
        setSongHasStarted(true);
        setSongPlaying(true);
      })
      .catch(() => setSongError('Tap play again to restart the song.'));
  }, []);

  const seekSong = useCallback((time: number) => {
    const s = songRef.current;
    if (!s || !Number.isFinite(time)) return;
    s.currentTime = time;
    setSongTime(time);
  }, []);

  const toggleMuteSong = useCallback(() => {
    const s = songRef.current;
    if (!s) return;
    const next = !s.muted;
    s.muted = next;
    setSongMuted(next);
  }, []);

  const songController: GlobalSongController = {
    isPlaying: songPlaying,
    isMuted: songMuted,
    currentTime: songTime,
    duration: songDuration,
    error: songError,
    togglePlay: toggleSong,
    playAgain: playSongAgain,
    pause: pauseSong,
    seek: seekSong,
    toggleMute: toggleMuteSong,
  };

  // Smoothly scroll to the very top whenever the active page changes
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });

    // Safety guarantee in case a mobile browser stops smooth scrolling early
    const settleTimer = window.setTimeout(() => {
      if (window.scrollY > 2) {
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
    }, 650);

    return () => window.clearTimeout(settleTimer);
  }, [currentPage]);

  const navigateTo = useCallback(
    (target: PageNumber) => {
      if (navLockRef.current) return;
      if (!unlocked && target > 1) return;
      if (target === currentPage) {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        return;
      }

      navLockRef.current = true;
      setLightboxItem(null);
      setCurrentPage(target);

      window.setTimeout(() => {
        navLockRef.current = false;
      }, 420);
    },
    [currentPage, unlocked],
  );

  const isDarkPage = currentPage === 6 || currentPage === 7;

  const wrapperClass =
    currentPage === 6
      ? 'min-h-screen flex flex-col bg-gradient-to-b from-[#170e22] via-[#261433] to-[#1a1024]'
      : currentPage === 7
      ? 'min-h-screen flex flex-col bg-gradient-to-b from-[#160b20] via-[#29112b] to-[#190c20]'
      : 'min-h-screen flex flex-col paper-dots';

  return (
    <div className={wrapperClass}>
      {/* Single global background song audio element — persists across ALL 7 pages */}
      <audio
        ref={songRef}
        src={MEDIA.backgroundSong}
        preload="metadata"
        loop
        onLoadedMetadata={(e) => setSongDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setSongTime(e.currentTarget.currentTime)}
        onPlay={() => {
          pauseVoiceNoteRef.current?.();
          setSongHasStarted(true);
          setSongPlaying(true);
        }}
        onPause={() => setSongPlaying(false)}
        onEnded={() => setSongPlaying(false)}
        onVolumeChange={(e) => setSongMuted(e.currentTarget.muted)}
      />

      <FloatingAmbient
        variant={
          currentPage === 6
            ? 'twilight'
            : currentPage === 7
            ? 'celebration'
            : 'light'
        }
      />

      <PageTopBar
        currentPage={currentPage}
        unlocked={unlocked}
        onNavigate={navigateTo}
        dark={isDarkPage}
      />

      <main className="flex-1 w-full relative z-10">
        {currentPage === 1 && (
          <Page1Welcome
            unlocked={unlocked}
            onUnlock={() => setUnlocked(true)}
            onOpenSurprise={() => navigateTo(2)}
            onZoomPhoto={setLightboxItem}
          />
        )}

        {currentPage === 2 && (
          <Page2Message
            onZoomPhoto={setLightboxItem}
            song={songController}
            registerVoicePauser={registerVoicePauser}
          />
        )}

        {currentPage === 3 && <Page3Journey onZoomPhoto={setLightboxItem} />}

        {currentPage === 4 && <Page4Promise />}

        {currentPage === 5 && <Page5ScratchCard />}

        {currentPage === 6 && <Page6Promises />}

        {currentPage === 7 && <Page7NewYear />}
      </main>

      {/* Bottom Back / Next controls on Pages 2–7 (Page 1 advances via its own Open Your Surprise ♥ button) */}
      {currentPage > 1 && (
        <PageBottomNav
          currentPage={currentPage}
          onNavigate={navigateTo}
          dark={isDarkPage}
          nextLabel={currentPage === 6 ? 'New Year 2027 🎆' : 'Next'}
        />
      )}

      {/* Persistent floating music control — visible on all 7 pages after song is started */}
      {songHasStarted && (
        <aside
          aria-label="Background music player"
          className={`fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full px-2 py-1.5 backdrop-blur-md border shadow-lg transition-colors duration-300 ${
            isDarkPage
              ? 'bg-[#21122e]/88 border-[#f3dfad]/35 text-[#fdf6f9]'
              : 'bg-white/92 border-[#e9cbd8] text-[#3c2230]'
          }`}
        >
          <span
            aria-hidden="true"
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              isDarkPage ? 'bg-white/10 text-[#f3dfad]' : 'bg-[#fceaf1] text-[#c94c76]'
            }`}
          >
            <Music2
              className={`w-3.5 h-3.5 ${songPlaying && !songMuted ? 'animate-pulse' : ''}`}
            />
          </span>

          <button
            type="button"
            onClick={toggleSong}
            aria-label={songPlaying ? 'Pause background song' : 'Play background song'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              isDarkPage
                ? 'bg-[#f3dfad] text-[#24132a] hover:bg-[#faebc5]'
                : 'bg-[#c94c76] text-white hover:bg-[#b13d64]'
            }`}
          >
            {songPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleMuteSong}
            aria-label={songMuted ? 'Unmute background song' : 'Mute background song'}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              isDarkPage
                ? 'hover:bg-white/15 text-[#f6e6ee]'
                : 'hover:bg-[#fceaf1] text-[#6d3d54]'
            }`}
          >
            {songMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        </aside>
      )}

      <PhotoLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}

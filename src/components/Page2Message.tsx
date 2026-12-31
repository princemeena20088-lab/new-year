import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  Music2,
  Pause,
  Play,
  RotateCcw,
} from 'lucide-react';
import { LightboxItem, MEDIA } from '../types';
import type { GlobalSongController } from '../App';
import {
  PolaroidFrame,
  RibbonBow,
} from './RomanticDecor';
import { MysteryCardData, MysteryCardsDeck } from './MysteryCardsDeck';

interface Page2MessageProps {
  onZoomPhoto: (item: LightboxItem) => void;
  song: GlobalSongController;
  registerVoicePauser: (fn: (() => void) | null) => void;
}

const MYSTERY_CARDS: MysteryCardData[] = [
  {
    id: 1,
    question: 'What is the name of the girl who stole my heart?',
    acceptedAnswers: ['ishika'],
    hint: 'Hint: You are reading this right now…',
    answerLabel: 'Ishika',
    revealMessage:
      'If I had to choose my favourite notification, it would always be your name popping up on my screen. 🥹♥️',
  },
  {
    id: 2,
    question: 'On which date did we first start talking in DMs?',
    acceptedAnswers: [
      '15 september',
      '15 sep',
      '15th september',
      'september 15',
      '15 september 2026',
      '15/09',
      '15/9',
    ],
    hint: 'Hint: Day and month in September…',
    answerLabel: '15 September',
    revealMessage:
      'Who knew that one little conversation would become such a special part of my life? 🫠♥️',
  },
  {
    id: 3,
    question: 'On which date did we share our first lip kiss?',
    acceptedAnswers: [
      '16 december',
      '16 dec',
      '16th december',
      'december 16',
      '16 december 2026',
      '16/12',
    ],
    hint: 'Hint: Day and month in December…',
    answerLabel: '16 December',
    revealMessage:
      '28 October — Our first cheek kiss. 16 December — Our first lip kiss. Two little dates, so many feelings. 🥺💋',
  },
  {
    id: 4,
    question: 'What is the one word we chose as our special password?',
    acceptedAnswers: ['iloveyou', 'i love you'],
    hint: 'Hint: The word that unlocked this website…',
    answerLabel: 'ILOVEYOU',
    revealMessage:
      "I don't know exactly what every tomorrow holds, but I hope we keep choosing each other, growing together and making beautiful memories. 🧸♥️",
  },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const Page2Message: React.FC<Page2MessageProps> = ({
  onZoomPhoto,
  song,
  registerVoicePauser,
}) => {
  // Audio ref strictly for the voice note (the background song lives globally in App.tsx)
  const voiceRef = useRef<HTMLAudioElement | null>(null);

  // Voice note state
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceTime, setVoiceTime] = useState(0);
  const [voiceDuration, setVoiceDuration] = useState(0);
  const [voiceError, setVoiceError] = useState('');

  // Register voice-note pauser with global song controller & pause only the voice note on unmount
  useEffect(() => {
    const pauseVoice = () => {
      const v = voiceRef.current;
      if (v && !v.paused) {
        v.pause();
      }
      setVoicePlaying(false);
    };
    registerVoicePauser(pauseVoice);
    return () => {
      registerVoicePauser(null);
      pauseVoice();
    };
  }, [registerVoicePauser]);

  // Mutual exclusion: Voice note play pauses the global background song immediately
  const toggleVoice = () => {
    const v = voiceRef.current;
    if (!v) return;
    setVoiceError('');
    if (v.paused) {
      song.pause();
      v.play()
        .then(() => setVoicePlaying(true))
        .catch(() => setVoiceError('Tap play again to listen to the voice note.'));
    } else {
      v.pause();
      setVoicePlaying(false);
    }
  };

  // Mutual exclusion: Global background song play pauses voice note immediately
  const toggleSong = () => {
    song.togglePlay();
  };

  const playSongAgain = () => {
    song.playAgain();
  };

  const handleVoiceSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (voiceRef.current) {
      voiceRef.current.currentTime = val;
      setVoiceTime(val);
    }
  };

  const handleSongSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    song.seek(Number(e.target.value));
  };

  const songPlaying = song.isPlaying;
  const songTime = song.currentTime;
  const songDuration = song.duration;
  const songError = song.error;

  const waveHeights = [35, 62, 48, 88, 70, 42, 95, 66, 52, 84, 58, 40, 74, 50, 90, 60];

  return (
    <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-10 animate-page-enter">

      {/* Voice note audio element (global background song is mounted once in App.tsx) */}
      <audio
        ref={voiceRef}
        src={MEDIA.voiceNote}
        preload="metadata"
        onLoadedMetadata={(e) => setVoiceDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setVoiceTime(e.currentTarget.currentTime)}
        onPlay={() => {
          song.pause();
          setVoicePlaying(true);
        }}
        onPause={() => setVoicePlaying(false)}
        onEnded={() => {
          // Do NOT automatically restart the background song
          setVoicePlaying(false);
        }}
      />

      {/* Page Heading */}
      <section className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <div className="flex justify-center mb-3">
          <RibbonBow className="w-14 h-8" color="#c8a258" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b657c] font-medium mb-2">
          Chapter Two · Voice & Secrets
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#3c2230] leading-tight text-balance">
          A Little Message Just For You 🥺🎀
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#6f4c5e]">
          Put your earphones in, press play when you are ready, and unlock our four little secrets below.
        </p>
      </section>

      {/* Two uploaded photographs: 4.jpg and 5.jpg */}
      <section
        aria-label="Two special photos"
        className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto mb-12 sm:mb-14"
      >
        <div className="max-w-[300px] w-full mx-auto">
          <PolaroidFrame
            src={MEDIA.photo4}
            alt="Priyansh kneeling and holding Ishika's hand outside McDonald's"
            caption="Still choosing you"
            backNote="Even in the middle of nowhere, I would still get down on one knee just to make you smile. ♥"
            tilt="sm:-rotate-2 rotate-[-1deg]"
            tapePosition="top"
            onZoom={onZoomPhoto}
          />
        </div>
        <div className="max-w-[300px] w-full mx-auto">
          <PolaroidFrame
            src={MEDIA.photo5}
            alt="Warm tight hug between Priyansh and Ishika"
            caption="Never letting go"
            backNote="Home is literally just your arms wrapped around me. 🧸"
            tilt="sm:rotate-2 rotate-[1deg]"
            tapePosition="corners"
            onZoom={onZoomPhoto}
          />
        </div>
      </section>

      {/* Quiet listening tip */}
      <p className="text-center text-xs sm:text-sm text-[#7d5368] mb-5 max-w-xl mx-auto">
        Tip: Start our song first, then read Our Journey with it playing softly across every page. ♪
      </p>

      {/* Two Separate Audio Players */}
      <section
        aria-label="Audio messages"
        className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-14"
      >
        {/* Voice Note Player */}
        <div className="bg-white/95 rounded-2xl border border-[#f0d2df] p-6 shadow-[0_12px_30px_-12px_rgba(92,36,59,0.14)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#fceaf1] text-[#c94c76] flex items-center justify-center shrink-0">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#3c2230] leading-none">
                    My Voice Note
                  </h2>
                  <p className="text-xs text-[#8e6377] mt-1">
                    Earphones recommended · Listen softly
                  </p>
                </div>
              </div>
              <span className="text-xs text-[#9b657c] tabular-nums">
                {formatTime(voiceTime)} / {formatTime(voiceDuration)}
              </span>
            </div>

            {/* Animated sound-wave visual */}
            <div
              className="h-14 px-3 rounded-xl bg-[#fff5f8] border border-[#f5dae5] flex items-center justify-between gap-1 mb-4"
              aria-hidden="true"
            >
              {waveHeights.map((h, idx) => (
                <span
                  key={idx}
                  className={`flex-1 max-w-[6px] rounded-full transition-all duration-200 ${
                    voicePlaying ? 'bg-[#c94c76] animate-wave-bar' : 'bg-[#e3b5c7]'
                  }`}
                  style={{
                    height: `${h}%`,
                    animationDelay: `${(idx % 6) * 0.11}s`,
                  }}
                />
              ))}
            </div>

            {/* Progress bar */}
            <input
              type="range"
              min={0}
              max={voiceDuration || 100}
              step={0.1}
              value={voiceTime}
              onChange={handleVoiceSeek}
              aria-label="Voice note progress"
              className="w-full accent-[#c94c76] cursor-pointer h-1.5 rounded-lg bg-[#f3dbe5]"
            />
          </div>

          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={toggleVoice}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#c94c76] hover:bg-[#b13d64] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
            >
              {voicePlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause Voice Note
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 ml-0.5" />
                  Play Voice Note
                </>
              )}
            </button>
            <span className="text-[11px] text-[#9b657c]">
              Pauses song automatically
            </span>
          </div>

          {voiceError && <p className="mt-2 text-xs text-[#b02d56]">{voiceError}</p>}
        </div>

        {/* Background Song Player */}
        <div className="bg-[#faf6fd] rounded-2xl border border-[#e3d7f2] p-6 shadow-[0_12px_30px_-12px_rgba(74,48,104,0.14)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full bg-[#efe7fb] text-[#7a549c] flex items-center justify-center shrink-0">
                  <Music2 className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold text-[#3c2230] leading-none">
                    Our Song
                  </h2>
                  <p className="text-xs text-[#7a618c] mt-1">
                    Plays separately from the voice note
                  </p>
                </div>
              </div>
              <span className="text-xs text-[#7a618c] tabular-nums">
                {formatTime(songTime)} / {formatTime(songDuration)}
              </span>
            </div>

            <div className="h-14 px-4 rounded-xl bg-white/80 border border-[#e6dbf3] flex items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex w-8 h-8 rounded-full items-center justify-center text-sm ${
                    songPlaying
                      ? 'bg-[#efe7fb] text-[#7a549c] animate-spin'
                      : 'bg-[#f4effa] text-[#9e84b4]'
                  }`}
                  style={{ animationDuration: '5s' }}
                  aria-hidden="true"
                >
                  ♪
                </span>
                <div className="text-sm text-[#4e345f]">
                  {songPlaying ? 'Playing softly for you…' : 'Press play whenever you like'}
                </div>
              </div>
            </div>

            <input
              type="range"
              min={0}
              max={songDuration || 100}
              step={0.1}
              value={songTime}
              onChange={handleSongSeek}
              aria-label="Song progress"
              className="w-full accent-[#7a549c] cursor-pointer h-1.5 rounded-lg bg-[#e5daf3]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={toggleSong}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7a549c] hover:bg-[#654185] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
            >
              {songPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause Song
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 ml-0.5" />
                  Play Song
                </>
              )}
            </button>

            <button
              type="button"
              onClick={playSongAgain}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white hover:bg-[#f2eafb] text-[#5e3e7a] border border-[#dacbf0] text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Play Song Again
            </button>
          </div>

          {songError && <p className="mt-2 text-xs text-[#b02d56]">{songError}</p>}
        </div>
      </section>

      {/* Four Interactive Mystery Cards — Redesigned 3D Keepsake Deck */}
      <MysteryCardsDeck cards={MYSTERY_CARDS} />
    </div>
  );
};

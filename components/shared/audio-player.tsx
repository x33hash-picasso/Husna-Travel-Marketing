'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, Music } from 'lucide-react';

interface AudioPlayerProps {
  locale?: string;
  variant?: 'floating' | 'navbar';
}

export default function AudioPlayer({ locale = 'en', variant = 'floating' }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    // Sync muted state with audio element
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((err) => {
          console.error('Audio play error:', err);
        });
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!audioRef.current) return;

    const newMuteState = !isMuted;
    setIsMuted(newMuteState);
    audioRef.current.muted = newMuteState;

    // If unmuting while paused, also start playing
    if (!newMuteState && !isPlaying) {
      audioRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  if (variant === 'navbar') {
    return (
      <div className="relative flex items-center">
        <audio ref={audioRef} src="/takbeer.mp3" loop preload="auto" />
        <button
          onClick={togglePlay}
          title={
            isPlaying
              ? isMuted
                ? locale === 'ur'
                  ? 'آواز آن کریں'
                  : 'Unmute Takbeer'
                : locale === 'ur'
                ? 'تکبیرات بند کریں'
                : 'Mute Takbeer'
              : locale === 'ur'
              ? 'تکبیرات چلائیں'
              : 'Play Takbeer'
          }
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 border cursor-pointer ${
            isPlaying && !isMuted
              ? 'bg-emerald-medium/10 text-emerald-medium border-emerald-medium/40 shadow-sm'
              : 'bg-secondary-bg text-text-secondary border-gray-300 hover:border-emerald-medium hover:text-emerald-medium'
          }`}
        >
          <div className="relative flex items-center justify-center">
            {isPlaying && !isMuted ? (
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
            ) : (
              <Music className="w-3.5 h-3.5" />
            )}
          </div>

          <span className="font-serif">
            {locale === 'ur' ? 'تکبیرات' : 'Takbeer'}
          </span>

          <span
            onClick={toggleMute}
            className="p-0.5 hover:bg-emerald-medium/20 rounded-full transition-colors cursor-pointer"
          >
            {isMuted || !isPlaying ? (
              <VolumeX className="w-3.5 h-3.5 text-gray-500 hover:text-emerald-medium" />
            ) : (
              <Volume2 className="w-3.5 h-3.5 text-emerald-medium animate-pulse" />
            )}
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2 bg-primary-bg/95 backdrop-blur-md border-2 border-gold-medium/60 shadow-xl rounded-full p-2 pr-4 transition-all duration-300 hover:scale-105 group">
      <audio ref={audioRef} src="/takbeer.mp3" loop preload="auto" />

      {/* Main Play/Pause Circle Button */}
      <button
        onClick={togglePlay}
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white transition-transform duration-300 shadow-md cursor-pointer ${
          isPlaying && !isMuted
            ? 'bg-emerald-medium hover:bg-emerald-dark'
            : 'bg-gold-dark hover:bg-gold-medium'
        }`}
        aria-label={isPlaying ? 'Pause Takbeer' : 'Play Takbeer'}
      >
        {isPlaying ? (
          <Pause className="w-5 h-5 fill-current" />
        ) : (
          <Play className="w-5 h-5 fill-current ml-0.5" />
        )}
      </button>

      {/* Audio Info & Animated Equalizer */}
      <div className="flex flex-col cursor-pointer" onClick={togglePlay}>
        <div className="flex items-center gap-2">
          <span className="font-serif font-bold text-xs text-emerald-dark tracking-wide">
            {locale === 'ur' ? 'تکبیرات عید' : 'Takbeer Eid'}
          </span>
          {isPlaying && !isMuted && (
            <div className="flex items-end gap-[2px] h-3">
              <span className="w-0.5 bg-emerald-medium rounded-full animate-[bounce_1s_infinite_100ms] h-full" />
              <span className="w-0.5 bg-emerald-medium rounded-full animate-[bounce_1s_infinite_300ms] h-2/3" />
              <span className="w-0.5 bg-emerald-medium rounded-full animate-[bounce_1s_infinite_200ms] h-4/5" />
            </div>
          )}
        </div>
        <span className="text-[10px] text-text-secondary font-sans">
          {isPlaying
            ? isMuted
              ? locale === 'ur'
                ? 'خاموش (Muted)'
                : 'Muted'
              : locale === 'ur'
              ? 'چل رہا ہے...'
              : 'Playing Audio'
            : locale === 'ur'
            ? 'سننے کے لیے کلک کریں'
            : 'Click to Listen'}
        </span>
      </div>

      {/* Separate Mute / Unmute Quick Toggle Button */}
      <button
        onClick={toggleMute}
        className={`ml-1 p-2 rounded-full transition-colors cursor-pointer ${
          isMuted
            ? 'bg-red-50 text-red-500 hover:bg-red-100'
            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
        }`}
        title={
          isMuted
            ? locale === 'ur'
              ? 'آواز آن کریں (Unmute)'
              : 'Unmute'
            : locale === 'ur'
            ? 'آواز بند کریں (Mute)'
            : 'Mute'
        }
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
      </button>
    </div>
  );
}

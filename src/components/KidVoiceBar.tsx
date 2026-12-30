import {Pause, Play, Volume2} from 'lucide-react';
import React, {useId} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {
  cycleSpeechRate,
  isAppMuted,
  isSpeechActiveFor,
  playChime,
  speakText,
  type SpeechRate,
} from '../lib/audio';
import {dispatchGlobalToast} from '../lib/displayTitle';
import type {AppLang} from '../types/curriculum';

export interface KidVoiceBarProps {
  text?: string;
  items?: string[];
  lang?: AppLang;
  sourceId?: string;
  secondarySourceId?: string;
  labelTe?: string;
  labelEn?: string;
  onToast?: (msg: string) => void;
}

const SPEED_META: Record<
  SpeechRate,
  {labelTe: string; labelEn: string; toastTe: string; toastEn: string; className: string}
> = {
  0.5: {
    labelTe: '🐢 నెమ్మది',
    labelEn: '🐢 Slow',
    toastTe: '🐢 నెమ్మదిగా చదువుతాను!',
    toastEn: '🐢 Reading slowly!',
    className: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] hover:bg-[#dceeff]',
  },
  1: {
    labelTe: '▶ సాధారణం',
    labelEn: '▶ Normal',
    toastTe: '▶ సాధారణ వేగంతో చదువుతాను!',
    toastEn: '▶ Reading at normal pace!',
    className: 'border-[#f0c64d] bg-[#fff9e6] text-[#5c3e00] hover:bg-[#fff0c2]',
  },
  1.5: {
    labelTe: '🐇 వేగం',
    labelEn: '🐇 Fast',
    toastTe: '🐇 కొంచెం వేగంగా చదువుతాను!',
    toastEn: '🐇 Reading a bit faster!',
    className: 'border-[#b9dfc6] bg-[#eefaf2] text-[#145a32] hover:bg-[#ddf3e5]',
  },
};

export const KidVoiceBar: React.FC<KidVoiceBarProps> = ({
  text,
  items,
  lang = 'te-IN',
  sourceId: propSourceId,
  labelTe,
  labelEn,
  onToast,
}) => {
  const autoId = useId();
  const sourceId = propSourceId ?? autoId;
  const speech = useSpeechState();
  const notify = onToast ?? dispatchGlobalToast;

  const isTe = lang.startsWith('te');
  const joinedText = (text ?? (items ? items.filter(Boolean).join('. ') : '')).trim();
  const isActive = isSpeechActiveFor(speech, sourceId, joinedText, lang);
  const isPlaying = isActive && speech.status === 'playing';
  const isPaused = isActive && speech.status === 'paused';

  const speed = SPEED_META[speech.rate] ?? SPEED_META[1];
  const buttonLabel = isTe ? labelTe : labelEn;

  const handlePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isAppMuted()) {
      notify(
        isTe
          ? '🔇 పైనున్న స్పీకర్ బటన్ ఆన్ చేయండి!'
          : '🔇 Turn on the speaker button at the top!',
      );
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('dmb-sound-muted'));
      }
      return;
    }
    if (!joinedText) return;
    playChime('tap');
    speakText(joinedText, lang, notify, {
      sourceId,
      toggle: true,
      items,
    });
  };

  const handleCycleSpeed = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = cycleSpeechRate();
    playChime('tap');
    const nextMeta = SPEED_META[next] ?? SPEED_META[1];
    notify(isTe ? nextMeta.toastTe : nextMeta.toastEn);
  };

  const speakerBg = isPlaying
    ? 'bg-[#c97a16] ring-2 ring-[#f0c64d]'
    : isPaused
      ? 'bg-[#2466a8] ring-2 ring-[#9ec8eb]'
      : 'bg-[#1b7a45] hover:bg-[#156337]';

  return (
    <div className="inline-flex shrink-0 flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={handlePlay}
        aria-label={
          isPlaying
            ? isTe
              ? 'పాజ్ చేయి'
              : 'Pause reading'
            : isPaused
              ? isTe
                ? 'కొనసాగించు'
                : 'Resume reading'
              : isTe
                ? labelTe ?? 'వినండి'
                : labelEn ?? 'Listen'
        }
        aria-pressed={isActive}
        className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full text-white shadow-[0_2px_0_rgba(0,0,0,0.18)] active:translate-y-0.5 active:shadow-none transition cursor-pointer ${
          buttonLabel ? 'px-3 text-xs font-extrabold' : 'w-10'
        } ${speakerBg}`}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 shrink-0 fill-current" />
        ) : isPaused ? (
          <Play className="h-4 w-4 shrink-0 fill-current ml-0.5" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" />
        )}
        {buttonLabel && (
          <span>
            {isPlaying
              ? isTe
                ? 'పాజ్'
                : 'Pause'
              : isPaused
                ? isTe
                  ? 'కొనసాగించు'
                  : 'Resume'
                : buttonLabel}
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={handleCycleSpeed}
        aria-label={isTe ? `చదివే వేగం: ${speed.labelTe}` : `Reading speed: ${speed.labelEn}`}
        title={isTe ? 'వేగం మార్చడానికి నొక్కండి' : 'Tap to change reading speed'}
        className={`inline-flex h-10 items-center justify-center rounded-full border-2 px-2.5 text-[11px] font-extrabold active:scale-95 transition whitespace-nowrap shadow-[0_2px_0_rgba(0,0,0,0.06)] cursor-pointer ${speed.className}`}
      >
        {isTe ? speed.labelTe : speed.labelEn}
      </button>
    </div>
  );
};

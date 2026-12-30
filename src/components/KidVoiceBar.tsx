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
import {extractSpeechItems, extractSpeechText, hasBilingualContent} from '../lib/bilingualText';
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
  secondarySourceId,
  labelTe,
  labelEn,
  onToast,
}) => {
  const autoId = useId();
  const sourceId = propSourceId ?? autoId;
  const enSourceId = secondarySourceId ?? `${sourceId}-en`;
  const speech = useSpeechState();
  const notify = onToast ?? dispatchGlobalToast;

  const isTe = lang.startsWith('te');
  const joinedText = (text ?? (items ? items.filter(Boolean).join('. ') : '')).trim();
  const isBilingual = hasBilingualContent(text, items);

  const teItems = items ? extractSpeechItems(items, 'te-IN') : undefined;
  const enItems = items ? extractSpeechItems(items, 'en-IN') : undefined;
  const teText = isBilingual ? extractSpeechText(joinedText, 'te-IN') : joinedText;
  const enText = isBilingual ? extractSpeechText(joinedText, 'en-IN') : joinedText;

  const isTeActive = isSpeechActiveFor(speech, sourceId, teText, 'te-IN');
  const isTePlaying = isTeActive && speech.status === 'playing';
  const isTePaused = isTeActive && speech.status === 'paused';

  const isEnActive = isSpeechActiveFor(speech, enSourceId, enText, 'en-IN');
  const isEnPlaying = isEnActive && speech.status === 'playing';
  const isEnPaused = isEnActive && speech.status === 'paused';

  const isSingleActive = isSpeechActiveFor(speech, sourceId, joinedText, lang);
  const isSinglePlaying = isSingleActive && speech.status === 'playing';
  const isSinglePaused = isSingleActive && speech.status === 'paused';

  const speed = SPEED_META[speech.rate] ?? SPEED_META[1];
  const buttonLabel = isTe ? labelTe : labelEn;

  const guardMuted = (): boolean => {
    if (isAppMuted()) {
      notify(
        isTe
          ? '🔇 పైనున్న స్పీకర్ బటన్ ఆన్ చేయండి!'
          : '🔇 Turn on the speaker button at the top!',
      );
      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('dmb-sound-muted'));
      }
      return true;
    }
    return false;
  };

  const handlePlay = (e: React.MouseEvent, targetLang: AppLang, useStrict = false) => {
    e.stopPropagation();
    if (guardMuted()) return;

    if (useStrict && isBilingual) {
      const payloadText = targetLang === 'te-IN' ? teText : enText;
      const payloadItems = targetLang === 'te-IN' ? teItems : enItems;
      const payloadSource = targetLang === 'te-IN' ? sourceId : enSourceId;
      if (!payloadText) return;
      playChime('tap');
      speakText(payloadText, targetLang, notify, {
        sourceId: payloadSource,
        toggle: true,
        items: payloadItems,
        strictLang: true,
      });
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

  const speedChip = (
    <button
      type="button"
      onClick={handleCycleSpeed}
      aria-label={isTe ? `చదివే వేగం: ${speed.labelTe}` : `Reading speed: ${speed.labelEn}`}
      title={isTe ? 'వేగం మార్చడానికి నొక్కండి' : 'Tap to change reading speed'}
      className={`inline-flex h-10 items-center justify-center rounded-full border-2 px-2.5 text-[11px] font-extrabold active:scale-95 transition whitespace-nowrap shadow-[0_2px_0_rgba(0,0,0,0.06)] cursor-pointer ${speed.className}`}
    >
      {isTe ? speed.labelTe : speed.labelEn}
    </button>
  );

  if (isBilingual) {
    const teBg = isTePlaying
      ? 'bg-[#c97a16] ring-2 ring-[#f0c64d]'
      : isTePaused
        ? 'bg-[#145a32] ring-2 ring-[#9be0b3]'
        : 'bg-[#1b7a45] hover:bg-[#156337]';
    const enBg = isEnPlaying
      ? 'bg-[#c97a16] ring-2 ring-[#f0c64d]'
      : isEnPaused
        ? 'bg-[#164473] ring-2 ring-[#9ec8eb]'
        : 'bg-[#2466a8] hover:bg-[#1c5289]';

    return (
      <div className="inline-flex shrink-0 flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={(e) => handlePlay(e, 'te-IN', true)}
          aria-label={isTePlaying ? 'తెలుగు పాజ్' : isTePaused ? 'తెలుగు కొనసాగించు' : 'తెలుగులో వినండి'}
          aria-pressed={isTeActive}
          title="తెలుగు వాయిస్‌లో వినండి"
          className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-extrabold text-white shadow-[0_2px_0_rgba(0,0,0,0.18)] active:translate-y-0.5 active:shadow-none transition cursor-pointer whitespace-nowrap ${teBg}`}
        >
          {isTePlaying ? (
            <Pause className="h-3.5 w-3.5 shrink-0 fill-current" />
          ) : isTePaused ? (
            <Play className="h-3.5 w-3.5 shrink-0 fill-current ml-0.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{isTePlaying ? 'పాజ్' : isTePaused ? 'కొనసాగించు' : 'తెలుగు'}</span>
        </button>

        <button
          type="button"
          onClick={(e) => handlePlay(e, 'en-IN', true)}
          aria-label={isEnPlaying ? 'Pause English' : isEnPaused ? 'Resume English' : 'Listen in English'}
          aria-pressed={isEnActive}
          title="Listen in English voice"
          className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-extrabold text-white shadow-[0_2px_0_rgba(0,0,0,0.18)] active:translate-y-0.5 active:shadow-none transition cursor-pointer whitespace-nowrap ${enBg}`}
        >
          {isEnPlaying ? (
            <Pause className="h-3.5 w-3.5 shrink-0 fill-current" />
          ) : isEnPaused ? (
            <Play className="h-3.5 w-3.5 shrink-0 fill-current ml-0.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{isEnPlaying ? 'Pause' : isEnPaused ? 'Resume' : 'EN'}</span>
        </button>

        {speedChip}
      </div>
    );
  }

  const speakerBg = isSinglePlaying
    ? 'bg-[#c97a16] ring-2 ring-[#f0c64d]'
    : isSinglePaused
      ? 'bg-[#2466a8] ring-2 ring-[#9ec8eb]'
      : 'bg-[#1b7a45] hover:bg-[#156337]';

  return (
    <div className="inline-flex shrink-0 flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={(e) => handlePlay(e, lang, false)}
        aria-label={
          isSinglePlaying
            ? isTe
              ? 'పాజ్ చేయి'
              : 'Pause reading'
            : isSinglePaused
              ? isTe
                ? 'కొనసాగించు'
                : 'Resume reading'
              : isTe
                ? labelTe ?? 'వినండి'
                : labelEn ?? 'Listen'
        }
        aria-pressed={isSingleActive}
        className={`inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full text-white shadow-[0_2px_0_rgba(0,0,0,0.18)] active:translate-y-0.5 active:shadow-none transition cursor-pointer ${
          buttonLabel ? 'px-3 text-xs font-extrabold' : 'w-10'
        } ${speakerBg}`}
      >
        {isSinglePlaying ? (
          <Pause className="h-4 w-4 shrink-0 fill-current" />
        ) : isSinglePaused ? (
          <Play className="h-4 w-4 shrink-0 fill-current ml-0.5" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" />
        )}
        {buttonLabel && (
          <span>
            {isSinglePlaying
              ? isTe
                ? 'పాజ్'
                : 'Pause'
              : isSinglePaused
                ? isTe
                  ? 'కొనసాగించు'
                  : 'Resume'
                : buttonLabel}
          </span>
        )}
      </button>

      {speedChip}
    </div>
  );
};

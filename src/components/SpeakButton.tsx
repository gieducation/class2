import {Pause, Play, Volume2} from 'lucide-react';
import React, {useId} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {
  cycleSpeechRate,
  isSpeechActiveFor,
  playChime,
  speakText,
  type SpeechRate,
} from '../lib/audio';
import {extractSpeechText, isBilingualText} from '../lib/bilingualText';

interface SpeakButtonProps {
  text: string;
  lang?: 'te-IN' | 'en-IN';
  onToast?: (msg: string) => void;
  label?: string;
  size?: 'sm' | 'md';
  /** Show a single compact tap-to-cycle speed button (0.5x / 1x / 1.5x) next to the speaker. */
  showSpeed?: boolean;
  /** Optional local MP3 URL for songs/pledges; falls back cleanly to speech synthesis if missing. */
  audioSrc?: string;
}

const SPEED_META: Record<
  SpeechRate,
  {label: string; title: string; toast: string; className: string}
> = {
  0.5: {
    label: '0.5x',
    title: 'వేగం: నెమ్మది (0.5x) — మార్చడానికి నొక్కండి',
    toast: '🐢 వేగం: 0.5x (చాలా నెమ్మది)',
    className: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] hover:bg-[#dceeff]',
  },
  1: {
    label: '1x',
    title: 'వేగం: సాధారణం (1x) — మార్చడానికి నొక్కండి',
    toast: '▶️ వేగం: 1x (పిల్లలకు అనుకూల సాధారణ వేగం)',
    className: 'border-[#b9dfc6] bg-[#f2fbf5] text-[#145a32] hover:bg-[#e1f4e7]',
  },
  1.5: {
    label: '1.5x',
    title: 'వేగం: వేగం (1.5x) — మార్చడానికి నొక్కండి',
    toast: '🐇 వేగం: 1.5x (కొంచెం వేగం)',
    className: 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900] hover:bg-[#ffefc2]',
  },
};

export const SpeakButton: React.FC<SpeakButtonProps> = ({
  text,
  lang = 'te-IN',
  onToast,
  label,
  size = 'md',
  showSpeed = true,
  audioSrc,
}) => {
  const sourceId = useId();
  const enSourceId = `${sourceId}-en`;
  const speech = useSpeechState();
  const cleanText = text.trim();
  const isBilingual = !audioSrc && isBilingualText(cleanText);

  const isActive = isSpeechActiveFor(speech, sourceId, cleanText, lang);
  const isPlaying = isActive && speech.status === 'playing';
  const isPaused = isActive && speech.status === 'paused';

  const teText = isBilingual ? extractSpeechText(cleanText, 'te-IN') : cleanText;
  const enText = isBilingual ? extractSpeechText(cleanText, 'en-IN') : cleanText;
  const isTeActive = isSpeechActiveFor(speech, sourceId, teText, 'te-IN');
  const isTePlaying = isTeActive && speech.status === 'playing';
  const isTePaused = isTeActive && speech.status === 'paused';
  const isEnActive = isSpeechActiveFor(speech, enSourceId, enText, 'en-IN');
  const isEnPlaying = isEnActive && speech.status === 'playing';
  const isEnPaused = isEnActive && speech.status === 'paused';

  const speedMeta = SPEED_META[speech.rate] ?? SPEED_META[1];
  const shouldShowSpeed = Boolean(label) || showSpeed;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    // 1st tap: Play | 2nd tap: Pause | 3rd tap: Resume / Repeat
    speakText(text, lang, onToast, {sourceId, toggle: true, audioSrc});
  };

  const handleBilingualClick = (e: React.MouseEvent, targetLang: 'te-IN' | 'en-IN') => {
    e.stopPropagation();
    const targetText = targetLang === 'te-IN' ? teText : enText;
    const targetId = targetLang === 'te-IN' ? sourceId : enSourceId;
    if (!targetText) return;
    playChime('tap');
    speakText(targetText, targetLang, onToast, {
      sourceId: targetId,
      toggle: true,
      strictLang: true,
    });
  };

  const handleSpeedCycle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const next = cycleSpeechRate();
    playChime('tap');
    onToast?.((SPEED_META[next] ?? SPEED_META[1]).toast);
  };

  const speedButton = shouldShowSpeed ? (
    <button
      type="button"
      onClick={handleSpeedCycle}
      aria-label={`స్పీడ్ ${speedMeta.label} — మార్చడానికి నొక్కండి`}
      title={speedMeta.title}
      className={`inline-flex items-center justify-center rounded-xl border font-extrabold tabular-nums active:scale-95 transition whitespace-nowrap shrink-0 cursor-pointer ${
        label || size === 'md' ? 'min-h-[44px] px-2.5 text-xs' : 'min-h-[40px] px-2 text-[11px]'
      } ${speedMeta.className}`}
    >
      {speedMeta.label}
    </button>
  ) : null;

  if (isBilingual) {
    const pillPad = size === 'sm' ? 'h-9 px-2.5 text-[11px]' : 'h-10 px-3 text-xs';
    return (
      <div className="inline-flex flex-wrap items-center gap-1.5 shrink-0">
        {speedButton}
        <button
          type="button"
          onClick={(e) => handleBilingualClick(e, 'te-IN')}
          aria-label={isTePlaying ? 'తెలుగు పాజ్' : isTePaused ? 'తెలుగు కొనసాగించు' : 'తెలుగులో వినండి'}
          aria-pressed={isTeActive}
          title="తెలుగు వాయిస్‌లో వినండి"
          className={`inline-flex items-center gap-1 rounded-full border font-extrabold active:scale-95 transition whitespace-nowrap shrink-0 cursor-pointer ${pillPad} ${
            isTePlaying
              ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
              : isTePaused
                ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
                : 'bg-[#e6f4ea] border-[#7ec296] text-[#145a32] hover:bg-[#d4eedc]'
          }`}
        >
          {isTePlaying ? (
            <Pause className="h-3.5 w-3.5 shrink-0 fill-current" />
          ) : isTePaused ? (
            <Play className="h-3.5 w-3.5 shrink-0 fill-current ml-0.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{isTePlaying ? 'పాజ్' : isTePaused ? 'కొనసాగు' : 'తెలుగు'}</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleBilingualClick(e, 'en-IN')}
          aria-label={isEnPlaying ? 'Pause English' : isEnPaused ? 'Resume English' : 'Listen in English'}
          aria-pressed={isEnActive}
          title="Listen in English voice"
          className={`inline-flex items-center gap-1 rounded-full border font-extrabold active:scale-95 transition whitespace-nowrap shrink-0 cursor-pointer ${pillPad} ${
            isEnPlaying
              ? 'bg-[#dceeff] border-[#2466a8] text-[#164473] ring-2 ring-[#2466a8]/25'
              : isEnPaused
                ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
                : 'bg-[#edf6ff] border-[#8abce6] text-[#184f80] hover:bg-[#dbeeff]'
          }`}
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
      </div>
    );
  }

  if (label) {
    const button = (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-semibold active:scale-[0.97] transition whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer ${
          isPlaying
            ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
            : isPaused
            ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
            : 'bg-[#fff3cc] border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e]'
        }`}
        aria-label={isPlaying ? 'పాజ్ చేయి' : isPaused ? 'కొనసాగించు' : label}
        aria-pressed={isActive}
      >
        {isPlaying ? (
          <Pause className="h-4 w-4 shrink-0 fill-current" />
        ) : isPaused ? (
          <Play className="h-4 w-4 shrink-0 fill-current" />
        ) : (
          <Volume2 className="h-4 w-4 shrink-0" />
        )}
        <span>{isPlaying ? 'పాజ్' : isPaused ? 'కొనసాగించు' : label}</span>
      </button>
    );

    if (!speedButton) return button;
    return (
      <div className="inline-flex items-center gap-1.5 shrink-0">
        {speedButton}
        {button}
      </div>
    );
  }

  const iconButton = (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center rounded-full border active:scale-95 transition shrink-0 cursor-pointer ${
        isPlaying
          ? 'bg-[#e6f7ec] border-[#1b7a45] text-[#145a32] ring-2 ring-[#1b7a45]/25'
          : isPaused
          ? 'bg-[#fff4d4] border-[#d99a0e] text-[#6b4700] ring-2 ring-[#d99a0e]/25'
          : 'bg-[#fff3cc] border-[#e6b422] text-[#5a3b00] hover:bg-[#ffe89e]'
      } ${size === 'sm' ? 'h-10 w-10 min-w-[40px]' : 'h-11 w-11 min-w-[44px]'}`}
      aria-label={isPlaying ? 'పాజ్ చేయి' : isPaused ? 'కొనసాగించు' : `వినండి: ${cleanText.slice(0, 24)}`}
      aria-pressed={isActive}
      title={isPlaying ? 'పాజ్' : isPaused ? 'కొనసాగించు' : 'వినండి'}
    >
      {isPlaying ? (
        <Pause className={size === 'sm' ? 'h-4 w-4 fill-current' : 'h-5 w-5 fill-current'} />
      ) : isPaused ? (
        <Play className={size === 'sm' ? 'h-4 w-4 fill-current ml-0.5' : 'h-5 w-5 fill-current ml-0.5'} />
      ) : (
        <Volume2 className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
      )}
    </button>
  );

  if (!speedButton) return iconButton;
  return (
    <div className="inline-flex items-center gap-1.5 shrink-0">
      {speedButton}
      {iconButton}
    </div>
  );
};

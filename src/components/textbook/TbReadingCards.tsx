import {ChevronDown, ChevronUp} from 'lucide-react';
import React, {useId, useState} from 'react';
import {useSpeechState} from '../../hooks/useSpeechState';
import {assetUrl} from '../../lib/assetUrl';
import {playChime, speakText} from '../../lib/audio';
import {cleanDisplayTitle, cleanVerseForSpeech} from '../../lib/displayTitle';
import type {AppLang} from '../../types/curriculum';
import type {TextbookCard} from '../../types/textbook';
import {KidVoiceBar} from '../KidVoiceBar';
import {SpeakButton} from '../SpeakButton';
import {SuriCheerSticker} from '../SuriCheerSticker';

type RhymeProps = {
  card: Extract<TextbookCard, {type: 'rhyme'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const RhymeCard: React.FC<RhymeProps> = ({card, lang, onComplete, isDone, onToast}) => {
  const [showOutcomes, setShowOutcomes] = useState(false);
  const speech = useSpeechState();
  const poemId = useId();
  const isPoemPlaying = speech.status !== 'idle' && speech.sourceId === poemId;
  const isTe = lang.startsWith('te');
  const verseItems = card.lines.map(cleanVerseForSpeech);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#1b7a45]">
              అక్షరాలు: {card.focusLetters.join(', ')}
            </p>
            <h3 className="text-xl font-extrabold text-[#17302b]">
              {cleanDisplayTitle(card.title)}
            </h3>
          </div>
          <KidVoiceBar
            items={verseItems}
            lang={lang}
            sourceId={poemId}
            labelTe="గేయం"
            labelEn="Sing"
            onToast={onToast}
          />
        </div>
        <SuriCheerSticker
          compact
          tone="cheer"
          message={
            isTe
              ? 'మెరుస్తున్న పంక్తిని చూస్తూ వినండి! ఏ పంక్తినైనా నొక్కి మళ్ళీ వినవచ్చు.'
              : 'Follow the glowing line as I sing, or tap any line!'
          }
        />
      </div>

      {/* Collapsible Learning Outcomes (clean for kids, available for teachers/parents) */}
      <div className="rounded-2xl border border-[#d6e8dc] bg-[#f6fbf7]">
        <button
          type="button"
          onClick={() => setShowOutcomes((v) => !v)}
          className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-extrabold text-[#2b5240] cursor-pointer"
        >
          <span>అభ్యసన ఫలితాలు (Learning Outcomes · {card.outcomes.length})</span>
          {showOutcomes ? (
            <ChevronUp className="h-4 w-4 shrink-0" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0" />
          )}
        </button>
        {showOutcomes && (
          <ul className="space-y-1 border-t border-[#dcece2] px-4 py-3 text-xs leading-relaxed text-[#2f4d3f]">
            {card.outcomes.map((o, i) => (
              <li key={i}>• {o}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Rhyme verses with exact line-by-line glowing highlight */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 rounded-2xl border border-[#eadfbe] bg-[#fffdf7] p-4">
        {card.lines.map((line, idx) => {
          const lineActive = isPoemPlaying && idx === speech.itemIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                playChime('tap');
                speakText(cleanVerseForSpeech(line), lang, onToast, {
                  sourceId: `${poemId}-line-${idx}`,
                  toggle: true,
                });
              }}
              className={`text-left rounded-xl px-2.5 py-1.5 text-sm sm:text-base font-bold transition cursor-pointer ${
                lineActive
                  ? 'bg-[#ffefb3] text-[#4f3300] ring-2 ring-[#e6b422]'
                  : 'text-[#17302b] hover:bg-[#fff3cc] active:scale-[0.99]'
              }`}
            >
              {lineActive ? `🔊 ${line}` : line}
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-white p-1.5">
        <img
          src={assetUrl(card.image)}
          alt={card.imageCaption ?? card.title}
          referrerPolicy="no-referrer"
          className="mx-auto max-h-72 w-full rounded-xl object-contain"
        />
        {card.imageCaption && (
          <p className="mt-1.5 text-center text-xs font-extrabold text-[#1b7a45]">
            {card.imageCaption}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
      >
        {isDone ? '✅ గేయం పూర్తయింది' : 'గేయం పాడాను · చదివాను ⭐'}
      </button>
    </div>
  );
};

type ListenStoryProps = {
  card: Extract<TextbookCard, {type: 'listen-story'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const ListenStoryCard: React.FC<ListenStoryProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const speech = useSpeechState();
  const storyId = useId();
  const storyAltId = `${storyId}-alt`;
  const storyLines = card.story ?? [];
  const isStoryReading =
    speech.status !== 'idle' && (speech.sourceId === storyId || speech.sourceId === storyAltId);
  const isTe = lang.startsWith('te');

  const handleSelect = (qId: string, idx: number, correctIdx: number) => {
    setAnswers((prev) => ({...prev, [qId]: idx}));
    if (idx === correctIdx) {
      playChime('success');
      onToast('శభాష్! సరైన సమాధానం 🌟');
    } else {
      playChime('retry');
      onToast('మళ్ళీ కథ చదివి ప్రయత్నించండి!');
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-extrabold text-[#17302b] min-w-0">
            {cleanDisplayTitle(card.title)}
          </h3>
          <KidVoiceBar
            items={storyLines.length > 0 ? storyLines : card.prompts}
            lang={lang}
            sourceId={storyId}
            secondarySourceId={storyAltId}
            labelTe="వినండి"
            labelEn="Listen"
            onToast={onToast}
          />
        </div>
        <SuriCheerSticker
          compact
          tone="cheer"
          message={
            isTe
              ? 'స్పీకర్ నొక్కి మెరుస్తున్న పంక్తిని చూస్తూ వినండి!'
              : 'Tap the speaker and follow the glowing line as you listen!'
          }
        />
      </div>

      <ul className="space-y-1.5 rounded-2xl border border-[#e3efe7] bg-[#f6fbf7] p-3.5 text-sm font-semibold text-[#234135]">
        {card.prompts.map((p, i) => {
          const promptActive = isStoryReading && storyLines.length === 0 && i === speech.itemIndex;
          return (
            <li
              key={i}
              className={`rounded-xl px-2 py-1 transition ${
                promptActive ? 'bg-[#ffefb3] text-[#4f3300] ring-2 ring-[#e6b422] font-extrabold' : ''
              }`}
            >
              {promptActive ? `🔊 ${p}` : `• ${p}`}
            </li>
          );
        })}
      </ul>

      <div className="overflow-hidden rounded-2xl border border-[#d6e8dc] bg-white p-1.5">
        <img
          src={assetUrl(card.image)}
          alt={card.imageAlt}
          referrerPolicy="no-referrer"
          className="mx-auto max-h-64 w-full rounded-xl object-contain"
        />
      </div>

      {storyLines.length > 0 && (
        <div className="space-y-2 rounded-2xl border border-[#eadfbe] bg-[#fffdf7] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-extrabold text-[#7d5200]">
              {isTe ? 'చిత్రకథ' : 'Story'}
            </h4>
          </div>
          <div className="space-y-1.5">
            {storyLines.map((line, i) => {
              const lineActive = isStoryReading && storyLines.length > 0 && i === speech.itemIndex;
              return (
                <p
                  key={i}
                  onClick={() => {
                    playChime('tap');
                    speakText(line, lang, onToast, {
                      sourceId: `${storyId}-p-${i}`,
                      toggle: true,
                    });
                  }}
                  className={`rounded-xl px-2.5 py-1.5 text-sm sm:text-base leading-relaxed transition cursor-pointer ${
                    lineActive
                      ? 'bg-[#ffefb3] text-[#4f3300] font-extrabold ring-2 ring-[#e6b422]'
                      : 'text-[#17302b] hover:bg-[#fff6d6]'
                  }`}
                >
                  {lineActive ? `🔊 ${line}` : line}
                </p>
              );
            })}
          </div>
        </div>
      )}

      {card.questions && card.questions.length > 0 && (
        <div className="space-y-3">
          {card.questions.map((q) => {
            const picked = answers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-[#d6e8dc] bg-white p-3.5 space-y-2"
              >
                <p className="text-sm font-extrabold text-[#17302b]">{q.prompt}</p>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrect = idx === q.correctIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelect(q.id, idx, q.correctIndex)}
                        className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold border transition cursor-pointer min-h-[40px] ${
                          isPicked && isCorrect
                            ? 'bg-[#e6f4ea] border-[#1b7a45] text-[#11522e]'
                            : isPicked && !isCorrect
                              ? 'bg-[#fdecef] border-[#c93b63] text-[#8d1e3e]'
                              : 'bg-[#f6fbf7] border-[#cfe4d6] text-[#17302b] hover:bg-[#e6f4ea]'
                        }`}
                      >
                        {isPicked ? (isCorrect ? '✓ ' : '✗ ') : ''}
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'మాట్లాడాను · పూర్తి ⭐'}
      </button>
    </div>
  );
};

type ReadCircleProps = {
  card: Extract<TextbookCard, {type: 'read-circle'}>;
  lang: AppLang;
  onComplete: () => void;
  isDone: boolean;
  onToast: (msg: string) => void;
};

export const ReadCircleCard: React.FC<ReadCircleProps> = ({
  card,
  lang,
  onComplete,
  isDone,
  onToast,
}) => {
  const [found, setFound] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-extrabold text-[#17302b]">
            {cleanDisplayTitle(card.title)}
          </h3>
          <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{card.instruction}</p>
        </div>
        <SpeakButton text={card.instruction} lang={lang} onToast={onToast} size="sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {card.sentences.map((s, si) => {
          const words = s.text.split(' ');
          return (
            <div
              key={si}
              className="rounded-2xl border border-[#d6e8dc] bg-[#fffdf7] p-3 space-y-2.5"
            >
              <img
                src={assetUrl(s.image)}
                alt={s.alt}
                referrerPolicy="no-referrer"
                className="mx-auto h-40 w-full rounded-xl object-contain bg-white border border-[#e6efe9]"
              />
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                {words.map((w, wi) => {
                  const clean = w.replace(/[.,!?]/g, '');
                  const isTarget = card.targetWords.includes(clean);
                  const key = `${si}-${wi}`;
                  const circled = !!found[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        speakText(clean, lang, onToast);
                        if (isTarget) {
                          setFound((prev) => ({...prev, [key]: true}));
                          playChime('success');
                          onToast(`చక్కగా గుర్తించావు: ${clean} ⭕`);
                        } else {
                          playChime('tap');
                        }
                      }}
                      className={`px-2 py-1 text-base font-extrabold transition cursor-pointer ${
                        circled
                          ? 'rounded-full border-2 border-[#c93b63] bg-[#ffeef3] text-[#a32248]'
                          : 'rounded-lg text-[#17302b] hover:bg-[#eef7f1]'
                      }`}
                    >
                      {w}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
      >
        {isDone ? '✅ పూర్తయింది' : 'అన్నీ గుర్తించాను ⭐'}
      </button>
    </div>
  );
};

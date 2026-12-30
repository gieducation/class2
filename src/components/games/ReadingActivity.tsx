import React, {useId, useState} from 'react';
import {useSpeechState} from '../../hooks/useSpeechState';
import {assetUrl} from '../../lib/assetUrl';
import {playChime, speakText} from '../../lib/audio';
import {cleanDisplayTitle} from '../../lib/displayTitle';
import type {AppLang, ReadingPassage} from '../../types/curriculum';
import {KidVoiceBar} from '../KidVoiceBar';
import {SuriCheerSticker} from '../SuriCheerSticker';

interface ReadingActivityProps {
  title: string;
  passage: ReadingPassage;
  lang: AppLang;
  onComplete: () => void;
  onToast?: (msg: string) => void;
}

export const ReadingActivity: React.FC<ReadingActivityProps> = ({
  title,
  passage,
  lang,
  onComplete,
  onToast,
}) => {
  const [answered, setAnswered] = useState<Record<string, boolean>>({});
  const [shake, setShake] = useState<string | null>(null);
  const speech = useSpeechState();
  const primaryId = useId();
  const altId = `${primaryId}-alt`;
  const isReading =
    speech.status !== 'idle' && (speech.sourceId === primaryId || speech.sourceId === altId);
  const isTe = lang.startsWith('te');

  const pick = (qid: string, oi: number, correctIdx: number) => {
    if (answered[qid]) return;
    if (oi === correctIdx) {
      const next = {...answered, [qid]: true};
      setAnswered(next);
      playChime('success');
      if (Object.keys(next).length === passage.questions.length) {
        onComplete();
      }
    } else {
      playChime('retry');
      setShake(`${qid}-${oi}`);
      setTimeout(() => setShake(null), 350);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-extrabold text-[#1b7a45] min-w-0">
            {cleanDisplayTitle(title)}
          </h3>
          <KidVoiceBar
            items={passage.lines}
            lang={lang}
            sourceId={primaryId}
            secondarySourceId={altId}
            labelEn="Read"
            labelTe="వినండి"
            onToast={onToast}
          />
        </div>
        <SuriCheerSticker
          compact
          tone="cheer"
          message={
            isTe
              ? 'స్పీకర్ నొక్కి మెరుస్తున్న పంక్తిని చూస్తూ చదివి ప్రశ్నలకు జవాబు చెప్పండి!'
              : 'Tap the speaker, follow the glowing line, and answer the questions!'
          }
        />
      </div>

      <div className="rounded-2xl border-2 border-[#cbe5d4] bg-[#f4fbf6] p-4 space-y-2">
        <h4 className="text-xl font-extrabold text-[#1b7a45]">{passage.title}</h4>
        {passage.image && (
          <img
            src={assetUrl(passage.image)}
            alt={passage.title}
            className="mx-auto max-h-48 rounded-xl object-contain bg-white border border-[#dceae1]"
          />
        )}
        <div className="space-y-1 text-base font-semibold leading-relaxed text-[#17302b]">
          {passage.lines.map((line, i) => {
            const lineActive = isReading && i === speech.itemIndex;
            return (
              <p
                key={i}
                onClick={() => {
                  playChime('tap');
                  speakText(line, lang, onToast, {
                    sourceId: `${primaryId}-line-${i}`,
                    toggle: true,
                  });
                }}
                className={`rounded-xl px-2.5 py-1 transition cursor-pointer ${
                  lineActive
                    ? 'bg-[#ffefb3] text-[#4f3300] font-extrabold ring-2 ring-[#e6b422]'
                    : 'hover:bg-[#e8f5ec]'
                }`}
              >
                {lineActive ? `🔊 ${line}` : line}
              </p>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        {passage.questions.map((q) => {
          const ok = !!answered[q.id];
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-[#d4e5da] bg-[#fafdfa] p-3 space-y-2"
            >
              <p className="text-sm font-extrabold text-[#17302b]">{q.prompt}</p>
              <div className="flex flex-wrap gap-2">
                {q.options.map((opt, oi) => (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => pick(q.id, oi, q.correctIndex)}
                    className={`rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition cursor-pointer ${
                      ok && oi === q.correctIndex
                        ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                        : shake === `${q.id}-${oi}`
                          ? 'animate-shake border-[#e0457b] bg-[#fff0f5]'
                          : 'border-[#c8dfd0] bg-white text-[#17302b]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

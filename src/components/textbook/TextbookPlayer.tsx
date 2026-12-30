import {ChevronLeft, ChevronRight} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {playChime, stopSpeech} from '../../lib/audio';
import {BRAND} from '../../lib/brand';
import type {TextbookLesson} from '../../types/textbook';
import {LetterGridCard, PictureWordsCard, WordBankCard, WriteCreateCard} from './TbPracticeCards';
import {ListenStoryCard, ReadCircleCard, RhymeCard} from './TbReadingCards';
import {ContinuedCard, DomainMapCard, TbCheckCard} from './TbReviewCards';

interface TextbookPlayerProps {
  lesson: TextbookLesson;
  completedMap: Record<string, boolean>;
  onMarkStepDone: (stepKey: string) => void;
  onSwitchToWorkbook: () => void;
  onToast: (msg: string) => void;
}

export const TextbookPlayer: React.FC<TextbookPlayerProps> = ({
  lesson,
  completedMap,
  onMarkStepDone,
  onSwitchToWorkbook,
  onToast,
}) => {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    stopSpeech();
  }, [stepIdx, lesson.id]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const stepKey = `tb:${lesson.id}:${step.id}`;
  const isDone = !!completedMap[stepKey];

  const countableSteps = lesson.steps.filter((s) => s.card.type !== 'continued');
  const allTbComplete =
    countableSteps.length > 0 &&
    countableSteps.every((s) => !!completedMap[`tb:${lesson.id}:${s.id}`]);

  const completeCurrent = () => {
    const alreadyDone = !!completedMap[stepKey];
    onMarkStepDone(stepKey);
    if (!alreadyDone) {
      playChime('star');
    } else {
      playChime('tap');
    }
    onToast(lesson.lang === 'te-IN' ? 'శభాష్! ⭐ నక్షత్రం గెలిచావు!' : 'Great job! ⭐ Star earned!');
  };

  const goBack = () => {
    if (stepIdx > 0) {
      setStepIdx((i) => i - 1);
      window.scrollTo({top: 0, behavior: 'smooth'});
      playChime('tap');
    }
  };

  const goNext = () => {
    if (stepIdx < lesson.steps.length - 1) {
      setStepIdx((i) => i + 1);
      window.scrollTo({top: 0, behavior: 'smooth'});
      playChime('tap');
    } else {
      onSwitchToWorkbook();
    }
  };

  const renderCard = () => {
    const c = step.card;
    switch (c.type) {
      case 'rhyme':
        return (
          <RhymeCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'listen-story':
        return (
          <ListenStoryCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'read-circle':
        return (
          <ReadCircleCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'letter-grid':
        return (
          <LetterGridCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'picture-words':
        return (
          <PictureWordsCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'word-bank':
        return (
          <WordBankCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'write-create':
        return (
          <WriteCreateCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'tb-check':
        return (
          <TbCheckCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'domain-map':
        return (
          <DomainMapCard
            card={c}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'continued':
        return <ContinuedCard card={c} onGoWorkbook={onSwitchToWorkbook} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Joyful Completion Banner */}
      {allTbComplete && (
        <div className="flex items-center gap-3 rounded-[24px] border-2 border-[#f0c766] bg-gradient-to-r from-[#fff8dc] to-[#e7f8ee] p-3.5 shadow-[0_4px_0_#d8e2c7]">
          <img
            src={BRAND.suriSubbuImg}
            alt="సూరి & సుబ్బు"
            className="h-12 w-12 shrink-0 rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] object-cover"
          />
          <div className="min-w-0">
            <p className="text-sm font-extrabold text-[#145a32]">
              🎉 శభాష్! పాఠ్యపుస్తకం పూర్తయింది!
            </p>
            <p className="text-xs font-semibold text-[#35634a]">
              ఇప్పుడు వర్క్‌బుక్ ఆటలు ఆడి మరిన్ని నక్షత్రాలు గెలుచుకోండి!
            </p>
          </div>
        </div>
      )}

      {/* Horizontal TB Section Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {lesson.steps.map((s, i) => {
          const active = i === stepIdx;
          const done = !!completedMap[`tb:${lesson.id}:${s.id}`];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setStepIdx(i);
                playChime('tap');
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#2466a8] text-white shadow-sm'
                  : done
                    ? 'border-2 border-[#7ac796] bg-[#e6f4ea] text-[#1b7a45]'
                    : 'border border-[#c7dbed] bg-white text-[#234563] hover:bg-[#edf4fc]'
              }`}
            >
              <span>{done ? '⭐' : s.emoji}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Storybook Card Frame */}
      <section className="rounded-[26px] border-2 border-[#c7dbed] bg-white p-4 sm:p-5 shadow-[0_4px_0_#d5e4f2]">
        {renderCard()}

        {/* Chunky Blue 3D Back / Green 3D Next Navigation */}
        <div className="mt-5 space-y-2.5 border-t border-[#e4edf5] pt-4">
          <div className="text-center text-xs font-extrabold text-[#4f6a5c] tabular-nums">
            {stepIdx + 1} / {lesson.steps.length}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={goBack}
              disabled={stepIdx === 0}
              className={`inline-flex min-h-[48px] items-center justify-center gap-1 rounded-2xl px-3 py-2.5 text-sm font-extrabold text-white transition ${
                stepIdx === 0
                  ? 'bg-[#94b1cf] opacity-55 cursor-not-allowed'
                  : 'bg-[#2466a8] shadow-[0_4px_0_#164473] hover:bg-[#1e5892] active:translate-y-0.5 active:shadow-none cursor-pointer'
              }`}
            >
              <ChevronLeft className="h-4 w-4 shrink-0" />
              <span>వెనుకకు</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex min-h-[48px] items-center justify-center gap-1 rounded-2xl bg-[#1b7a45] px-3 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] hover:bg-[#156337] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
            >
              <span className="truncate">
                {stepIdx < lesson.steps.length - 1 ? 'తర్వాతి పుట' : 'వర్క్‌బుక్ ఆడండి ⭐'}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

import {ArrowLeft, BookOpen, ChevronLeft, ChevronRight, PencilLine} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {TracingCanvas} from '../components/TracingCanvas';
import {SpeakButton} from '../components/SpeakButton';
import {
  NumberBondsGame,
  NumberStripGame,
  PatternsGame,
  ShopGame,
  TenFrameGallery,
} from '../components/games/MathsInteractive';
import {MatchingGame} from '../components/games/MatchingGame';
import {MazeGame} from '../components/games/MazeGame';
import {QuizActivity} from '../components/games/QuizActivity';
import {ReadingActivity} from '../components/games/ReadingActivity';
import {SelfCheckCard} from '../components/games/SelfCheckCard';
import {SortingGame} from '../components/games/SortingGame';
import {WordBuilder} from '../components/games/WordBuilder';
import {WordPairGrid} from '../components/games/WordPairGrid';
import {WordSearchGame} from '../components/games/WordSearchGame';
import {TextbookPlayer} from '../components/textbook/TextbookPlayer';
import {BooksSuriGuide} from '../components/BooksSuriGuide';
import {BrandCompactFooter} from '../components/brand/SignatureFooter';
import {playChime, speakText, stopSpeech} from '../lib/audio';
import {assetUrl} from '../lib/assetUrl';
import {BRAND} from '../lib/brand';
import {cleanDisplayTitle} from '../lib/displayTitle';
import type {SelfCheckLevel, UnitLesson} from '../types/curriculum';
import type {TextbookLesson} from '../types/textbook';

interface UnitPlayerViewProps {
  lesson: UnitLesson;
  textbookLesson?: TextbookLesson;
  initialMode?: 'tb' | 'wb';
  completedMap: Record<string, boolean>;
  level?: SelfCheckLevel;
  onMarkStepDone: (stepKey: string) => void;
  onSetLevel: (lessonId: string, level: SelfCheckLevel) => void;
  onBack: () => void;
  onToast: (msg: string) => void;
}

export const UnitPlayerView: React.FC<UnitPlayerViewProps> = ({
  lesson,
  textbookLesson,
  initialMode = 'wb',
  completedMap,
  level,
  onMarkStepDone,
  onSetLevel,
  onBack,
  onToast,
}) => {
  const [mode, setMode] = useState<'tb' | 'wb'>(
    initialMode === 'tb' && textbookLesson ? 'tb' : 'wb',
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [traceWordIdx, setTraceWordIdx] = useState(0);

  useEffect(() => {
    stopSpeech();
  }, [mode, stepIdx, lesson.id]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const stepKey = `${lesson.id}:${step.id}`;
  const isDone = !!completedMap[stepKey];
  const allWbDone =
    lesson.steps.length > 0 &&
    lesson.steps.every((s) => !!completedMap[`${lesson.id}:${s.id}`]);

  const completeCurrent = () => {
    const firstTime = !completedMap[stepKey];
    onMarkStepDone(stepKey);
    playChime(firstTime ? 'star' : 'tap');
    onToast(
      firstTime
        ? lesson.lang === 'te-IN'
          ? 'శభాష్! ⭐ నక్షత్రం గెలిచావు!'
          : 'Great job! ⭐ Star earned!'
        : lesson.lang === 'te-IN'
          ? 'చాలా బాగుంది! మళ్ళీ బాగా చేశావు!'
          : 'Awesome! Completed again!',
    );
  };

  const goBack = () => {
    if (stepIdx > 0) {
      setStepIdx((i) => i - 1);
      setTraceWordIdx(0);
      window.scrollTo({top: 0, behavior: 'smooth'});
      playChime('tap');
    } else {
      onBack();
    }
  };

  const goNext = () => {
    if (stepIdx < lesson.steps.length - 1) {
      setStepIdx((i) => i + 1);
      setTraceWordIdx(0);
      window.scrollTo({top: 0, behavior: 'smooth'});
      playChime('tap');
    } else {
      onBack();
    }
  };

  const renderBlock = () => {
    const b = step.block;
    switch (b.type) {
      case 'info-cards':
        return (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-[#17302b]">{cleanDisplayTitle(b.title)}</h3>
                {b.subtitle && <p className="text-xs font-medium text-[#4f6a5c]">{b.subtitle}</p>}
              </div>
              <SpeakButton text={b.title} lang={lesson.lang} size="sm" onToast={onToast} />
            </div>
            {b.image && (
              <img
                src={assetUrl(b.image)}
                alt={b.title}
                className="mx-auto max-h-56 rounded-2xl border border-[#d6e8dc] object-contain"
              />
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {b.cards.map((c, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playChime('tap');
                    if (c.speak) {
                      speakText(c.speak, lesson.lang, onToast, {
                        sourceId: `unit-card-${lesson.id}-${stepIdx}-${idx}`,
                        toggle: true,
                      });
                    }
                  }}
                  className="rounded-2xl border-2 border-[#d4e8db] bg-[#f6fbf7] p-3 text-center hover:border-[#1b7a45] hover:bg-[#e6f4ea] active:scale-[0.98] transition cursor-pointer"
                >
                  {c.emoji && <div className="text-2xl mb-1">{c.emoji}</div>}
                  <p className="text-sm font-extrabold text-[#17302b]">{c.title}</p>
                  {c.subtitle && (
                    <p className="text-[11px] font-medium text-[#4a6658] mt-0.5">{c.subtitle}</p>
                  )}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={completeCurrent}
              className="w-full rounded-2xl bg-[#1b7a45] py-3 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] active:translate-y-0.5 cursor-pointer"
            >
              {isDone ? '✅ పూర్తయింది' : 'అన్నీ చదివాను ⭐'}
            </button>
          </div>
        );

      case 'color-trace':
        return (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-[#17302b]">{cleanDisplayTitle(b.title)}</h3>
                <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{b.instruction}</p>
              </div>
              <SpeakButton text={b.instruction} lang={lesson.lang} size="sm" onToast={onToast} />
            </div>
            {b.image && (
              <div className="overflow-hidden rounded-2xl border-2 border-[#d4e8db] bg-white p-2">
                <img
                  src={assetUrl(b.image)}
                  alt={b.title}
                  className="mx-auto max-h-56 w-full object-contain rounded-xl"
                />
              </div>
            )}
            {b.dotWords && b.dotWords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {b.dotWords.map((w, i) => (
                  <span
                    key={i}
                    className="rounded-xl border border-[#b9dfc6] bg-[#e6f4ea] px-3 py-1 text-base font-extrabold text-[#1b7a45]"
                  >
                    {w}
                  </span>
                ))}
              </div>
            )}
            <TracingCanvas
              height={210}
              freeDraw
              showRuledLines={false}
              label="🎨 ఇక్కడ రంగులతో గీయండి / రాయండి:"
              onComplete={completeCurrent}
            />
          </div>
        );

      case 'sort':
        return (
          <SortingGame
            title={b.title}
            instruction={b.instruction}
            buckets={b.buckets}
            items={b.items}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'match':
        return (
          <MatchingGame
            title={b.title}
            instruction={b.instruction}
            pairs={b.pairs}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'pair-grids':
        return (
          <WordPairGrid
            title={b.title}
            instruction={b.instruction}
            gridA={b.gridA}
            gridB={b.gridB}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'maze':
        return (
          <MazeGame
            title={b.title}
            instruction={b.instruction}
            startLabel={b.startLabel}
            endLabel={b.endLabel}
            endEmoji={b.endEmoji}
            targetRule={b.targetRule}
            steps={b.steps}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'word-builder':
        return (
          <WordBuilder
            title={b.title}
            instruction={b.instruction}
            branches={b.branches}
            unscramble={b.unscramble}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'reading':
        return (
          <ReadingActivity
            title={b.title}
            passage={b.passage}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'quiz':
        return (
          <QuizActivity
            title={b.title}
            instruction={b.instruction}
            questions={b.questions}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'word-search':
        return (
          <WordSearchGame
            title={b.title}
            spec={b.spec}
            lang={lesson.lang}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'trace': {
        const currentWord = b.words[traceWordIdx] ?? b.words[0];
        return (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-lg font-extrabold text-[#17302b]">{cleanDisplayTitle(b.title)}</h3>
                <p className="text-xs font-medium text-[#4f6a5c] mt-0.5">{b.instruction}</p>
              </div>
              <SpeakButton text={currentWord.text} lang={lesson.lang} size="sm" onToast={onToast} />
            </div>

            <div className="flex flex-wrap gap-2">
              {b.words.map((w, i) => (
                <button
                  key={w.text}
                  type="button"
                  onClick={() => setTraceWordIdx(i)}
                  className={`rounded-xl px-3.5 py-2 text-sm font-extrabold transition cursor-pointer ${
                    i === traceWordIdx
                      ? 'bg-[#1b7a45] text-white shadow-sm'
                      : 'border border-[#cbe4d4] bg-white text-[#17302b] hover:bg-[#e6f4ea]'
                  }`}
                >
                  {w.text}
                </button>
              ))}
            </div>

            <TracingCanvas
              key={`${stepKey}-${traceWordIdx}`}
              guideText={currentWord.text}
              label={currentWord.hint ? `సూచన: ${currentWord.hint}` : undefined}
              height={210}
              requireCoverage={0.2}
              onComplete={() => {
                if (traceWordIdx < b.words.length - 1) {
                  setTraceWordIdx((i) => i + 1);
                  onToast('చక్కగా రాశావు! తర్వాతి పదం దిద్దండి.');
                } else {
                  completeCurrent();
                }
              }}
            />
          </div>
        );
      }

      case 'number-bonds':
        return (
          <NumberBondsGame
            title={b.title}
            instruction={b.instruction}
            rows={b.rows}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'number-strip':
        return (
          <NumberStripGame
            title={b.title}
            instruction={b.instruction}
            max={b.max}
            tasks={b.tasks}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'ten-frame':
        return (
          <TenFrameGallery
            title={b.title}
            instruction={b.instruction}
            items={b.items}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'shop':
        return (
          <ShopGame
            title={b.title}
            instruction={b.instruction}
            image={b.image}
            catalog={b.catalog}
            questions={b.questions}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );

      case 'patterns':
        return (
          <PatternsGame
            title={b.title}
            instruction={b.instruction}
            items={b.items}
            lang={lesson.lang}
            onComplete={completeCurrent}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f9f5] text-[#17302b] flex flex-col">
      {/* Sticky 52px Top Lesson Ribbon */}
      <header className="sticky top-0 z-30 h-[52px] w-full border-b border-[#cde3d5] bg-white/95 backdrop-blur-sm shadow-[0_2px_8px_rgba(27,122,69,0.06)]">
        <div className="mx-auto flex h-full max-w-[820px] items-center justify-between gap-2 px-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#c6e0cf] bg-[#f2fbf5] px-3 text-xs sm:text-sm font-extrabold text-[#1b7a45] hover:bg-[#e4f5ea] active:scale-95 transition cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>పాఠాలు</span>
          </button>
          <div className="text-right min-w-0">
            <p className="text-[10px] font-extrabold text-[#1b7a45] leading-tight truncate">
              {lesson.number} · {mode === 'tb' && textbookLesson ? textbookLesson.pages : lesson.pages}
            </p>
            <h2 className="text-sm font-extrabold text-[#17302b] leading-tight truncate">
              {cleanDisplayTitle(lesson.title)}
            </h2>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[820px] flex-1 px-3 pt-4 pb-28 space-y-4">

      {/* Unified TB / WB Switch inside every lesson */}
      {textbookLesson && (
        <div
          role="tablist"
          aria-label="పాఠ్యపుస్తకం / వర్క్‌బుక్"
          className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#cde3d5] bg-[#eef6f1] p-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'tb'}
            onClick={() => {
              setMode('tb');
              playChime('tap');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
              mode === 'tb'
                ? 'bg-[#2466a8] text-white shadow-sm'
                : 'text-[#2b4d3e] hover:bg-white/70'
            }`}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            <span>పాఠ్యపుస్తకం (Read)</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'wb'}
            onClick={() => {
              setMode('wb');
              playChime('tap');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
              mode === 'wb'
                ? 'bg-[#1b7a45] text-white shadow-sm'
                : 'text-[#2b4d3e] hover:bg-white/70'
            }`}
          >
            <PencilLine className="h-4 w-4 shrink-0" />
            <span>వర్క్‌బుక్ (Practice)</span>
          </button>
        </div>
      )}

      {mode === 'tb' && textbookLesson ? (
        <TextbookPlayer
          lesson={textbookLesson}
          completedMap={completedMap}
          onMarkStepDone={onMarkStepDone}
          onSwitchToWorkbook={() => {
            setMode('wb');
            window.scrollTo({top: 0, behavior: 'smooth'});
            playChime('tap');
          }}
          onToast={onToast}
        />
      ) : (
        <>
          {/* Horizontal Step Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {lesson.steps.map((s, i) => {
              const active = i === stepIdx;
              const done = !!completedMap[`${lesson.id}:${s.id}`];
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStepIdx(i);
                    setTraceWordIdx(0);
                    playChime('tap');
                  }}
                  className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#1b7a45] text-white shadow-sm'
                      : done
                        ? 'border-2 border-[#7ac796] bg-[#e6f4ea] text-[#1b7a45]'
                        : 'border border-[#cbe4d4] bg-white text-[#2f4d3f] hover:bg-[#f1faf4]'
                  }`}
                >
                  <span>{done ? '⭐' : s.emoji}</span>
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>

          {/* Joyful Suri & Subbu Completion Banner when all WB steps are done */}
          {allWbDone && (
            <div className="flex items-center gap-3 rounded-[24px] border-2 border-[#f0c64d] bg-gradient-to-r from-[#fff8dc] via-[#f2fbf5] to-[#fff8dc] p-3.5 shadow-sm">
              <img
                src={BRAND.suriSubbuImg}
                alt="సూరి మరియు సుబ్బు"
                className="h-14 w-14 shrink-0 rounded-full border-2 border-[#d9aa45] bg-white object-cover shadow-sm"
              />
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#1b7a45]">
                  {lesson.lang === 'te-IN'
                    ? '🎉 శభాష్! ఈ వర్క్‌బుక్ ఆటలన్నీ పూర్తి చేశావు!'
                    : '🎉 Hooray! You completed every workbook game!'}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#5c3e00]">
                  {lesson.lang === 'te-IN'
                    ? 'సూరి & సుబ్బు నీకు పెద్ద చప్పట్లు కొడుతున్నారు! ⭐'
                    : 'Suri & Subbu are cheering for you! ⭐'}
                </p>
              </div>
            </div>
          )}

          {/* Active Game Card */}
          <section className="rounded-[24px] border-2 border-[#cbe4d4] bg-white p-4 sm:p-5 shadow-[0_3px_14px_rgba(27,122,69,0.08)]">
            {renderBlock()}

            <div className="mt-5 flex items-center justify-between gap-2.5 border-t border-[#e6f0ea] pt-4">
              <button
                type="button"
                onClick={goBack}
                className="inline-flex min-h-[48px] items-center justify-center gap-1 rounded-2xl bg-[#2466a8] px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_0_#164473] hover:bg-[#1e5892] active:translate-y-0.5 transition cursor-pointer whitespace-nowrap"
              >
                <ChevronLeft className="h-4 w-4 shrink-0" />
                <span>
                  {lesson.subject === 'maths'
                    ? 'వెనుకకు / Back'
                    : lesson.lang === 'te-IN'
                      ? 'వెనుకకు'
                      : 'Back'}
                </span>
              </button>
              <span className="text-xs font-extrabold text-[#4f6a5c] whitespace-nowrap">
                {stepIdx + 1} / {lesson.steps.length} {isDone ? '· ⭐' : ''}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[48px] items-center justify-center gap-1 rounded-2xl bg-[#1b7a45] px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_4px_0_#11522e] hover:bg-[#166639] active:translate-y-0.5 transition cursor-pointer whitespace-nowrap"
              >
                <span>
                  {stepIdx < lesson.steps.length - 1
                    ? lesson.subject === 'maths'
                      ? 'తదుపరి / Next'
                      : lesson.lang === 'te-IN'
                        ? 'తర్వాతి ఆట'
                        : 'Next Game'
                    : lesson.subject === 'maths'
                      ? 'పాఠాలు / Lessons'
                      : lesson.lang === 'te-IN'
                        ? 'పాఠాల జాబితాకు'
                        : 'Lessons List'}
                </span>
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </section>

          {/* AP SCERT Self-Check Card */}
          <SelfCheckCard lessonId={lesson.id} value={level} onChange={onSetLevel} />
        </>
      )}
      </main>

      <BooksSuriGuide context="lesson" />
      <BrandCompactFooter />
    </div>
  );
};

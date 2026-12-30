import {ArrowLeft, BookOpen, Clock, PencilLine, SlidersHorizontal, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {BooksSuriGuide} from '../components/BooksSuriGuide';
import {SpeakButton} from '../components/SpeakButton';
import {SuriCheerSticker} from '../components/SuriCheerSticker';
import {BrandCompactFooter} from '../components/brand/SignatureFooter';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import {cleanDisplayTitle} from '../lib/displayTitle';
import {getLessonCoverUrl} from '../lib/lessonCovers';
import {SUBJECT_COVERS} from '../lib/subjectCovers';
import type {SelfCheckLevel, SemesterId, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  totalStars: number;
  onBackToShelf: () => void;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
  voiceBanner?: React.ReactNode;
}

const META: Record<
  SubjectId,
  {
    title: string;
    shortTitle: string;
    subtitle: string;
    speakIntro: string;
    speakLang: 'te-IN' | 'en-IN';
    cheerTip: string;
    emoji: string;
    cardStrip: string;
    posterCount: number;
    quickBtn: string;
    sem1Short: string;
    sem2Short: string;
    comingSoonTitle: string;
    comingSoonBody: string;
    backToSem2Label: string;
    frontMatterItems: {id: string; emoji: string; label: string}[];
    tbBtnLabel: string;
    wbBtnLabel: string;
  }
> = {
  telugu: {
    title: 'తెలుగు లోగిలి – 2',
    shortTitle: 'తెలుగు',
    subtitle: 'పాఠాలు 9–18 · TB & WB సమీకృతం',
    speakIntro:
      'తెలుగు లోగిలి రెండవ తరగతి. పాఠాలు తొమ్మిది నుండి పద్దెనిమిది వరకు పాఠ్యపుస్తకం మరియు వర్క్‌బుక్ ఇక్కడ ఉన్నాయి.',
    speakLang: 'te-IN',
    cheerTip: 'నీలం “చదవండి” బటన్‌తో పాఠం వినండి, ఆకుపచ్చ “ఆడండి ⭐” తో ఆటలు ఆడండి!',
    emoji: '📖',
    cardStrip: 'from-[#fff4e4] to-[#ffe6c4]',
    posterCount: 2,
    quickBtn: 'border-[#d4e8db] text-[#17302b] hover:bg-[#e6f4ea]',
    sem1Short: 'సెం 1',
    sem2Short: 'సెం 2',
    comingSoonTitle: 'సెమిస్టర్ – 1 పాఠాలు త్వరలో వస్తున్నాయి!',
    comingSoonBody: 'ప్రస్తుతం సెమిస్టర్ – 2 పాఠ్యపుస్తకం మరియు వర్క్‌బుక్ పూర్తిగా అందుబాటులో ఉన్నాయి.',
    backToSem2Label: 'సెమిస్టర్ – 2 పాఠాలు తెరవండి →',
    tbBtnLabel: 'చదవండి',
    wbBtnLabel: 'ఆడండి ⭐',
    frontMatterItems: [
      {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
      {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
      {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
      {id: 'songs', emoji: '🇮🇳', label: 'గీతాలు, ప్రతిజ్ఞ'},
      {id: 'padyalu', emoji: '🎶', label: 'పద్యరత్నాలు'},
      {id: 'sookthulu', emoji: '🌟', label: 'సూక్తులు & అంకెలు'},
      {id: 'gunintalu', emoji: '🔤', label: 'గుణింతాల పట్టిక'},
      {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
    ],
  },
  english: {
    title: 'English – Blossoms – 2',
    shortTitle: 'English',
    subtitle: 'Units 3–6 · Stories, Rhymes & Workbook',
    speakIntro:
      'English Blossoms Class 2. Units 3 to 6 with interactive textbook reading and workbook games.',
    speakLang: 'en-IN',
    cheerTip: 'Tap blue “Read” to listen to stories, and green “Play ⭐” for fun games!',
    emoji: '🔤',
    cardStrip: 'from-[#edf4ff] to-[#dbe9fc]',
    posterCount: 3,
    quickBtn: 'border-[#b9d7f5] text-[#1d5a99] hover:bg-[#e7f2fc]',
    sem1Short: 'Sem 1',
    sem2Short: 'Sem 2',
    comingSoonTitle: 'Semester – 1 lessons are coming soon!',
    comingSoonBody:
      'Semester – 2 Textbook and Workbook lessons are ready to read and practice right now.',
    backToSem2Label: 'Open Semester – 2 Lessons →',
    tbBtnLabel: 'Read',
    wbBtnLabel: 'Play ⭐',
    frontMatterItems: [
      {id: 'en-index', emoji: '📑', label: 'Contents'},
      {id: 'en-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
      {id: 'en-mindmap', emoji: '🧠', label: 'Mind Map'},
    ],
  },
  maths: {
    title: 'Maths Magic – 2 (గణితంతో గమ్మత్తు)',
    shortTitle: 'గణితం / Maths',
    subtitle: 'Units 4–9 · తెలుగు & English కలిపి',
    speakIntro:
      'Maths Magic Class 2. గణితంతో గమ్మత్తు. Units 4 to 9 with both Telugu and English together.',
    speakLang: 'te-IN',
    cheerTip: 'తెలుగు & English రెండూ కలిపి ఉన్నాయి! Both Telugu & English together — Read & Play ⭐!',
    emoji: '🔢',
    cardStrip: 'from-[#fff0f6] to-[#fce1ec]',
    posterCount: 5,
    quickBtn: 'border-[#f2c6d5] text-[#b42c5c] hover:bg-[#fdebf1]',
    sem1Short: 'సెం 1 / Sem 1',
    sem2Short: 'సెం 2 / Sem 2',
    comingSoonTitle: 'సెమిస్టర్ – 1 పాఠాలు త్వరలో వస్తున్నాయి! / Semester 1 coming soon!',
    comingSoonBody: 'ప్రస్తుతం సెమిస్టర్ – 2 పాఠ్యపుస్తకం మరియు వర్క్‌బుక్ పూర్తిగా అందుబాటులో ఉన్నాయి. / Semester 2 Textbook & Workbook are ready now.',
    backToSem2Label: 'సెమిస్టర్ – 2 పాఠాలు తెరవండి / Open Sem 2 →',
    tbBtnLabel: 'చదవండి / Read',
    wbBtnLabel: 'ఆడండి / Play ⭐',
    frontMatterItems: [
      {id: 'ma-index', emoji: '📑', label: 'విషయసూచిక / Contents'},
      {id: 'ma-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
      {id: 'ma-mindmap', emoji: '🧠', label: 'మైండ్ మ్యాప్ / Mind Map'},
    ],
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  completedMap,
  levels,
  totalStars,
  onBackToShelf,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
  voiceBanner,
}) => {
  const [semester, setSemester] = useState<SemesterId>('sem2');
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setSemester('sem2');
    setSheetOpen(false);
  }, [subject]);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sheetOpen]);

  const m = META[subject];
  const sem1Lessons = lessons.filter((l) => l.semester === 'sem1');
  const sem2Lessons = lessons.filter((l) => (l.semester ?? 'sem2') === 'sem2');
  const visibleLessons = semester === 'sem1' ? sem1Lessons : sem2Lessons;

  const tbTotalSteps = visibleLessons.reduce((acc, l) => acc + getTextbookStepCount(l.id), 0);
  const tbDoneSteps = visibleLessons.reduce((acc, l) => {
    const tb = getTextbookLesson(l.id);
    if (!tb) return acc;
    return (
      acc +
      tb.steps.filter((s) => s.card.type !== 'continued' && completedMap[`tb:${l.id}:${s.id}`])
        .length
    );
  }, 0);
  const tbPct = tbTotalSteps > 0 ? Math.round((tbDoneSteps / tbTotalSteps) * 100) : 0;

  const wbTotalSteps = visibleLessons.reduce((acc, l) => acc + l.steps.length, 0);
  const wbDoneSteps = visibleLessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const wbPct = wbTotalSteps > 0 ? Math.round((wbDoneSteps / wbTotalSteps) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#f4f9f5] text-[#17302b] flex flex-col">
      {/* Locked 52px Sticky Top Ribbon */}
      <header className="sticky top-0 z-30 h-[52px] w-full border-b border-[#cde3d5] bg-white/95 backdrop-blur-sm shadow-[0_2px_8px_rgba(27,122,69,0.06)]">
        <div className="mx-auto flex h-full max-w-[820px] items-center justify-between gap-2 px-3">
          <button
            type="button"
            onClick={onBackToShelf}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#c6e0cf] bg-[#f2fbf5] px-3 text-xs sm:text-sm font-extrabold text-[#1b7a45] hover:bg-[#e4f5ea] active:scale-95 transition cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>పుస్తకాలు</span>
          </button>

          <h1 className="min-w-0 truncate text-center text-sm sm:text-base font-extrabold text-[#17302b]">
            {m.emoji} {m.shortTitle}
          </h1>

          <div className="flex shrink-0 items-center gap-1.5">
            <span
              aria-label={`మొత్తం నక్షత్రాలు ${totalStars}`}
              className="inline-flex h-9 items-center gap-1 rounded-full border-2 border-[#f0c64d] bg-[#fff5d6] px-2.5 text-xs font-extrabold text-[#5c3e00] tabular-nums whitespace-nowrap"
            >
              <span>⭐</span>
              <span>{totalStars}</span>
            </span>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#c6e0cf] bg-white px-2.5 text-xs font-extrabold text-[#17302b] hover:bg-[#eef8f1] active:scale-95 transition cursor-pointer whitespace-nowrap"
              aria-label="సెమిస్టర్ మరియు ప్రత్యేక విభాగాలు"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#1b7a45]" />
              <span>{semester === 'sem1' ? m.sem1Short : m.sem2Short}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Voice Setup Banner */}
      {voiceBanner && (
        <div className="mx-auto mt-2.5 w-full max-w-[820px] px-3">{voiceBanner}</div>
      )}

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[820px] flex-1 px-3 pt-4 pb-28 space-y-4">
        {/* Illustrated Subject Hero Banner */}
        <section className="overflow-hidden rounded-[28px] border-2 border-[#cbe4d4] bg-white shadow-[0_5px_0_#d5e6dc]">
          <div className={`relative h-40 sm:h-48 w-full bg-gradient-to-b ${m.cardStrip}`}>
            <img
              src={SUBJECT_COVERS[subject]}
              alt={m.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#123321]/85 via-[#123321]/30 to-transparent" />
            <div className="absolute right-3 top-3">
              <SpeakButton text={m.speakIntro} lang={m.speakLang} size="sm" showSpeed />
            </div>
            <div className="absolute bottom-0 inset-x-0 p-4 text-white">
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#17302b]">
                  {m.emoji} {visibleLessons.length} {subject === 'english' ? 'Units' : 'పాఠాలు'}
                </span>
                {subject === 'maths' && (
                  <span className="inline-flex items-center rounded-full bg-[#ffc83d] px-2.5 py-0.5 text-[11px] font-extrabold text-[#3c2a00]">
                    తెలుగు & English
                  </span>
                )}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold leading-tight drop-shadow">
                {m.title}
              </h2>
              <p className="text-xs font-medium text-white/90">{m.subtitle}</p>
            </div>
          </div>

          {/* Separate TB & WB Progress Bars + Suri Cheer Sticker */}
          <div className="space-y-3 bg-[#f8fcfa] p-3.5 border-t border-[#e3efe7]">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div>
                <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-[#1f5c99]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5" />
                    <span>Text Book</span>
                  </span>
                  <span className="tabular-nums">
                    {tbDoneSteps}/{tbTotalSteps} ({tbPct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#dceaf7]">
                  <div
                    className="h-full rounded-full bg-[#2466a8] transition-all duration-300"
                    style={{width: `${tbPct}%`}}
                  />
                </div>
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-[#1b7a45]">
                  <span className="inline-flex items-center gap-1">
                    <PencilLine className="h-3.5 w-3.5" />
                    <span>Work Book</span>
                  </span>
                  <span className="tabular-nums">
                    {wbDoneSteps}/{wbTotalSteps} ({wbPct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#d8eedf]">
                  <div
                    className="h-full rounded-full bg-[#1b7a45] transition-all duration-300"
                    style={{width: `${wbPct}%`}}
                  />
                </div>
              </div>
            </div>

            <SuriCheerSticker message={m.cheerTip} tone="cheer" compact />
          </div>
        </section>

        {/* ALWAYS-VISIBLE Chunky 3D 2-Column Semester Switcher */}
        <div
          role="tablist"
          aria-label="సెమిస్టర్ ఎంపిక"
          className="grid grid-cols-2 gap-1.5 rounded-[22px] border-2 border-[#cde3d5] bg-[#eef8f1] p-1.5 shadow-[0_3px_0_#d4e6da]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={semester === 'sem1'}
            onClick={() => setSemester('sem1')}
            className={`flex min-h-[48px] items-center justify-between gap-1.5 rounded-2xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              semester === 'sem1'
                ? 'bg-[#2466a8] text-white shadow-[0_3px_0_#164473]'
                : 'bg-white text-[#2c4f6e] border border-[#cfe0f0] hover:bg-[#edf5ff]'
            }`}
          >
            <span className="truncate">
              {semester === 'sem1' ? '✅ ' : ''}సెమిస్టర్ – 1
            </span>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                semester === 'sem1'
                  ? 'bg-white/20 text-white'
                  : 'bg-[#edf5ff] text-[#2466a8]'
              }`}
            >
              {sem1Lessons.length > 0 ? `${sem1Lessons.length} పాఠాలు` : 'త్వరలో'}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={semester === 'sem2'}
            onClick={() => setSemester('sem2')}
            className={`flex min-h-[48px] items-center justify-between gap-1.5 rounded-2xl px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
              semester === 'sem2'
                ? 'bg-[#1b7a45] text-white shadow-[0_3px_0_#11522e]'
                : 'bg-white text-[#145a32] border border-[#c5e2d0] hover:bg-[#eef8f1]'
            }`}
          >
            <span className="truncate">
              {semester === 'sem2' ? '✅ ' : ''}సెమిస్టర్ – 2
            </span>
            <span
              className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                semester === 'sem2'
                  ? 'bg-white/20 text-white'
                  : 'bg-[#eef8f1] text-[#1b7a45]'
              }`}
            >
              {sem2Lessons.length > 0 ? `${sem2Lessons.length} పాఠాలు` : 'త్వరలో'}
            </span>
          </button>
        </div>

        {visibleLessons.length === 0 ? (
          <section className="rounded-[28px] border-2 border-[#cbe4d4] bg-white p-6 text-center shadow-[0_4px_0_#d4e6da] space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e6f4ea] text-[#0d734c]">
              <Clock className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-extrabold text-[#17302b]">{m.comingSoonTitle}</h3>
            <p className="mx-auto max-w-md text-xs sm:text-sm font-medium text-[#4f6a5c]">
              {m.comingSoonBody}
            </p>
            {semester === 'sem1' && sem2Lessons.length > 0 && (
              <button
                type="button"
                onClick={() => setSemester('sem2')}
                className="mt-1 inline-flex min-h-[46px] items-center justify-center rounded-2xl bg-[#1b7a45] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:translate-y-0.5 transition cursor-pointer"
              >
                {m.backToSem2Label}
              </button>
            )}
          </section>
        ) : (
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleLessons.map((lesson, idx) => {
              const tbLesson = getTextbookLesson(lesson.id);
              const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
              const tbDone = tbLesson
                ? tbLesson.steps.filter(
                    (s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`],
                  ).length
                : 0;
              const wbDone = lesson.steps.filter(
                (s) => completedMap[`${lesson.id}:${s.id}`],
              ).length;
              const wbTotal = lesson.steps.length;
              const level = levels[lesson.id];
              const coverUrl = getLessonCoverUrl(lesson.id, subject);

              return (
                <article
                  key={lesson.id}
                  className="overflow-hidden rounded-[28px] border-2 border-[#cbe4d4] bg-white flex flex-col shadow-[0_5px_0_#d5e6dc]"
                >
                  {/* Real AP SCERT Textbook Cover Preview */}
                  <div
                    className={`relative h-48 w-full bg-gradient-to-b ${m.cardStrip} p-2 flex items-center justify-center border-b border-[#edf3ef]`}
                  >
                    <img
                      src={coverUrl}
                      alt={lesson.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-2xl bg-white object-contain p-1 shadow-xs"
                    />

                    {/* Circular numbered chapter badge */}
                    <span className="absolute left-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#17302b] text-xs font-extrabold text-white shadow-sm tabular-nums">
                      {idx + 1}
                    </span>

                    {/* Month pill */}
                    <span className="absolute right-3 top-3 rounded-full border border-[#d6e8dc] bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-[#2b4d3e] shadow-xs">
                      {lesson.month}
                    </span>

                    {/* Optional self-check level badge */}
                    {level && (
                      <span
                        title={level}
                        className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f0c64d] bg-white/95 text-base shadow-sm"
                      >
                        {LEVEL_EMOJI[level]}
                      </span>
                    )}
                  </div>

                  {/* Lesson Info & Two Chunky 3D Buttons */}
                  <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                    <div>
                      <p className="text-[11px] font-extrabold text-[#1b7a45]">
                        {lesson.number} · {lesson.focusBadge}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-extrabold leading-snug text-[#17302b]">
                        {cleanDisplayTitle(lesson.title)}
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#4f6a5c] line-clamp-2">
                        {cleanDisplayTitle(lesson.subtitle)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => onSelectLesson(lesson, tbLesson ? 'tb' : 'wb')}
                        disabled={!tbLesson}
                        className={`flex min-h-[52px] flex-col items-center justify-center rounded-2xl px-2 py-2 text-white transition cursor-pointer ${
                          tbLesson
                            ? 'bg-[#2466a8] shadow-[0_4px_0_#164473] hover:bg-[#1e5892] active:translate-y-0.5 active:shadow-none'
                            : 'bg-[#94b1cf] cursor-not-allowed opacity-70'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold leading-none">
                          <BookOpen className="h-4 w-4 shrink-0" />
                          <span>{m.tbBtnLabel}</span>
                        </span>
                        <span className="mt-1 text-[10px] font-bold text-white/90 tabular-nums">
                          Text Book · {tbLesson ? `${tbDone}/${tbTotal}` : 'త్వరలో'}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectLesson(lesson, 'wb')}
                        className="flex min-h-[52px] flex-col items-center justify-center rounded-2xl bg-[#1b7a45] px-2 py-2 text-white shadow-[0_4px_0_#11522e] transition hover:bg-[#156337] active:translate-y-0.5 active:shadow-none cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-extrabold leading-none">
                          <PencilLine className="h-4 w-4 shrink-0" />
                          <span>{m.wbBtnLabel}</span>
                        </span>
                        <span className="mt-1 text-[10px] font-bold text-white/90 tabular-nums">
                          Work Book · {wbDone}/{wbTotal}
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      {/* Slide-up Sheet: Semester Switcher + Front Matter + Misconceptions */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#17302b]/45 backdrop-blur-[2px] sm:items-center"
          onClick={() => setSheetOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={`${m.title} — సెమిస్టర్ మరియు విభాగాలు`}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[460px] max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl animate-pop-in sm:rounded-[28px] space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-extrabold text-[#17302b]">
                {m.emoji} {m.shortTitle} — విభాగాలు
              </h2>
              <button
                type="button"
                autoFocus
                onClick={() => setSheetOpen(false)}
                aria-label="మూసివేయి"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#eef5f0] text-[#355543] hover:bg-[#dcebe1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Semester Switcher */}
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold text-[#4f6a5c]">సెమిస్టర్ ఎంచుకోండి</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSemester('sem1');
                    setSheetOpen(false);
                  }}
                  className={`rounded-2xl border-2 py-2.5 px-3 text-xs font-extrabold transition cursor-pointer ${
                    semester === 'sem1'
                      ? 'border-[#2466a8] bg-[#2466a8] text-white'
                      : 'border-[#cfe0f0] bg-[#f4f9ff] text-[#244b73]'
                  }`}
                >
                  సెమిస్టర్ – 1 ({sem1Lessons.length > 0 ? sem1Lessons.length : 'త్వరలో'})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSemester('sem2');
                    setSheetOpen(false);
                  }}
                  className={`rounded-2xl border-2 py-2.5 px-3 text-xs font-extrabold transition cursor-pointer ${
                    semester === 'sem2'
                      ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                      : 'border-[#c5e2d0] bg-[#eef8f1] text-[#145a32]'
                  }`}
                >
                  సెమిస్టర్ – 2 ({sem2Lessons.length > 0 ? sem2Lessons.length : 'త్వరలో'})
                </button>
              </div>
            </div>

            {/* Front Matter Links */}
            {onOpenFrontMatter && m.frontMatterItems.length > 0 && (
              <div className="space-y-1.5">
                <p className="text-xs font-extrabold text-[#4f6a5c]">
                  ముఖచిత్రం & ప్రత్యేక విభాగాలు
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {m.frontMatterItems.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setSheetOpen(false);
                        onOpenFrontMatter(item.id);
                      }}
                      className={`flex items-center gap-2 rounded-2xl border bg-white px-3 py-2.5 text-left text-xs font-extrabold transition cursor-pointer ${m.quickBtn}`}
                    >
                      <span className="text-base shrink-0">{item.emoji}</span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Misconceptions Button */}
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenMisconceptions(subject);
              }}
              className="w-full flex items-center justify-between gap-2 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
            >
              <span>💡 అపోహల పోస్టర్లు ({m.posterCount})</span>
              <span className="rounded-lg bg-white px-2.5 py-0.5 text-xs border border-[#f2c6d5]">
                తెరవండి →
              </span>
            </button>
          </section>
        </div>
      )}

      <BooksSuriGuide context={subject} />
      <BrandCompactFooter />
    </div>
  );
};

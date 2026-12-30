import {ArrowLeft, BookOpen, PencilLine, Search, X} from 'lucide-react';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import {BRAND} from '../lib/brand';
import {cleanDisplayTitle} from '../lib/displayTitle';
import {getLessonCoverUrl} from '../lib/lessonCovers';
import {SUBJECT_COVERS} from '../lib/subjectCovers';
import type {SubjectId, UnitLesson} from '../types/curriculum';
import {BooksSuriGuide} from './BooksSuriGuide';
import {BrandCompactFooter} from './brand/SignatureFooter';

export interface LastLessonInfo {
  lesson: UnitLesson;
  mode: 'tb' | 'wb';
}

interface BooksShelfViewProps {
  teluguLessons: UnitLesson[];
  englishLessons: UnitLesson[];
  mathsLessons: UnitLesson[];
  completedMap: Record<string, boolean>;
  totalStars: number;
  lastLesson?: LastLessonInfo | null;
  streakDays?: number;
  onBackHome: () => void;
  onSelectSubject: (subject: SubjectId) => void;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  voiceBanner?: React.ReactNode;
}

const SUBJECT_CARDS: {
  id: SubjectId;
  emoji: string;
  title: string;
  subtitle: string;
  searchLabel: string;
  cardBorder: string;
  cardShadow: string;
  headerBg: string;
  badgeClass: string;
  btnClass: string;
}[] = [
  {
    id: 'telugu',
    emoji: '📖',
    title: 'తెలుగు లోగిలి – 2',
    subtitle: 'పాఠాలు 9–18 · తెలుగు పాఠ్యపుస్తకం & వర్క్‌బుక్',
    searchLabel: 'తెలుగు Telugu',
    cardBorder: 'border-[#efc58c] hover:border-[#d4933b]',
    cardShadow: 'shadow-[0_6px_0_#e6c391]',
    headerBg: 'from-[#fff4e4] to-[#ffe6c4]',
    badgeClass: 'bg-[#fff7eb] text-[#794411] border-[#efc58c]',
    btnClass: 'bg-[#d97706] shadow-[0_4px_0_#9a5304] hover:bg-[#c26804]',
  },
  {
    id: 'english',
    emoji: '🔤',
    title: 'English – Blossoms – 2',
    subtitle: 'Units 3–6 · Stories, Rhymes & Workbook',
    searchLabel: 'English Blossoms ఇంగ్లీష్',
    cardBorder: 'border-[#b9d7f5] hover:border-[#2466a8]',
    cardShadow: 'shadow-[0_6px_0_#abc9ea]',
    headerBg: 'from-[#edf4ff] to-[#dbe9fc]',
    badgeClass: 'bg-[#f4f9ff] text-[#1d5a99] border-[#b9d7f5]',
    btnClass: 'bg-[#2466a8] shadow-[0_4px_0_#164473] hover:bg-[#1e5892]',
  },
  {
    id: 'maths',
    emoji: '🔢',
    title: 'Maths Magic – 2 (గణితంతో గమ్మత్తు)',
    subtitle: 'Units 4–9 · తెలుగు & English రెండూ కలిపి',
    searchLabel: 'Maths Magic గణితం Telugu English',
    cardBorder: 'border-[#f2c6d5] hover:border-[#d43f73]',
    cardShadow: 'shadow-[0_6px_0_#e6b4c6]',
    headerBg: 'from-[#fff0f6] to-[#fce1ec]',
    badgeClass: 'bg-[#fff6fa] text-[#b42c5c] border-[#f2c6d5]',
    btnClass: 'bg-[#d43f73] shadow-[0_4px_0_#98244d] hover:bg-[#bc3362]',
  },
];

function computeSubjectProgress(
  lessons: UnitLesson[],
  completedMap: Record<string, boolean>,
) {
  let tbDone = 0;
  let tbTotal = 0;
  let wbDone = 0;
  let wbTotal = 0;

  for (const lesson of lessons) {
    wbTotal += lesson.steps.length;
    wbDone += lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;

    const tb = getTextbookLesson(lesson.id);
    if (tb) {
      tbTotal += getTextbookStepCount(lesson.id);
      tbDone += tb.steps.filter(
        (s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`],
      ).length;
    }
  }

  return {tbDone, tbTotal, wbDone, wbTotal, lessonCount: lessons.length};
}

export const BooksShelfView: React.FC<BooksShelfViewProps> = ({
  teluguLessons,
  englishLessons,
  mathsLessons,
  completedMap,
  totalStars,
  lastLesson,
  streakDays = 0,
  onBackHome,
  onSelectSubject,
  onSelectLesson,
  voiceBanner,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const lessonsBySubject: Record<SubjectId, UnitLesson[]> = useMemo(
    () => ({
      telugu: teluguLessons,
      english: englishLessons,
      maths: mathsLessons,
    }),
    [teluguLessons, englishLessons, mathsLessons],
  );

  const progressMap = useMemo(
    () => ({
      telugu: computeSubjectProgress(teluguLessons, completedMap),
      english: computeSubjectProgress(englishLessons, completedMap),
      maths: computeSubjectProgress(mathsLessons, completedMap),
    }),
    [teluguLessons, englishLessons, mathsLessons, completedMap],
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const all = [...teluguLessons, ...englishLessons, ...mathsLessons];
    return all.filter((lesson) => {
      const tb = getTextbookLesson(lesson.id);
      const cardMeta = SUBJECT_CARDS.find((c) => c.id === lesson.subject);
      const haystack = [
        lesson.title,
        lesson.subtitle,
        lesson.number,
        lesson.month,
        lesson.focusBadge,
        tb?.title ?? '',
        tb?.subtitle ?? '',
        cardMeta?.title ?? '',
        cardMeta?.searchLabel ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, teluguLessons, englishLessons, mathsLessons]);

  const trimmedQuery = query.trim();

  return (
    <div className="min-h-screen bg-[#f4f9f5] text-[#17302b] flex flex-col">
      {/* Locked 52px Sticky Top Ribbon */}
      <header className="sticky top-0 z-30 h-[52px] w-full border-b border-[#cde3d5] bg-white/95 backdrop-blur-sm shadow-[0_2px_8px_rgba(27,122,69,0.06)]">
        <div className="mx-auto flex h-full max-w-[820px] items-center justify-between gap-2 px-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full border border-[#c6e0cf] bg-[#f2fbf5] px-3 text-xs sm:text-sm font-extrabold text-[#1b7a45] hover:bg-[#e4f5ea] active:scale-95 transition cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" />
            <span>హోమ్</span>
          </button>

          <h1 className="min-w-0 truncate text-center text-sm sm:text-base font-extrabold text-[#17302b]">
            📚 పాఠ్య పుస్తకాలు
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
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label={searchOpen ? 'శోధన మూసివేయి' : 'పాఠం వెతకండి'}
              aria-expanded={searchOpen}
              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                searchOpen
                  ? 'border-[#1b7a45] bg-[#1b7a45] text-white'
                  : 'border-[#c6e0cf] bg-white text-[#1b7a45] hover:bg-[#eef8f1]'
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Voice Setup Banner */}
      {voiceBanner && (
        <div className="mx-auto mt-2.5 w-full max-w-[820px] px-3">{voiceBanner}</div>
      )}

      {/* Main Shelf Content */}
      <main className="mx-auto w-full max-w-[820px] flex-1 px-3 pt-4 pb-28 space-y-4">
        {/* Live Search Panel */}
        {searchOpen && (
          <section className="rounded-[24px] border-2 border-[#b9dfc6] bg-white p-3.5 shadow-[0_4px_0_#d5e8dc] space-y-3 animate-pop-in">
            <div className="flex items-center gap-2 rounded-2xl border border-[#c6e0cf] bg-[#f7fbf8] px-3 py-2 focus-within:border-[#1b7a45] focus-within:bg-white">
              <Search className="h-4 w-4 shrink-0 text-[#4f6a5c]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="పాఠం పేరు, నెంబర్, నెల లేదా సబ్జెక్ట్ వెతకండి..."
                className="w-full min-w-0 bg-transparent text-sm font-bold text-[#17302b] placeholder:text-[#6f877b] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="శోధన క్లియర్ చేయి"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#e3efe7] text-[#355543] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {trimmedQuery ? (
              searchResults.length > 0 ? (
                <div className="space-y-2">
                  <p className="px-1 text-[11px] font-extrabold text-[#4f6a5c]">
                    {searchResults.length} పాఠాలు కనిపించాయి
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {searchResults.map((lesson) => {
                      const tb = getTextbookLesson(lesson.id);
                      const cardMeta = SUBJECT_CARDS.find((c) => c.id === lesson.subject)!;
                      const wbDone = lesson.steps.filter(
                        (s) => completedMap[`${lesson.id}:${s.id}`],
                      ).length;
                      const tbDone = tb
                        ? tb.steps.filter(
                            (s) =>
                              s.card.type !== 'continued' &&
                              completedMap[`tb:${lesson.id}:${s.id}`],
                          ).length
                        : 0;
                      const tbTotal = tb ? getTextbookStepCount(lesson.id) : 0;

                      return (
                        <div
                          key={lesson.id}
                          className="flex items-center gap-3 rounded-2xl border-2 border-[#d6e8dc] bg-[#fafdfb] p-2.5 shadow-xs"
                        >
                          <img
                            src={getLessonCoverUrl(lesson.id, lesson.subject)}
                            alt={lesson.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-14 w-16 shrink-0 rounded-xl border border-[#d6e8dc] bg-white object-contain p-0.5"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold">
                              <span
                                className={`rounded-full border px-2 py-0.5 ${cardMeta.badgeClass}`}
                              >
                                {cardMeta.emoji} {lesson.number}
                              </span>
                              <span className="text-[#5a7568]">{lesson.month}</span>
                            </div>
                            <p className="mt-0.5 truncate text-sm font-extrabold text-[#17302b]">
                              {cleanDisplayTitle(lesson.title)}
                            </p>
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              {tb && (
                                <button
                                  type="button"
                                  onClick={() => onSelectLesson(lesson, 'tb')}
                                  className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#2466a8] px-3 py-1.5 text-xs font-extrabold text-white shadow-[0_3px_0_#164473] hover:bg-[#1e5892] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
                                >
                                  <BookOpen className="h-3.5 w-3.5 shrink-0" />
                                  <span>చదవండి</span>
                                  <span className="tabular-nums opacity-90">
                                    {tbDone}/{tbTotal}
                                  </span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => onSelectLesson(lesson, 'wb')}
                                className="inline-flex min-h-[38px] items-center gap-1 rounded-xl bg-[#1b7a45] px-3 py-1.5 text-xs font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
                              >
                                <PencilLine className="h-3.5 w-3.5 shrink-0" />
                                <span>ఆడండి ⭐</span>
                                <span className="tabular-nums opacity-90">
                                  {wbDone}/{lesson.steps.length}
                                </span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <p className="py-4 text-center text-xs font-bold text-[#5a7568]">
                  “{trimmedQuery}” కోసం పాఠాలు కనిపించలేదు. మరో పదం ప్రయత్నించండి.
                </p>
              )
            ) : (
              <p className="px-1 text-xs font-semibold text-[#5a7568]">
                ఉదాహరణ: చిచ్చుబుడ్డి, Festivals, Time, Unit 4, Jan
              </p>
            )}
          </section>
        )}

        {/* Joyful Suri & Subbu Greeting Hero */}
        <section className="relative overflow-hidden rounded-[28px] border-2 border-[#b9dfc6] bg-gradient-to-br from-[#e7f8ee] via-[#fffdf4] to-[#fff0c8] p-4 shadow-[0_5px_0_#cbe3d4]">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND.suriSubbuImg}
              alt="సూరి & సుబ్బు"
              className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 rounded-2xl border-2 border-[#d9aa45] bg-[#fff8e1] object-cover shadow-sm"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center rounded-full bg-white/95 border border-[#b9dfc6] px-2.5 py-0.5 text-[11px] font-extrabold text-[#1b7a45]">
                  AP SCERT · 2వ తరగతి · సెమిస్టర్ – 2
                </span>
                {streakDays > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0c2] border border-[#f0c64d] px-2.5 py-0.5 text-[11px] font-extrabold text-[#6b4400]">
                    🔥 {streakDays} రోజులు
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold leading-tight text-[#17302b]">
                హలో పిల్లలూ!
              </h2>
              <p className="text-sm sm:text-base font-extrabold text-[#1b7a45]">
                ఏ పుస్తకం చదువుదాం?
              </p>
            </div>
          </div>
        </section>

        {/* 1-Tap Continue Learning Card */}
        {lastLesson && (
          <section className="rounded-[26px] border-2 border-[#f0c766] bg-gradient-to-r from-[#fff9e6] to-[#ffefbf] p-3.5 shadow-[0_5px_0_#e5c16a]">
            <p className="mb-2 text-xs font-extrabold text-[#6b4400]">
              ✨ మళ్ళీ చదువుదాం
            </p>
            <div className="flex items-center gap-3">
              <img
                src={getLessonCoverUrl(lastLesson.lesson.id, lastLesson.lesson.subject)}
                alt={lastLesson.lesson.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-16 w-20 shrink-0 rounded-2xl border border-[#e5c16a] bg-white object-contain p-1 shadow-xs"
              />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold text-[#7a4e00]">
                  {lastLesson.lesson.number} · {lastLesson.lesson.month}
                </p>
                <p className="truncate text-sm sm:text-base font-extrabold text-[#17302b]">
                  {cleanDisplayTitle(lastLesson.lesson.title)}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectLesson(lastLesson.lesson, lastLesson.mode)}
                  className={`mt-2 inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl px-4 py-1.5 text-xs sm:text-sm font-extrabold text-white active:translate-y-0.5 active:shadow-none transition cursor-pointer ${
                    lastLesson.mode === 'tb'
                      ? 'bg-[#2466a8] shadow-[0_3px_0_#164473] hover:bg-[#1e5892]'
                      : 'bg-[#1b7a45] shadow-[0_3px_0_#11522e] hover:bg-[#156337]'
                  }`}
                >
                  {lastLesson.mode === 'tb' ? (
                    <>
                      <BookOpen className="h-4 w-4 shrink-0" />
                      <span>చదవండి</span>
                    </>
                  ) : (
                    <>
                      <PencilLine className="h-4 w-4 shrink-0" />
                      <span>ఆడండి ⭐</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 3 Vibrant 3D Storybook Subject Cards */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SUBJECT_CARDS.map((card, idx) => {
            const stats = progressMap[card.id];
            const tbPct = stats.tbTotal > 0 ? Math.round((stats.tbDone / stats.tbTotal) * 100) : 0;
            const wbPct = stats.wbTotal > 0 ? Math.round((stats.wbDone / stats.wbTotal) * 100) : 0;
            const isThirdCentered =
              idx === 2
                ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[400px] lg:col-span-1 lg:max-w-none'
                : '';

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectSubject(card.id)}
                className={`group flex flex-col overflow-hidden rounded-[28px] border-2 bg-white text-left transition hover:-translate-y-0.5 active:translate-y-0.5 cursor-pointer ${card.cardBorder} ${card.cardShadow} ${isThirdCentered}`}
              >
                <div
                  className={`relative h-52 w-full bg-gradient-to-b ${card.headerBg} overflow-hidden border-b border-[#edf3ef]`}
                >
                  <img
                    src={SUBJECT_COVERS[card.id]}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-extrabold shadow-sm bg-white/95 ${card.badgeClass}`}
                  >
                    <span>{card.emoji}</span>
                    <span>{lessonsBySubject[card.id].length} పాఠాలు</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 space-y-3">
                  <div>
                    <h2 className="text-lg font-extrabold leading-snug text-[#17302b]">
                      {card.title}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[#4f6a5c]">{card.subtitle}</p>
                  </div>

                  {/* Separate Text Book & Work Book Progress Bars */}
                  <div className="space-y-2 rounded-2xl border border-[#e6f0ea] bg-[#f8fcfa] p-3">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[11px] font-extrabold text-[#1f5c99]">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          <span>Text Book</span>
                        </span>
                        <span className="tabular-nums">
                          {stats.tbDone}/{stats.tbTotal} ({tbPct}%)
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
                          {stats.wbDone}/{stats.wbTotal} ({wbPct}%)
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

                  <div
                    className={`flex min-h-[46px] w-full items-center justify-center rounded-2xl py-2.5 text-sm font-extrabold text-white transition group-hover:brightness-105 ${card.btnClass}`}
                  >
                    తెరవండి →
                  </div>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      <BooksSuriGuide context="shelf" />
      <BrandCompactFooter />
    </div>
  );
};

import {Square, Volume2, X} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {
  cycleSpeechRate,
  getSpeechSnapshot,
  isAppMuted,
  playChime,
  speakText,
  stopSpeech,
  type SpeechRate,
} from '../lib/audio';
import {BRAND} from '../lib/brand';
import {dispatchGlobalToast} from '../lib/displayTitle';

export type BooksGuideContext =
  | 'shelf'
  | 'telugu'
  | 'english'
  | 'maths'
  | 'lesson'
  | 'front-matter'
  | 'misconceptions';

const SPEED_CHIP: Record<SpeechRate, {label: string; className: string}> = {
  0.5: {
    label: '🐢 నెమ్మది',
    className: 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80] hover:bg-[#dceeff]',
  },
  1: {
    label: '▶ సాధారణం',
    className: 'border-[#b9dfc6] bg-[#f2fbf5] text-[#145a32] hover:bg-[#e1f4e7]',
  },
  1.5: {
    label: '🐇 వేగం',
    className: 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900] hover:bg-[#ffefc2]',
  },
};

const GUIDE_TIPS: Record<
  BooksGuideContext,
  {title: string; line1: string; line2: string; lang: 'te-IN' | 'en-IN'}
> = {
  shelf: {
    title: 'సూరి & సుబ్బు · పుస్తకాల గైడ్',
    line1: 'ఇక్కడ మన 2వ తరగతి తెలుగు, ఇంగ్లీష్, గణితం పుస్తకాలు ఉన్నాయి!',
    line2: 'నచ్చిన పుస్తకం తెరవండి. సెర్చ్‌లో చదవండి లేదా ఆడండి ⭐ బటన్ నొక్కండి!',
    lang: 'te-IN',
  },
  telugu: {
    title: 'సూరి & సుబ్బు · తెలుగు లోగిలి గైడ్',
    line1: 'పైన సెమిస్టర్ – 1 / సెమిస్టర్ – 2 బటన్లతో పాఠాలను చూడండి!',
    line2: 'నీలం చదవండి బటన్‌తో పాఠ్యపుస్తకం, ఆకుపచ్చ ఆడండి ⭐ బటన్‌తో వర్క్‌బుక్ ఆడండి!',
    lang: 'te-IN',
  },
  english: {
    title: 'Suri & Subbu · English Blossoms Guide',
    line1: 'Tap the blue Read button to open the Text Book stories and rhymes!',
    line2: 'Tap the green Play ⭐ button to play fun Workbook games and win stars!',
    lang: 'en-IN',
  },
  maths: {
    title: 'సూరి & సుబ్బు · గణితం గైడ్',
    line1: 'Maths Magic లో తెలుగు మరియు ఇంగ్లీష్ రెండూ కలిపి సులభంగా నేర్చుకోవచ్చు!',
    line2: 'నీలం చదవండి బటన్‌తో అర్థం చేసుకోండి, ఆకుపచ్చ ఆడండి ⭐ బటన్‌తో ప్రాక్టీస్ చేయండి!',
    lang: 'te-IN',
  },
  lesson: {
    title: 'సూరి & సుబ్బు · పాఠం గైడ్',
    line1: 'చిన్న స్పీకర్ బటన్ నొక్కితే పదాలు/వరుసలు మెరుస్తూ వినిపిస్తాయి!',
    line2: 'వేగం మార్చడానికి 🐢 నెమ్మది, ▶ సాధారణం, 🐇 వేగం బటన్ నొక్కండి!',
    lang: 'te-IN',
  },
  'front-matter': {
    title: 'సూరి & సుబ్బు · ప్రత్యేక విభాగం గైడ్',
    line1: 'ఇక్కడ ముఖచిత్రం, విషయసూచిక, గీతాలు మరియు పట్టికలు ఉన్నాయి.',
    line2: 'చిన్న స్పీకర్ బటన్ నొక్కి వినండి. పూర్తయ్యాక వెనుకకు వెళ్ళండి!',
    lang: 'te-IN',
  },
  misconceptions: {
    title: 'సూరి & సుబ్బు · అపోహల పోస్టర్ గైడ్',
    line1: 'ఇక్కడ పిల్లలు సాధారణంగా చేసే చిన్న పొరపాట్లను సరైన రీతిలో చూపించాం.',
    line2: 'పోస్టర్‌ను చూస్తూ చిన్న స్పీకర్ బటన్‌తో వివరణ వినండి!',
    lang: 'te-IN',
  },
};

type Point = {x: number; y: number};
const SIZE = 50;

const clamp = (p: Point): Point => ({
  x: Math.max(6, Math.min(window.innerWidth - SIZE - 6, p.x)),
  y: Math.max(58, Math.min(window.innerHeight - SIZE - 48, p.y)),
});

const initialPos = (): Point =>
  clamp({
    x: window.innerWidth - SIZE - 12,
    y: window.innerHeight - SIZE - 54,
  });

interface BooksSuriGuideProps {
  context: BooksGuideContext;
}

export const BooksSuriGuide: React.FC<BooksSuriGuideProps> = ({context}) => {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<Point>(initialPos);
  const moved = useRef(false);
  const drag = useRef<{start: Point; origin: Point; didMove: boolean} | null>(null);
  const suppressClick = useRef(false);
  const speech = useSpeechState();
  const sourceId = `books-suri-guide-${context}`;
  const isActive = speech.sourceId === sourceId && speech.status !== 'idle';
  const tip = GUIDE_TIPS[context];
  const speedMeta = SPEED_CHIP[speech.rate] ?? SPEED_CHIP[1];

  useEffect(() => {
    setOpen(false);
    return () => {
      if (getSpeechSnapshot().sourceId?.startsWith('books-suri-guide-')) {
        stopSpeech();
      }
    };
  }, [context]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (getSpeechSnapshot().sourceId === sourceId) stopSpeech();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, sourceId]);

  useEffect(() => {
    const onResize = () => setPos((p) => (moved.current ? clamp(p) : initialPos()));
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleClose = () => {
    if (getSpeechSnapshot().sourceId === sourceId) stopSpeech();
    setOpen(false);
  };

  const handleSpeak = () => {
    if (isActive) {
      stopSpeech();
      return;
    }
    if (isAppMuted()) {
      window.dispatchEvent(new CustomEvent('dmb-sound-muted'));
      dispatchGlobalToast('🔇 శబ్దం ఆఫ్‌లో ఉంది. పైన ఉన్న స్పీకర్ ఆన్ చేయండి.');
      return;
    }
    speakText(`${tip.line1} ${tip.line2}`, tip.lang, dispatchGlobalToast, {sourceId});
  };

  const handleCycleSpeed = () => {
    const next = cycleSpeechRate();
    playChime('tap');
    dispatchGlobalToast(SPEED_CHIP[next].label);
  };

  return (
    <>
      <button
        type="button"
        style={{left: pos.x, top: pos.y, width: SIZE, height: SIZE, touchAction: 'none'}}
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          suppressClick.current = false;
          drag.current = {start: {x: e.clientX, y: e.clientY}, origin: pos, didMove: false};
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !e.isPrimary) return;
          const dx = e.clientX - d.start.x;
          const dy = e.clientY - d.start.y;
          if (!d.didMove && Math.hypot(dx, dy) < 6) return;
          d.didMove = true;
          moved.current = true;
          setPos(clamp({x: d.origin.x + dx, y: d.origin.y + dy}));
        }}
        onPointerUp={(e) => {
          const d = drag.current;
          if (!d || !e.isPrimary) return;
          if (d.didMove) {
            suppressClick.current = true;
            setPos((p) =>
              clamp({
                ...p,
                x: p.x + SIZE / 2 < window.innerWidth / 2 ? 8 : window.innerWidth - SIZE - 8,
              }),
            );
          }
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
          suppressClick.current = true;
        }}
        onClick={() => {
          if (suppressClick.current) {
            suppressClick.current = false;
            return;
          }
          playChime('tap');
          setOpen(true);
        }}
        aria-label="సూరి సుబ్బు సహాయం — నొక్కండి లేదా జరపండి"
        title="సూరి సుబ్బు సహాయం"
        className="fixed z-30 flex items-center justify-center overflow-hidden rounded-full border-[3px] border-[#d9aa45] bg-[#fff5d9] shadow-[0_4px_14px_rgba(25,76,48,0.28)] cursor-grab active:cursor-grabbing transition-transform hover:scale-105 active:scale-95"
      >
        <img
          src={BRAND.suriImg}
          alt=""
          draggable={false}
          className="pointer-events-none h-full w-full object-cover object-top"
        />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#17302b]/40 backdrop-blur-[2px] p-4"
          onClick={handleClose}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-label={tip.title}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[360px] rounded-[28px] border-2 border-[#d9b363] bg-gradient-to-b from-[#fff9e6] to-white p-4 text-[#17302b] shadow-2xl animate-pop-in space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#1b7a45]">{tip.title}</h3>
              <button
                type="button"
                autoFocus
                onClick={handleClose}
                aria-label="మూసివేయి"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#4a6658] hover:bg-[#eef6f1] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2.5 text-sm font-semibold leading-relaxed text-[#1f3b2e]">
              <div className="flex items-start gap-2.5">
                <img
                  src={BRAND.suriImg}
                  alt="సూరి"
                  className="h-11 w-11 shrink-0 rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] object-cover object-top shadow-sm"
                />
                <div className="flex-1 rounded-2xl rounded-tl-sm border border-[#d5e8d8] bg-[#f2fbf5] p-3">
                  <p className="text-[11px] font-extrabold text-[#1b7a45] mb-0.5">సూరి</p>
                  <p>{tip.line1}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 flex-row-reverse">
                <img
                  src={BRAND.subbuImg}
                  alt="సుబ్బు"
                  className="h-11 w-11 shrink-0 rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] object-cover object-top shadow-sm"
                />
                <div className="flex-1 rounded-2xl rounded-tr-sm border border-[#f0d99e] bg-[#fff9e8] p-3">
                  <p className="text-[11px] font-extrabold text-[#8a5d00] mb-0.5">సుబ్బు</p>
                  <p>{tip.line2}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCycleSpeed}
                aria-label={`వేగం ${speedMeta.label} — మార్చడానికి నొక్కండి`}
                className={`shrink-0 rounded-2xl border px-3 py-2.5 text-xs font-extrabold transition active:scale-95 cursor-pointer whitespace-nowrap ${speedMeta.className}`}
              >
                {speedMeta.label}
              </button>
              <button
                type="button"
                onClick={handleSpeak}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] active:translate-y-0.5 cursor-pointer"
              >
                {isActive ? <Square className="h-4 w-4 fill-current" /> : <Volume2 className="h-4 w-4" />}
                <span>{isActive ? 'ఆపండి' : 'వినండి'}</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </>
  );
};

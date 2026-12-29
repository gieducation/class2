import {Square, Volume2, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {useSpeechState} from '../hooks/useSpeechState';
import {cycleSpeechRate, playChime, speakText, stopSpeech} from '../lib/audio';
import {BRAND} from '../lib/brand';

export type BooksGuideContext =
  | 'shelf'
  | 'telugu'
  | 'english'
  | 'maths'
  | 'lesson'
  | 'front-matter'
  | 'misconceptions';

const GUIDE_TIPS: Record<BooksGuideContext, {title: string; line1: string; line2: string; lang: 'te-IN' | 'en-IN'}> = {
  shelf: {
    title: 'సూరి · పుస్తకాల గైడ్',
    line1: 'ఇక్కడ మన 2వ తరగతి తెలుగు, ఇంగ్లీష్, గణితం పుస్తకాలు ఉన్నాయి!',
    line2: 'మీకు నచ్చిన పుస్తకాన్ని నొక్కండి. లేదా పైన సెర్చ్ బటన్‌తో ఏ పాఠాన్నైనా వెంటనే వెతకండి!',
    lang: 'te-IN',
  },
  telugu: {
    title: 'సూరి · తెలుగు లోగిలి గైడ్',
    line1: 'సెమిస్టర్ – 2 లోని ప్రతి పాఠానికి నిజమైన పుస్తక చిత్రంతో కార్డు ఉంది!',
    line2: 'నీలం బటన్ నొక్కి Text Book చదవండి, ఆకుపచ్చ బటన్ నొక్కి Work Book ఆటలు ఆడండి!',
    lang: 'te-IN',
  },
  english: {
    title: 'Suri · English Blossoms Guide',
    line1: 'Tap the blue Text Book button to read stories and rhymes with voice!',
    line2: 'Tap the green Work Book button to play fun games and earn gold stars!',
    lang: 'en-IN',
  },
  maths: {
    title: 'సూరి · గణితం గైడ్',
    line1: 'Maths Magic లో తెలుగు మరియు ఇంగ్లీష్ రెండూ కలిపి నేర్చుకోవచ్చు!',
    line2: 'Text Book లో సులభంగా అర్థం చేసుకోండి, Work Book లో ఆటలతో ప్రాక్టీస్ చేయండి!',
    lang: 'te-IN',
  },
  lesson: {
    title: 'సూరి · పాఠం గైడ్',
    line1: 'పైన ఉన్న ట్యాబ్‌తో పాఠ్యపుస్తకం, వర్క్‌బుక్ మధ్య ఎప్పుడైనా మారవచ్చు.',
    line2: 'స్పీకర్ బటన్ నొక్కి వినండి. నెమ్మదిగా వినాలంటే 0.5x ఎంచుకోండి!',
    lang: 'te-IN',
  },
  'front-matter': {
    title: 'సూరి · ప్రత్యేక విభాగం గైడ్',
    line1: 'ఇక్కడ ముఖచిత్రం, విషయసూచిక, గీతాలు మరియు పట్టికలు ఉన్నాయి.',
    line2: 'విభాగాన్ని ఎంచుకుని చదవండి. పూర్తయ్యాక వెనుకకు వెళ్ళండి!',
    lang: 'te-IN',
  },
  misconceptions: {
    title: 'సూరి · అపోహల పోస్టర్ గైడ్',
    line1: 'ఇక్కడ పిల్లలు సాధారణంగా చేసే చిన్న పొరపాట్లను సరైన రీతిలో చూపించాం.',
    line2: 'పోస్టర్‌ను జాగ్రత్తగా చూసి స్పీకర్ బటన్‌తో వివరణ వినండి!',
    lang: 'te-IN',
  },
};

interface BooksSuriGuideProps {
  context: BooksGuideContext;
}

export const BooksSuriGuide: React.FC<BooksSuriGuideProps> = ({context}) => {
  const [open, setOpen] = useState(false);
  const speech = useSpeechState();
  const sourceId = `books-suri-guide-${context}`;
  const isActive = speech.sourceId === sourceId && speech.status !== 'idle';
  const tip = GUIDE_TIPS[context];

  useEffect(() => {
    setOpen(false);
  }, [context]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        if (isActive) stopSpeech();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isActive]);

  const handleClose = () => {
    if (isActive) stopSpeech();
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          playChime('tap');
          setOpen(true);
        }}
        aria-label="సూరి సహాయం"
        title="సూరి సహాయం"
        className="fixed bottom-[calc(env(safe-area-inset-bottom)+50px)] right-3 z-30 flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#d9aa45] bg-[#fff5d9] shadow-[0_4px_14px_rgba(25,76,48,0.28)] transition hover:scale-105 active:scale-95 cursor-pointer"
      >
        <img src={BRAND.suriImg} alt="" draggable={false} className="h-full w-full object-cover object-top" />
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

            <img
              src={BRAND.suriImg}
              alt="సూరి"
              className="mx-auto h-20 w-20 rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] object-cover object-top"
            />

            <div className="space-y-2 text-sm font-semibold leading-relaxed text-[#1f3b2e]">
              <p className="rounded-2xl border border-[#d5e8d8] bg-[#f2fbf5] p-3">{tip.line1}</p>
              <p className="rounded-2xl border border-[#f0d99e] bg-[#fff9e8] p-3">{tip.line2}</p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  cycleSpeechRate();
                  playChime('tap');
                }}
                aria-label={`స్పీడ్ ${speech.rate}x — మార్చడానికి నొక్కండి`}
                className={`shrink-0 rounded-2xl border px-3.5 py-2.5 text-xs font-extrabold tabular-nums transition active:scale-95 cursor-pointer ${
                  speech.rate === 0.5
                    ? 'border-[#9ec8eb] bg-[#edf6ff] text-[#184f80]'
                    : speech.rate === 1.5
                      ? 'border-[#f0c766] bg-[#fff8e1] text-[#6e4900]'
                      : 'border-[#b9dfc6] bg-[#f2fbf5] text-[#145a32]'
                }`}
              >
                {speech.rate}x
              </button>
              <button
                type="button"
                onClick={() =>
                  isActive
                    ? stopSpeech()
                    : speakText(`${tip.line1} ${tip.line2}`, tip.lang, undefined, {sourceId})
                }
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

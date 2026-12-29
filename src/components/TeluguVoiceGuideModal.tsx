import {CheckCircle2, RefreshCw, Volume2, X} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {playChime, refreshVoicesAndCheck, speakText} from '../lib/audio';

interface TeluguVoiceGuideModalProps {
  open: boolean;
  onClose: () => void;
  onResolved?: (bestTeLabel: string) => void;
  onToast?: (msg: string) => void;
}

const STEPS = [
  {
    num: 1,
    title: 'ఫోన్ సెట్టింగ్స్ తెరవండి',
    detail: 'Settings → Accessibility / System → Text-to-speech output',
  },
  {
    num: 2,
    title: 'Google వాయిస్ ఎంచుకోండి',
    detail: 'Preferred engine → Speech Services by Google',
  },
  {
    num: 3,
    title: 'తెలుగు డౌన్‌లోడ్ చేయండి',
    detail: '⚙️ Settings → Install voice data → తెలుగు (India)',
  },
];

export const TeluguVoiceGuideModal: React.FC<TeluguVoiceGuideModalProps> = ({
  open,
  onClose,
  onResolved,
  onToast,
}) => {
  const [status, setStatus] = useState<'idle' | 'ready' | 'missing' | 'unsupported'>('idle');
  const [bestLabel, setBestLabel] = useState('');

  useEffect(() => {
    if (!open) {
      setStatus('idle');
      setBestLabel('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleCheckAndTest = () => {
    playChime('tap');
    const summary = refreshVoicesAndCheck();

    if (!summary.supported) {
      setStatus('unsupported');
      setBestLabel('');
      return;
    }

    if (summary.teCount > 0) {
      setStatus('ready');
      setBestLabel(summary.bestTeLabel);
      speakText(
        'నమస్తే పిల్లలు! తెలుగు వాయిస్ ఇప్పుడు చక్కగా పనిచేస్తోంది.',
        'te-IN',
        onToast,
        {sourceId: 'telugu-voice-guide-test', toggle: false},
      );
      onResolved?.(summary.bestTeLabel);
      return;
    }

    setStatus('missing');
    setBestLabel('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#17302b]/50 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="telugu-voice-guide-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[420px] max-h-[90dvh] overflow-y-auto rounded-[28px] border-2 border-[#f0c766] bg-[#fffdf5] p-5 shadow-2xl space-y-4 animate-pop-in"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 min-w-0">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#fff0c4] text-[#6e4900] border border-[#f0c766]">
              <Volume2 className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2
                id="telugu-voice-guide-title"
                className="text-lg font-extrabold leading-snug text-[#17302b]"
              >
                తెలుగు వాయిస్ సెటప్
              </h2>
              <p className="text-xs font-bold text-[#6e4900]">
                ఒక్కసారి ఇన్‌స్టాల్ చేస్తే ఆఫ్‌లైన్‌లో కూడా పనిచేస్తుంది
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="మూసివేయి"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f5eed8] text-[#5c3e00] hover:bg-[#ebdcb0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="rounded-2xl border border-[#f0d99e] bg-[#fff7dc] px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-[#5c3e00]">
          బ్రౌజర్‌లు ఫోన్ వాయిస్ ప్యాక్‌ను ఆటోమేటిక్‌గా డౌన్‌లోడ్ చేయలేవు. ఈ 3 చిన్న స్టెప్స్ చేస్తే యాప్ వెంటనే ఉత్తమ తెలుగు వాయిస్‌ను గుర్తిస్తుంది:
        </p>

        <ol className="space-y-2.5">
          {STEPS.map((step) => (
            <li
              key={step.num}
              className="flex items-start gap-3 rounded-2xl border border-[#e6d9b3] bg-white px-3.5 py-3 shadow-xs"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1b7a45] text-xs font-extrabold text-white tabular-nums">
                {step.num}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-[#17302b] leading-snug">
                  {step.title}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[#4f6a5c] leading-relaxed">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {status === 'ready' && (
          <div className="flex items-start gap-2 rounded-2xl border-2 border-[#7ac796] bg-[#e6f4ea] px-3.5 py-3 text-xs font-extrabold text-[#145a32]">
            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
            <p className="leading-snug">
              🎉 తెలుగు వాయిస్ సిద్ధంగా ఉంది!
              {bestLabel && (
                <span className="block mt-0.5 font-semibold text-[#1b7a45]">
                  {bestLabel}
                </span>
              )}
            </p>
          </div>
        )}

        {status === 'missing' && (
          <div className="rounded-2xl border border-[#f0c766] bg-[#fff5d6] px-3.5 py-3 text-xs font-bold leading-relaxed text-[#6e4900]">
            ఇంకా తెలుగు వాయిస్ కనిపించలేదు. డౌన్‌లోడ్ పూర్తయిన తర్వాత Chrome ను ఒకసారి మళ్ళీ తెరిచి చెక్ చేయండి.
          </div>
        )}

        {status === 'unsupported' && (
          <div className="rounded-2xl border border-[#f0c766] bg-[#fff5d6] px-3.5 py-3 text-xs font-bold leading-relaxed text-[#6e4900]">
            ఈ బ్రౌజర్‌లో వాయిస్ సదుపాయం లేదు. దయచేసి Google Chrome లో తెరవండి.
          </div>
        )}

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={handleCheckAndTest}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1b7a45] px-4 py-3 text-sm font-extrabold text-white shadow-[0_3px_0_#11522e] hover:bg-[#156337] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
          >
            <RefreshCw className="h-4 w-4 shrink-0" />
            <span>మళ్ళీ చెక్ చేసి టెస్ట్ చెయ్యి</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border border-[#d6e4dc] bg-white px-4 py-2.5 text-sm font-extrabold text-[#355543] hover:bg-[#f2f8f4] transition cursor-pointer"
          >
            {status === 'ready' ? 'పూర్తయింది' : 'సరే, తర్వాత చేస్తాను'}
          </button>
        </div>
      </div>
    </div>
  );
};

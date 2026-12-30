import React from 'react';
import {BRAND} from '../lib/brand';

export type SuriTone = 'cheer' | 'hint' | 'celebrate';

interface SuriCheerStickerProps {
  message: string;
  tone?: SuriTone;
  compact?: boolean;
}

const TONE_CLASSES: Record<SuriTone, string> = {
  cheer: 'border-[#b9dfc6] bg-[#eefaf2] text-[#145a32]',
  hint: 'border-[#f0c766] bg-[#fff9e6] text-[#5c3e00]',
  celebrate: 'border-[#f2b8cb] bg-[#fff2f6] text-[#9c1d4c]',
};

export const SuriCheerSticker: React.FC<SuriCheerStickerProps> = ({
  message,
  tone = 'cheer',
  compact = false,
}) => {
  const toneClass = TONE_CLASSES[tone];

  return (
    <div className="flex items-center gap-2">
      <img
        src={BRAND.suriSubbuImg}
        alt="సూరి & సుబ్బు"
        className={`shrink-0 rounded-full border-2 border-[#d9aa45] bg-[#fff5d9] object-cover shadow-xs ${
          compact ? 'h-8 w-8' : 'h-11 w-11'
        }`}
      />
      <p
        className={`rounded-2xl rounded-bl-md ${toneClass} ${
          compact
            ? 'border px-2.5 py-1.5 text-[11px] sm:text-xs font-bold leading-snug'
            : 'border-2 px-3 py-2 text-xs sm:text-sm font-extrabold leading-snug'
        }`}
      >
        {message}
      </p>
    </div>
  );
};

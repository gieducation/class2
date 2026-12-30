export type SpeechLang = 'te-IN' | 'en-IN';

const TELUGU_RE = /[\u0C00-\u0C7F]/;
const LATIN_WORD_RE = /[A-Za-z]{2,}/;

/** True when a string contains BOTH Telugu script and at least one English word. */
export function isBilingualText(text: string): boolean {
  if (!text) return false;
  return TELUGU_RE.test(text) && LATIN_WORD_RE.test(text);
}

/**
 * Splits a bilingual string into separate Telugu-friendly and English-friendly
 * text for clean single-language voice playback while keeping shared numbers/math.
 */
export function splitBilingualForSpeech(text: string): {
  te: string;
  en: string;
  isBilingual: boolean;
} {
  const clean = text.trim();
  if (!clean) return {te: '', en: '', isBilingual: false};

  const hasTe = TELUGU_RE.test(clean);
  const hasEn = LATIN_WORD_RE.test(clean);
  if (!(hasTe && hasEn)) {
    return {
      te: hasTe ? clean : '',
      en: hasEn ? clean : hasTe ? '' : clean,
      isBilingual: false,
    };
  }

  // Case 1: Explicit " / " separator between Telugu and English clauses.
  if (clean.includes(' / ')) {
    const parts = clean
      .split(' / ')
      .map((p) => p.trim())
      .filter(Boolean);
    const teParts: string[] = [];
    const enParts: string[] = [];
    for (const part of parts) {
      const pTe = TELUGU_RE.test(part);
      const pEn = LATIN_WORD_RE.test(part);
      if (pTe && !pEn) {
        teParts.push(part);
      } else if (pEn && !pTe) {
        enParts.push(part);
      } else if (pTe && pEn) {
        const sub = stripInlineOtherScript(part);
        if (sub.te) teParts.push(sub.te);
        if (sub.en) enParts.push(sub.en);
      } else {
        teParts.push(part);
        enParts.push(part);
      }
    }
    const te = teParts.join('. ').trim();
    const en = enParts.join('. ').trim();
    if (te && en) return {te, en, isBilingual: true};
  }

  // Case 2: Explicit " · " separator (common in titles, labels, and tables).
  if (clean.includes(' · ')) {
    const parts = clean
      .split(' · ')
      .map((p) => p.trim())
      .filter(Boolean);
    const teParts: string[] = [];
    const enParts: string[] = [];
    for (const part of parts) {
      const pTe = TELUGU_RE.test(part);
      const pEn = LATIN_WORD_RE.test(part);
      if (pTe && !pEn) {
        teParts.push(part);
      } else if (pEn && !pTe) {
        enParts.push(part);
      } else if (pTe && pEn) {
        const sub = stripInlineOtherScript(part);
        if (sub.te) teParts.push(sub.te);
        if (sub.en) enParts.push(sub.en);
      } else {
        teParts.push(part);
        enParts.push(part);
      }
    }
    const te = teParts.join('. ').trim();
    const en = enParts.join('. ').trim();
    if (te && en) return {te, en, isBilingual: true};
  }

  // Case 3: Inline pairs like "పులులు/Tigers" or "వంద (Hundred)" or mixed lines.
  const stripped = stripInlineOtherScript(clean);
  return {
    te: stripped.te || clean,
    en: stripped.en || clean,
    isBilingual: Boolean(stripped.te && stripped.en && stripped.te !== stripped.en),
  };
}

function stripInlineOtherScript(input: string): {te: string; en: string} {
  // Handle compact "word/word" tokens like "బంతి/Ball" or "100/Hundred" cleanly.
  const compactTe = input
    .replace(/([\u0C00-\u0C7F]+)\s*\/\s*([A-Za-z][A-Za-z'’-]*)/g, '$1')
    .replace(/([A-Za-z][A-Za-z'’-]*)\s*\/\s*([\u0C00-\u0C7F]+)/g, '$2')
    // Remove parenthetical English glosses from Telugu speech
    .replace(/\(\s*[A-Za-z0-9\s,'’&\-–/]+\s*\)/g, (m) =>
      /[A-Za-z]{2,}/.test(m) ? '' : m,
    )
    // Remove remaining standalone English words (keep short symbols like WS/Q1/H/T/O/A/B/C and digits)
    .replace(/\b[A-Za-z][A-Za-z'’-]{2,}\b/g, '')
    .replace(/[/|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?:;])/g, '$1')
    .replace(/^[\s.,·:;–-]+|[\s·:;–-]+$/g, '')
    .trim();

  const compactEn = input
    .replace(/([\u0C00-\u0C7F]+)\s*\/\s*([A-Za-z][A-Za-z'’-]*)/g, '$2')
    .replace(/([A-Za-z][A-Za-z'’-]*)\s*\/\s*([\u0C00-\u0C7F]+)/g, '$1')
    // Remove Telugu script runs while keeping English, digits, and math operators
    .replace(/[\u0C00-\u0C7F]+/g, ' ')
    // Clean empty brackets left behind after removing Telugu
    .replace(/\(\s*[,/·\s]*\)/g, '')
    .replace(/[/|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?:;])/g, '$1')
    .replace(/^[\s.,·:;–-]+|[\s·:;–-]+$/g, '')
    .trim();

  return {te: compactTe, en: compactEn};
}

/** Returns only the Telugu or English reading text from a possibly bilingual string. */
export function extractSpeechText(text: string, targetLang: SpeechLang): string {
  const split = splitBilingualForSpeech(text);
  if (targetLang.startsWith('te')) return split.te || text.trim();
  return split.en || text.trim();
}

/** Maps an array of lines into clean Telugu-only or English-only speech lines. */
export function extractSpeechItems(items: string[], targetLang: SpeechLang): string[] {
  return items.map((line) => extractSpeechText(line, targetLang));
}

/** True if any item in an array or the joined text contains both Telugu and English. */
export function hasBilingualContent(text?: string, items?: string[]): boolean {
  const combined = items && items.length > 0 ? items.join(' ') : (text ?? '');
  return isBilingualText(combined);
}

/**
 * Display-only helpers to keep kid-facing headings clean without mutating src/data/**.
 */
export function cleanDisplayTitle(raw: string): string {
  if (!raw) return raw;
  return raw
    .replace(/\s*\(\s*(?:TB|WB|WS)?\s*(?:pp?|pages?)\.?\s*\d+(?:\s*[–\-–]\s*\d+)?(?:\s*[,;&]\s*(?:WB|TB|pp?\.?)\s*\d+(?:\s*[–\-–]\s*\d+)?)*\s*\)/gi, '')
    .replace(/\s*·\s*(?:TB|WB)?\s*(?:pp?|pages?)\.?\s*\d+(?:\s*[–\-–]\s*\d+)?/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Cleans stray emojis/decorative markers from a rhyme verse line strictly for speech playback.
 */
export function cleanVerseForSpeech(line: string): string {
  return line
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, ' ')
    .replace(/[^\S\r\n]+/g, ' ')
    .trim();
}

/**
 * Returns true if the string contains Telugu Unicode script characters.
 */
export function hasTeluguScript(text: string): boolean {
  return /[\u0C00-\u0C7F]/.test(text);
}

/**
 * Emits a global toast event so components without an explicit onToast callback
 * still display muted and missing-Telugu-voice notices reliably.
 */
export function dispatchGlobalToast(msg: string): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('dmb-toast', {detail: msg}));
  }
}

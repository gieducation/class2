import {getTextbookLesson} from '../data/textbookIndex';
import type {SubjectId} from '../types/curriculum';
import {assetUrl} from './assetUrl';
import {SUBJECT_COVERS} from './subjectCovers';

/**
 * Real AP SCERT Class 2 textbook cover / opening illustration for every Telugu, English, and Maths lesson.
 * All paths resolve under /public/ and are wrapped via assetUrl() for GitHub Pages subpath safety.
 */
export const LESSON_COVER_PATHS: Record<string, string> = {
  // తెలుగు లోగిలి – 2 (Lessons 9–18)
  'te-l09': '/images/textbook/telugu/l09/rhyme_scene.jpg',
  'te-l10': '/images/textbook/telugu/l10/rhyme_scene.jpg',
  'te-l11': '/images/textbook/telugu/l11/rhyme_scene.jpg',
  'te-l12': '/images/textbook/telugu/l12/rhyme_scene.jpg',
  'te-l13': '/images/textbook/telugu/l13/rhyme_scene.jpg',
  'te-l14': '/images/textbook/telugu/l14/rhyme_scene.jpg',
  'te-l15': '/images/textbook/telugu/l15/rhyme_scene.jpg',
  'te-l16': '/images/textbook/telugu/l16/rhyme_scene.jpg',
  'te-l17': '/images/textbook/telugu/l17/rhyme_scene.jpg',
  'te-l18': '/images/textbook/telugu/l18/seasons_wheel.jpg',

  // English Blossoms – 2 (Units 3.1–6.2)
  'en-u3-1': '/images/textbook/english/u3_1/interact_basket.jpg',
  'en-u3-2': '/images/textbook/english/u3_2/interact_planting.jpg',
  'en-u4-1': '/images/textbook/english/u4_1/interact_diwali.jpg',
  'en-u4-2': '/images/textbook/english/u4_2/interact_party.jpg',
  'en-u5-1': '/images/textbook/english/u5_1/interact_village.jpg',
  'en-u5-2': '/images/textbook/english/u5_2/interact_helpers.jpg',
  'en-u6-1': '/images/textbook/english/u6_1/interact_fair.jpg',
  'en-u6-2': '/images/textbook/english/u6_2/interact_vehicles.jpg',

  // Maths Magic – 2 · గణితంతో గమ్మత్తు (Units 4–9)
  'ma-u4': '/images/textbook/maths/u4/deva_kiddy_bank.jpg',
  'ma-u5': '/images/textbook/maths/u5/suraiah_coconuts.jpg',
  'ma-u6': '/images/textbook/maths/u6/group_game.jpg',
  'ma-u7': '/images/textbook/maths/u7/subbaiah_rope.jpg',
  'ma-u8': '/images/textbook/maths/u8/season_spring.jpg',
  'ma-u9': '/images/textbook/maths/u9/radha_birthday.jpg',
};

/**
 * Returns the real AP SCERT lesson cover URL:
 * 1. Explicit LESSON_COVER_PATHS mapping wrapped with assetUrl()
 * 2. First step.card.image found in the lesson's textbook module
 * 3. Subject storybook cover fallback
 */
export function getLessonCoverUrl(lessonId: string, subject: SubjectId): string {
  const mapped = LESSON_COVER_PATHS[lessonId];
  if (mapped) {
    return assetUrl(mapped);
  }

  const tbLesson = getTextbookLesson(lessonId);
  if (tbLesson) {
    for (const step of tbLesson.steps) {
      const card = step.card as {image?: string};
      if (card && typeof card.image === 'string' && card.image.trim()) {
        return assetUrl(card.image);
      }
    }
  }

  return SUBJECT_COVERS[subject];
}

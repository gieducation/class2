import {assetUrl} from './assetUrl';
import type {SubjectId} from '../types/curriculum';

/**
 * Cohesive storybook cover illustrations for the 3 Class 2 subjects (Telugu, English, Maths).
 * Resolved via assetUrl() so both root ("/") and GitHub Pages subpaths ("/<repo>/") work seamlessly.
 */
export const SUBJECT_COVERS: Record<SubjectId, string> = {
  telugu: assetUrl('/images/covers/telugu.jpg'),
  english: assetUrl('/images/covers/english.jpg'),
  maths: assetUrl('/images/covers/maths.jpg'),
};

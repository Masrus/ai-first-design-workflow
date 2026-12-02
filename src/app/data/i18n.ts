import type { Language } from '../types';

/** Shorthand for a bilingual string: T('Hello', 'Привет'). */
export const T = (en: string, ru: string): Record<Language, string> => ({ en, ru });

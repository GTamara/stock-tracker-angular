export const AVAILABLE_LANGUAGES = [
  'en',
  'ru'
] as const;

export type Language = typeof AVAILABLE_LANGUAGES[number];

export function isLanguageType (lang: string | null): lang is Language {
  return !!lang && AVAILABLE_LANGUAGES.includes(lang as Language);
}


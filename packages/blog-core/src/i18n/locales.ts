/** Languages the core ships interface texts for. */
export type Locale = 'es' | 'en';

/** Each language written in itself, for the language switcher. */
export const localeNames: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
};

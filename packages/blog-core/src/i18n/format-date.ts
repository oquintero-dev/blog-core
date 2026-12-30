import type { Locale } from './locales.ts';

/**
 * Formats in UTC because frontmatter dates are midnight UTC: with the local
 * time zone of the Americas they would show the previous day.
 */
export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

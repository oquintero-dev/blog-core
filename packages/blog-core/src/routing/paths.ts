import type { Locale } from '../i18n/locales.ts';

/** "/posts" in Spanish -> "/es/posts/". */
export function localizedPath(locale: Locale, path: `/${string}`): string {
  const trimmed = path.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${locale}/${trimmed}/` : `/${locale}/`;
}

export const postPath = (locale: Locale, slug: string) => localizedPath(locale, `/posts/${slug}`);

export const tagPath = (locale: Locale, tag: string) =>
  localizedPath(locale, `/tags/${slugify(tag)}`);

export const feedPath = (locale: Locale) => `/${locale}/rss.xml`;

/** "Programación en C++" -> "programacion-en-cplusplus". */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replaceAll('+', 'plus')
    .replaceAll('#', 'sharp')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
}

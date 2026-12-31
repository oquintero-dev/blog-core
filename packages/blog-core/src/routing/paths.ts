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

/**
 * Value of `aria-current` for a navigation link: "page" on the linked page
 * itself and "true" on the pages below it, e.g. a post inside "/posts".
 */
export function currentState(
  currentPath: string,
  href: string,
  homeHref: string,
): 'page' | 'true' | undefined {
  if (currentPath === href) return 'page';
  // Every page is below the home page: marking it everywhere would say nothing.
  return href !== homeHref && currentPath.startsWith(href) ? 'true' : undefined;
}

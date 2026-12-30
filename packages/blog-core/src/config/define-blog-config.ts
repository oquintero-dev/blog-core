import type { Locale } from '../i18n/locales.ts';
import { defaultUiText, type UiText } from '../i18n/ui-text.ts';
import type { BlogConfig, BlogConfigInput, ThemeColors } from './types.ts';

const defaultColors: ThemeColors = {
  background: '#ffffff',
  text: '#1f2933',
  muted: '#5f6c7b',
  accent: '#1d4ed8',
};

const defaultDarkColors: ThemeColors = {
  background: '#111827',
  text: '#e5e7eb',
  muted: '#9ca3af',
  accent: '#93c5fd',
};

/**
 * Applies the defaults to a site's configuration.
 *
 * The dev server does not type-check, so the rules that would otherwise fail
 * far from their cause are also validated here.
 */
export function defineBlogConfig<const L extends Locale>(input: BlogConfigInput<L>): BlogConfig<L> {
  const { locales, defaultLocale, postsPerPage = 10 } = input;

  if (!locales.includes(defaultLocale)) {
    throw new Error(
      `[blog-core] defaultLocale "${defaultLocale}" is not in locales: ${locales.join(', ')}`,
    );
  }
  if (new Set(locales).size !== locales.length) {
    throw new Error(`[blog-core] locales has duplicates: ${locales.join(', ')}`);
  }
  if (!Number.isInteger(postsPerPage) || postsPerPage < 1) {
    throw new Error(`[blog-core] postsPerPage must be a positive integer, got ${postsPerPage}`);
  }

  const uiText = Object.fromEntries(
    locales.map((locale) => [locale, { ...defaultUiText[locale], ...input.uiText?.[locale] }]),
  ) as Record<L, UiText>;

  return {
    name: input.name,
    description: input.description,
    author: input.author,
    locales,
    defaultLocale,
    postsPerPage,
    navigation: input.navigation ?? [],
    social: input.social ?? [],
    logo: input.logo,
    colors: { ...defaultColors, ...input.colors },
    darkColors: { ...defaultDarkColors, ...input.darkColors },
    analytics: input.analytics ?? { provider: 'none' },
    uiText,
  };
}

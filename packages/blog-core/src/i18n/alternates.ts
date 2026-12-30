import { localizedPath } from '../routing/paths.ts';
import type { Locale } from './locales.ts';

/** Address of the same page in each language. A language without it is left out. */
export type Alternates = Partial<Record<Locale, string>>;

/** For pages that exist in every language under the same path. */
export const alternatesFor = (locales: readonly Locale[], path: `/${string}`): Alternates =>
  Object.fromEntries(locales.map((locale) => [locale, localizedPath(locale, path)]));

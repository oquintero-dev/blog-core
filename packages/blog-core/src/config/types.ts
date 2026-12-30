import type { Locale } from '../i18n/locales.ts';
import type { UiText } from '../i18n/ui-text.ts';

export interface Author {
  name: string;
  url?: string;
}

export interface NavigationItem<L extends Locale = Locale> {
  label: Record<L, string>;
  /** Path without the locale prefix, e.g. "/posts". */
  path: `/${string}`;
}

export interface SocialLink {
  /** Visible name, e.g. "GitHub". */
  label: string;
  url: string;
}

export interface Logo {
  /** Path of a file in the site's public/ folder, e.g. "/logo.svg". */
  src: `/${string}`;
  alt: string;
}

/** Any valid CSS color. */
export interface ThemeColors {
  background: string;
  text: string;
  muted: string;
  accent: string;
}

export type AnalyticsConfig =
  | { provider: 'none' }
  | { provider: 'cloudflare'; token: string }
  | { provider: 'umami'; scriptUrl: string; websiteId: string }
  /** Sets cookies: many countries require asking the visitor for consent first. */
  | { provider: 'google'; measurementId: string };

/** What a site writes in its site.config.ts. */
export interface BlogConfigInput<L extends Locale> {
  name: string;
  description: Record<L, string>;
  author: Author;
  locales: readonly [L, ...L[]];
  /** Must be one of `locales`. */
  defaultLocale: NoInfer<L>;
  /** Default: 10. */
  postsPerPage?: number;
  navigation?: readonly NavigationItem<NoInfer<L>>[];
  social?: readonly SocialLink[];
  logo?: Logo;
  /** Colors of the light theme. */
  colors?: Partial<ThemeColors>;
  /** Colors of the dark theme. They are not derived from `colors`. */
  darkColors?: Partial<ThemeColors>;
  /** Default: no analytics. */
  analytics?: AnalyticsConfig;
  /** Overrides for the interface texts of the core. */
  uiText?: Partial<Record<NoInfer<L>, Partial<UiText>>>;
}

/** The complete configuration the core works with: defaults already applied. */
export interface BlogConfig<L extends Locale = Locale> {
  name: string;
  description: Record<L, string>;
  author: Author;
  locales: readonly [L, ...L[]];
  defaultLocale: L;
  postsPerPage: number;
  navigation: readonly NavigationItem<L>[];
  social: readonly SocialLink[];
  logo: Logo | undefined;
  colors: ThemeColors;
  darkColors: ThemeColors;
  analytics: AnalyticsConfig;
  uiText: Record<L, UiText>;
}

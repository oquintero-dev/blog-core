import type {
  AnalyticsConfig,
  Author,
  BlogConfig,
  Logo,
  SocialLink,
  ThemeColors,
} from '../config/types.ts';
import { feedPath, localizedPath } from '../routing/paths.ts';
import { localeNames, type Locale } from './locales.ts';
import type { UiText } from './ui-text.ts';

/** The site configuration resolved for one locale: what layouts and components receive. */
export interface LocalizedSite {
  locale: Locale;
  name: string;
  description: string;
  author: Author;
  defaultLocale: Locale;
  homeHref: string;
  feedHref: string;
  /** Every language of the site, including the current one. */
  languages: readonly { locale: Locale; name: string; homeHref: string }[];
  navigation: readonly { label: string; href: string }[];
  social: readonly SocialLink[];
  logo: Logo | undefined;
  colors: ThemeColors;
  darkColors: ThemeColors;
  analytics: AnalyticsConfig;
  text: UiText;
}

export function localizeSite<L extends Locale>(
  config: BlogConfig<L>,
  locale: NoInfer<L>,
): LocalizedSite {
  return {
    locale,
    name: config.name,
    description: config.description[locale],
    author: config.author,
    defaultLocale: config.defaultLocale,
    homeHref: localizedPath(locale, '/'),
    feedHref: feedPath(locale),
    languages: config.locales.map((language) => ({
      locale: language,
      name: localeNames[language],
      homeHref: localizedPath(language, '/'),
    })),
    navigation: config.navigation.map(({ label, path }) => ({
      label: label[locale],
      href: localizedPath(locale, path),
    })),
    social: config.social,
    logo: config.logo,
    colors: config.colors,
    darkColors: config.darkColors,
    analytics: config.analytics,
    text: config.uiText[locale],
  };
}

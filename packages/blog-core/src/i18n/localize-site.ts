import type { Author, BlogConfig, Logo, SocialLink, ThemeColors } from '../config/types.ts';
import { localizedPath } from '../routing/paths.ts';
import { localeNames, type Locale } from './locales.ts';
import type { UiText } from './ui-text.ts';

/** The site configuration resolved for one locale: what layouts and components receive. */
export interface LocalizedSite {
  locale: Locale;
  name: string;
  description: string;
  author: Author;
  homeHref: string;
  /** Every language of the site, including the current one. */
  languages: readonly { locale: Locale; name: string; homeHref: string }[];
  navigation: readonly { label: string; href: string }[];
  social: readonly SocialLink[];
  logo: Logo | undefined;
  colors: ThemeColors;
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
    homeHref: localizedPath(locale, '/'),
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
    text: config.uiText[locale],
  };
}

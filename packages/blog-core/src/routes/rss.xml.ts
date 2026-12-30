import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import config from 'virtual:blog-core/config';
import { getPostsIn } from '../content/posts.ts';
import type { Locale } from '../i18n/locales.ts';
import { localizedPath } from '../routing/paths.ts';

export const getStaticPaths = () =>
  config.locales.map((locale) => ({ params: { locale }, props: { locale } }));

export async function GET({ props, site }: APIContext<{ locale: Locale }>) {
  const { locale } = props;
  const posts = await getPostsIn(locale);

  return rss({
    title: config.name,
    description: config.description[locale],
    site: new URL(localizedPath(locale, '/'), site),
    items: posts.map(({ data, href }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      categories: data.tags,
      link: href,
    })),
    customData: `<language>${locale}</language>`,
  });
}

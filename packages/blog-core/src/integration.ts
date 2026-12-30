import { isSatteriProcessor } from '@astrojs/markdown-satteri';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import type { AstroIntegration } from 'astro';
import type { BlogConfig } from './config/types.ts';
import type { Locale } from './i18n/locales.ts';
import { youtubeEmbeds } from './markdown/youtube.ts';
import { localizedPath } from './routing/paths.ts';

const CONFIG_MODULE = 'virtual:blog-core/config';

const routes = {
  '/[locale]': 'home.astro',
  '/[locale]/posts/[...page]': 'post-list.astro',
  '/[locale]/posts/[slug]': 'post.astro',
  '/[locale]/tags': 'tag-list.astro',
  '/[locale]/tags/[tag]/[...page]': 'tag.astro',
  '/[locale]/rss.xml': 'rss.xml.ts',
  '/robots.txt': 'robots.txt.ts',
  '/404': 'not-found.astro',
};

/** Adds every page of the blog to an Astro site. */
export function blogCore<L extends Locale>(config: BlogConfig<L>): AstroIntegration {
  return {
    name: '@oquintero-dev/blog-core',
    hooks: {
      'astro:config:setup': ({
        injectRoute,
        updateConfig,
        addWatchFile,
        config: astroConfig,
        logger,
      }) => {
        if (!astroConfig.site) {
          throw new Error(
            '[blog-core] Set `site` in astro.config.ts to the public URL of the blog: RSS, sitemap and canonical links need it',
          );
        }

        // Restart the dev server when the site's configuration changes.
        addWatchFile(new URL('site.config.ts', astroConfig.root));

        for (const [pattern, file] of Object.entries(routes)) {
          injectRoute({ pattern, entrypoint: `@oquintero-dev/blog-core/routes/${file}` });
        }

        // Added to the site's processor instead of replacing it, to keep the site's own plugins.
        const { processor } = astroConfig.markdown;
        if (isSatteriProcessor(processor)) {
          processor.options.mdastPlugins.push(youtubeEmbeds);
        } else {
          logger.warn('YouTube links are only turned into players with the satteri() processor');
        }

        updateConfig({
          integrations: [react(), sitemapByLocale(config.locales)],
          redirects: { '/': localizedPath(config.defaultLocale, '/') },
          vite: { plugins: [configModule(config)] },
        });
      },
    },
  };
}

/** One sitemap file per language: sitemap-es-0.xml, sitemap-en-0.xml. */
function sitemapByLocale(locales: readonly Locale[]) {
  return sitemap({
    chunks: Object.fromEntries(
      locales.map((locale) => [
        locale,
        (item) =>
          new URL(item.url).pathname.startsWith(localizedPath(locale, '/')) ? item : undefined,
      ]),
    ),
  });
}

/** Lets the pages of the core import the site's configuration. */
function configModule(config: object) {
  const resolvedId = `\0${CONFIG_MODULE}`;
  return {
    name: 'blog-core:config',
    resolveId: (id: string) => (id === CONFIG_MODULE ? resolvedId : undefined),
    load: (id: string) =>
      id === resolvedId ? `export default ${JSON.stringify(config)};` : undefined,
  };
}

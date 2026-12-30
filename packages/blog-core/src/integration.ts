import type { AstroIntegration } from 'astro';
import type { BlogConfig } from './config/types.ts';
import type { Locale } from './i18n/locales.ts';
import { localizedPath } from './routing/paths.ts';

const CONFIG_MODULE = 'virtual:blog-core/config';

const routes = {
  '/[locale]': 'home.astro',
  '/[locale]/posts/[...page]': 'post-list.astro',
  '/[locale]/posts/[slug]': 'post.astro',
  '/[locale]/tags': 'tag-list.astro',
  '/[locale]/tags/[tag]/[...page]': 'tag.astro',
  '/404': 'not-found.astro',
};

/** Adds every page of the blog to an Astro site. */
export function blogCore<L extends Locale>(config: BlogConfig<L>): AstroIntegration {
  return {
    name: '@oquintero-dev/blog-core',
    hooks: {
      'astro:config:setup': ({ injectRoute, updateConfig, addWatchFile, config: astroConfig }) => {
        // Restart the dev server when the site's configuration changes.
        addWatchFile(new URL('site.config.ts', astroConfig.root));

        for (const [pattern, file] of Object.entries(routes)) {
          injectRoute({ pattern, entrypoint: `@oquintero-dev/blog-core/routes/${file}` });
        }

        updateConfig({
          redirects: { '/': localizedPath(config.defaultLocale, '/') },
          vite: { plugins: [configModule(config)] },
        });
      },
    },
  };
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

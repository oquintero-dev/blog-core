import { blogCore } from '@oquintero-dev/blog-core/integration';
import { defineConfig } from 'astro/config';
import siteConfig from './site.config.ts';

export default defineConfig({
  // Placeholder until the demo has its *.pages.dev address.
  site: 'https://example.com',
  integrations: [blogCore(siteConfig)],
});

import { blogCore } from '@oquintero-dev/blog-core/integration';
import { defineConfig } from 'astro/config';
import siteConfig from './site.config.ts';

export default defineConfig({
  integrations: [blogCore(siteConfig)],
});

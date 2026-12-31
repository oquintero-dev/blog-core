import { blogCore } from '@oquintero-dev/blog-core/integration';
import { defineConfig } from 'astro/config';
import siteConfig from './site.config.ts';

export default defineConfig({
  site: 'https://blog-core-demo.oquintero-dev.workers.dev',
  integrations: [blogCore(siteConfig)],
});

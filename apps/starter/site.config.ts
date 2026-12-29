import { defineBlogConfig } from '@oquintero-dev/blog-core';

export default defineBlogConfig({
  name: 'Blog starter',
  description: {
    es: 'Blog de demostración de blog-core.',
    en: 'Demo blog for blog-core.',
  },
  author: { name: 'Octavio Quintero' },
  locales: ['es', 'en'],
  defaultLocale: 'es',
  navigation: [{ label: { es: 'Posts', en: 'Posts' }, path: '/posts' }],
});

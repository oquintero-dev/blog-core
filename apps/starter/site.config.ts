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
  logo: { src: '/logo.svg', alt: '' },
  colors: { accent: '#0f766e' },
  darkColors: { accent: '#5eead4' },
  analytics: { provider: 'cloudflare', token: '6b519cf35f1c4297b4c906e336a400aa' },
  uiText: {
    es: { latestPosts: 'Lo más reciente' },
    en: { latestPosts: 'Fresh posts' },
  },
  navigation: [
    { label: { es: 'Posts', en: 'Posts' }, path: '/posts' },
    { label: { es: 'Etiquetas', en: 'Tags' }, path: '/tags' },
  ],
});

# @oquintero-dev/blog-core

Motor de blog reutilizable para [Astro](https://astro.build): páginas, español/inglés, SEO, RSS, sitemap y modo oscuro. Cada sitio aporta solo su configuración y su contenido.

## Uso

`site.config.ts` define el sitio con `defineBlogConfig()` y `astro.config.ts` lo conecta:

```ts
import { blogCore } from '@oquintero-dev/blog-core/integration';
import { defineConfig } from 'astro/config';
import siteConfig from './site.config.ts';

export default defineConfig({
  site: 'https://example.com',
  integrations: [blogCore(siteConfig)],
});
```

`src/content.config.ts` registra la colección de posts:

```ts
import { definePostsCollection } from '@oquintero-dev/blog-core/content';

export const collections = {
  posts: definePostsCollection(),
};
```

El ejemplo completo está en [`apps/starter`](https://github.com/oquintero-dev/blog-core/tree/main/apps/starter).

## Se publica el código fuente

El paquete contiene los `.ts`, `.tsx` y `.astro` originales, sin compilar: Astro los procesa con Vite al construir el sitio. Node no ejecuta TypeScript dentro de `node_modules`, así que el paquete solo se puede importar desde un proyecto de Astro, no desde un script de Node.

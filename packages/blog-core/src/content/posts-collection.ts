import { defineCollection } from 'astro/content/config';
import { glob } from 'astro/loaders';
import { createPostSchema } from './post-schema.ts';

/**
 * Posts live in src/content/posts/<locale>/<slug>.md, or <slug>/index.md to keep
 * images next to the text. Translations are linked with `translationKey`.
 */
export const definePostsCollection = () =>
  defineCollection({
    loader: glob({ base: './src/content/posts', pattern: ['*/*.md', '*/*/index.md'] }),
    schema: createPostSchema,
  });

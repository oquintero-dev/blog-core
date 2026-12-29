import { defineCollection } from 'astro/content/config';
import { glob } from 'astro/loaders';
import { createPostSchema } from './post-schema.ts';

/**
 * Posts live in src/content/posts/<locale>/<slug>.md. Two files with the same
 * slug in different locales are translations of each other.
 */
export const definePostsCollection = () =>
  defineCollection({
    loader: glob({ base: './src/content/posts', pattern: '*/**/*.md' }),
    schema: createPostSchema,
  });

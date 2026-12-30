import { z } from 'astro/zod';
import { describe, expect, it } from 'vitest';
import { createPostSchema } from '../../src/content/post-schema.ts';

// Astro passes image(); here any object counts as an image.
const schema = createPostSchema({ image: () => z.object({}) as never });
const valid = { title: 'Title', description: 'Description', pubDate: '2026-12-29' };

describe('post schema', () => {
  it('fills in the optional fields', () => {
    expect(schema.parse(valid)).toMatchObject({ tags: [], draft: false });
  });

  it.each(['2026-12-29', new Date('2026-12-29')])('accepts the date %s', (pubDate) => {
    expect(schema.parse({ ...valid, pubDate }).pubDate).toEqual(new Date('2026-12-29'));
  });

  it.each([
    ['an empty date', { pubDate: null }],
    ['a date that does not exist', { pubDate: '2026-02-31' }],
    ['an empty title', { title: '' }],
    ['a misspelled field', { darft: true }],
    ['a cover without alternative text', { cover: { src: {} } }],
  ])('rejects %s', (_case, override) => {
    expect(schema.safeParse({ ...valid, ...override }).success).toBe(false);
  });
});

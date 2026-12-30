import { describe, expect, it } from 'vitest';
import { groupByTag, indexPosts, type PostEntry } from '../../src/content/post-index.ts';

function entry(id: string, data: Partial<PostEntry['data']> = {}): PostEntry {
  return {
    id,
    data: {
      title: id,
      description: 'Description',
      pubDate: new Date('2026-01-01'),
      tags: [],
      draft: false,
      ...data,
    },
  };
}

describe('indexPosts', () => {
  it('sorts from newest to oldest', () => {
    const posts = indexPosts(
      [
        entry('es/old', { pubDate: new Date('2025-01-01') }),
        entry('es/new', { pubDate: new Date('2026-06-01') }),
        entry('es/middle'),
      ],
      ['es'],
    );
    expect(posts.map((post) => post.slug)).toEqual(['new', 'middle', 'old']);
  });

  it('links posts that share a translationKey', () => {
    const posts = indexPosts(
      [
        entry('es/hola', { translationKey: 'hello' }),
        entry('en/hello', { translationKey: 'hello' }),
      ],
      ['es', 'en'],
    );
    const both = { es: '/es/posts/hola/', en: '/en/posts/hello/' };
    expect(posts.map((post) => post.alternates)).toEqual([both, both]);
  });

  it('does not link posts just because their files have the same name', () => {
    const [post] = indexPosts([entry('es/same'), entry('en/same')], ['es', 'en']);
    expect(Object.keys(post?.alternates ?? {})).toHaveLength(1);
  });

  it.each([
    ['a folder that is not a locale', [entry('fr/a')], 'not one of the site locales'],
    ['a name that collides with the pagination', [entry('es/2')], 'just a number'],
    [
      'a repeated translation',
      [entry('es/a', { translationKey: 'k' }), entry('es/b', { translationKey: 'k' })],
      'repeats the translationKey',
    ],
  ])('rejects %s', (_case, entries, message) => {
    expect(() => indexPosts(entries, ['es', 'en'])).toThrow(message);
  });
});

describe('groupByTag', () => {
  it('treats different spellings of a tag as the same one', () => {
    const posts = indexPosts(
      [entry('es/a', { tags: ['Java', 'java'] }), entry('es/b', { tags: ['java', 'Astro'] })],
      ['es'],
    );
    const tags = groupByTag(posts).map(({ slug, label, posts }) => [slug, label, posts.length]);
    expect(tags).toEqual([
      ['astro', 'Astro', 1],
      ['java', 'Java', 2],
    ]);
  });
});

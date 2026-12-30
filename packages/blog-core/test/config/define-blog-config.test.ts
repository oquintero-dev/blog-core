import { describe, expect, it } from 'vitest';
import { defineBlogConfig } from '../../src/index.ts';

const minimal = {
  name: 'Blog',
  description: { es: 'Descripción', en: 'Description' },
  author: { name: 'Author' },
  locales: ['es', 'en'],
  defaultLocale: 'es',
} as const;

describe('defineBlogConfig', () => {
  it('applies the defaults', () => {
    const config = defineBlogConfig(minimal);

    expect(config.postsPerPage).toBe(10);
    expect(config.analytics).toEqual({ provider: 'none' });
    expect(config.navigation).toEqual([]);
    expect(config.uiText.es.tags).toBe('Etiquetas');
  });

  it('overrides single colors and texts without losing the rest', () => {
    const config = defineBlogConfig({
      ...minimal,
      colors: { accent: 'red' },
      uiText: { en: { tags: 'Topics' } },
    });

    expect(config.colors).toMatchObject({ accent: 'red', background: '#ffffff' });
    expect(config.uiText.en).toMatchObject({ tags: 'Topics', nextPage: 'Next page' });
  });

  it.each([
    ['a default locale that is not enabled', { locales: ['en'] }, 'defaultLocale "es"'],
    ['repeated locales', { locales: ['es', 'es'] }, 'duplicates'],
    ['a page size of zero', { postsPerPage: 0 }, 'postsPerPage'],
    ['a fractional page size', { postsPerPage: 2.5 }, 'postsPerPage'],
  ])('rejects %s', (_case, override, message) => {
    // The types forbid some of these, but the dev server does not check types.
    const invalid = { ...minimal, ...override } as unknown as typeof minimal;
    expect(() => defineBlogConfig(invalid)).toThrow(message);
  });
});

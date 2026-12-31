import { describe, expect, it } from 'vitest';
import {
  currentState,
  feedPath,
  localizedPath,
  postPath,
  slugify,
  tagPath,
} from '../../src/routing/paths.ts';

describe('slugify', () => {
  it.each([
    ['Hola Mundo', 'hola-mundo'],
    ['Programación', 'programacion'],
    ['  ¡Año nuevo!  ', 'ano-nuevo'],
    ['Node.js & Astro', 'node-js-astro'],
    ['Java 21', 'java-21'],
  ])('turns "%s" into "%s"', (text, expected) => {
    expect(slugify(text)).toBe(expected);
  });

  it('keeps C, C++ and C# apart', () => {
    expect(['C', 'C++', 'C#'].map(slugify)).toEqual(['c', 'cplusplus', 'csharp']);
  });
});

describe('localized paths', () => {
  it.each(['/posts', '/posts/'] as const)('adds the locale to "%s"', (path) => {
    expect(localizedPath('es', path)).toBe('/es/posts/');
  });

  it('points "/" to the home page of the locale', () => {
    expect(localizedPath('en', '/')).toBe('/en/');
  });

  it('builds the addresses of posts, tags and feeds', () => {
    expect(postPath('es', 'hola-mundo')).toBe('/es/posts/hola-mundo/');
    expect(tagPath('es', 'Guías')).toBe('/es/tags/guias/');
    expect(feedPath('en')).toBe('/en/rss.xml');
  });
});

describe('currentState', () => {
  it.each([
    ['the linked page', '/es/posts/', '/es/posts/', 'page'],
    ['a page below it', '/es/posts/hola-mundo/', '/es/posts/', 'true'],
    ['another section', '/es/tags/', '/es/posts/', undefined],
    ['the home page itself', '/es/', '/es/', 'page'],
    ['the home link on other pages', '/es/posts/', '/es/', undefined],
  ])('marks %s', (_case, currentPath, href, expected) => {
    expect(currentState(currentPath, href, '/es/')).toBe(expected);
  });
});

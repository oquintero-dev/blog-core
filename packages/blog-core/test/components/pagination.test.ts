import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import Pagination from '../../src/components/Pagination.astro';
import { defineBlogConfig, localizeSite } from '../../src/index.ts';

const site = localizeSite(
  defineBlogConfig({
    name: 'Blog',
    description: { en: 'Description' },
    author: { name: 'Author' },
    locales: ['en'],
    defaultLocale: 'en',
  }),
  'en',
);

async function render(currentPage: number, lastPage: number) {
  const container = await AstroContainer.create();
  const address = (page: number) =>
    page >= 1 && page <= lastPage ? `/en/posts/${page}/` : undefined;
  return container.renderToString(Pagination, {
    props: {
      site,
      page: {
        currentPage,
        lastPage,
        url: { prev: address(currentPage - 1), next: address(currentPage + 1) },
      },
    },
  });
}

describe('Pagination', () => {
  it('is hidden when everything fits on one page', async () => {
    expect(await render(1, 1)).not.toContain('<nav');
  });

  it('only links forward on the first page', async () => {
    const html = await render(1, 3);
    expect(html).toContain('href="/en/posts/2/"');
    expect(html).not.toContain('rel="prev"');
  });

  it('links both ways in the middle', async () => {
    const html = await render(2, 3);
    expect(html).toContain('href="/en/posts/1/"');
    expect(html).toContain('href="/en/posts/3/"');
  });

  it('only links back on the last page', async () => {
    const html = await render(3, 3);
    expect(html).toContain('rel="prev"');
    expect(html).not.toContain('rel="next"');
  });
});

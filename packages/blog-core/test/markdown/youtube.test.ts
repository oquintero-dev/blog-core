import { satteri } from '@astrojs/markdown-satteri';
import { describe, expect, it } from 'vitest';
import { toEmbedUrl, youtubeEmbeds } from '../../src/markdown/youtube.ts';

const ID = 'jNQXAC9IVRw';
const PLAYER = `https://www.youtube-nocookie.com/embed/${ID}`;

describe('toEmbedUrl', () => {
  it.each([
    `https://www.youtube.com/watch?v=${ID}`,
    `https://m.youtube.com/watch?list=abc&v=${ID}`,
    `https://youtu.be/${ID}?si=abc`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/live/${ID}`,
  ])('recognizes %s', (address) => {
    expect(toEmbedUrl(address)).toBe(PLAYER);
  });

  it.each([
    ['90', 90],
    ['90s', 90],
    ['1m30s', 90],
    ['1h2m3s', 3723],
  ])('reads the start time %s', (time, seconds) => {
    expect(toEmbedUrl(`https://youtu.be/${ID}?t=${time}`)).toBe(`${PLAYER}?start=${seconds}`);
  });

  it.each([
    'https://www.youtube.com/playlist?list=abc',
    'https://www.youtube.com/watch?v="><script>',
    `https://notyoutube.com/watch?v=${ID}`,
    'not an address',
  ])('ignores %s', (address) => {
    expect(toEmbedUrl(address)).toBeUndefined();
  });
});

describe('Markdown', () => {
  async function render(markdown: string) {
    const renderer = await satteri({ mdastPlugins: [youtubeEmbeds] }).createRenderer({});
    return (await renderer.render(markdown)).code;
  }

  it('turns an address on its own line into a player', async () => {
    expect(await render(`https://youtu.be/${ID}`)).toContain(`src="${PLAYER}"`);
  });

  it.each([`Watch https://youtu.be/${ID} now`, `[Watch](https://youtu.be/${ID})`])(
    'keeps the link in "%s"',
    async (markdown) => {
      const html = await render(markdown);
      expect(html).toContain('<a href');
      expect(html).not.toContain('<iframe');
    },
  );
});

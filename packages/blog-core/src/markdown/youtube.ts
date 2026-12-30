import type { SatteriResolvedOptions } from '@astrojs/markdown-satteri';

/**
 * Turns a YouTube address on a line of its own into a player. Links inside a
 * paragraph, or with their own text, stay as links.
 */
export const youtubeEmbeds = {
  name: 'blog-core:youtube',
  paragraph(node, context) {
    const [child, ...others] = node.children;
    if (child?.type !== 'link' || others.length > 0) return;
    if (!/^(https?:|www\.)/.test(context.textContent(child))) return;

    const embedUrl = toEmbedUrl(child.url);
    if (!embedUrl) return;

    return {
      type: 'html',
      value: `<iframe class="youtube" src="${embedUrl}" title="YouTube" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>`,
    };
  },
} satisfies SatteriResolvedOptions['mdastPlugins'][number];

/** Address of the player, or undefined if the URL is not a YouTube video. */
export function toEmbedUrl(address: string): string | undefined {
  if (!URL.canParse(address)) return undefined;
  const { hostname, pathname, searchParams } = new URL(address);

  let id: string | null | undefined;
  if (hostname === 'youtu.be') {
    id = pathname.slice(1);
  } else if (/^(www\.|m\.)?youtube\.com$/.test(hostname)) {
    id =
      pathname === '/watch'
        ? searchParams.get('v')
        : /^\/(?:shorts|live|embed)\/([^/]+)\/?$/.exec(pathname)?.[1];
  }
  if (!id || !/^[\w-]{11}$/.test(id)) return undefined;

  // youtube-nocookie.com is YouTube's privacy-enhanced player.
  const embedUrl = `https://www.youtube-nocookie.com/embed/${id}`;
  const start = toSeconds(searchParams.get('t') ?? searchParams.get('start') ?? '');
  return start > 0 ? `${embedUrl}?start=${start}` : embedUrl;
}

/** "90", "90s" and "1m30s" -> 90. */
function toSeconds(time: string): number {
  const [, hours = 0, minutes = 0, seconds = 0] =
    /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/.exec(time) ?? [];
  return Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds);
}

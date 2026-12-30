import type { Alternates } from '../i18n/alternates.ts';
import type { Locale } from '../i18n/locales.ts';
import { postPath, slugify } from '../routing/paths.ts';
import type { PostData } from './post-schema.ts';

export interface PostEntry {
  /** "<locale>/<slug>", taken from the file path. */
  id: string;
  data: PostData;
}

export interface Post {
  locale: Locale;
  slug: string;
  href: string;
  data: PostData;
  entry: PostEntry;
  /** This post in every language it is written in, itself included. */
  alternates: Alternates;
}

export interface Tag {
  slug: string;
  label: string;
  posts: Post[];
}

/** Turns the raw entries into posts, newest first. Fails on content that would break the routes. */
export function indexPosts(entries: readonly PostEntry[], locales: readonly Locale[]): Post[] {
  const translations = new Map<string, Alternates>();

  const posts = entries.map((entry): Post => {
    const [folder, slug = ''] = entry.id.split('/');
    const locale = locales.find((candidate) => candidate === folder);
    if (!locale) {
      throw new Error(
        `[blog-core] Post "${entry.id}" is in the folder "${folder}", which is not one of the site locales: ${locales.join(', ')}`,
      );
    }
    if (/^\d+$/.test(slug)) {
      throw new Error(
        `[blog-core] Post "${entry.id}" needs a name that is not just a number: /posts/${slug}/ is a page of the post list`,
      );
    }

    const href = postPath(locale, slug);
    const key = entry.data.translationKey;
    const alternates = (key && translations.get(key)) || {};
    if (alternates[locale]) {
      throw new Error(
        `[blog-core] Post "${entry.id}" repeats the translationKey "${key}" of ${alternates[locale]}`,
      );
    }
    alternates[locale] = href;
    if (key) translations.set(key, alternates);

    return { locale, slug, href, data: entry.data, entry, alternates };
  });

  return posts.sort(
    (a, b) =>
      b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.entry.id.localeCompare(b.entry.id),
  );
}

/** Groups by address, so "Java" and "java" are the same tag. Sorted by name. */
export function groupByTag(posts: readonly Post[]): Tag[] {
  const tags = new Map<string, Tag>();
  for (const post of posts) {
    for (const label of post.data.tags) {
      const slug = slugify(label);
      const tag = tags.get(slug) ?? { slug, label, posts: [] };
      if (!tag.posts.includes(post)) tag.posts.push(post);
      tags.set(slug, tag);
    }
  }
  return [...tags.values()].sort((a, b) => a.label.localeCompare(b.label));
}

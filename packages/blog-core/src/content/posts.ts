import { getCollection } from 'astro:content';
import config from 'virtual:blog-core/config';
import type { Locale } from '../i18n/locales.ts';
import { groupByTag, indexPosts, type PostEntry } from './post-index.ts';

/** Drafts are only visible in the dev server. */
export async function getPosts() {
  // The site declares the collection, so its type is not known here.
  const entries: PostEntry[] = await getCollection(
    'posts',
    ({ data }: PostEntry) => import.meta.env.DEV || !data.draft,
  );
  return indexPosts(entries, config.locales);
}

export async function getPostsIn(locale: Locale) {
  return (await getPosts()).filter((post) => post.locale === locale);
}

export async function getTagsIn(locale: Locale) {
  return groupByTag(await getPostsIn(locale));
}

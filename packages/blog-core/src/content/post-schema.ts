import type { SchemaContext } from 'astro/content/config';
import { z } from 'astro/zod';

// Not z.coerce.date() alone: it turns an empty "pubDate:" (null) into 1970-01-01.
const frontmatterDate = z.union([z.date(), z.iso.date(), z.iso.datetime()]).pipe(z.coerce.date());

/**
 * Frontmatter of a post. Unknown fields are rejected, so a typo such as
 * "darft: true" fails the build instead of publishing the draft.
 */
export const createPostSchema = ({ image }: SchemaContext) =>
  z.strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: frontmatterDate,
    updatedDate: frontmatterDate.optional(),
    tags: z.array(z.string().min(1)).default([]),
    /** Links the translations of a post: the same value in each language. */
    translationKey: z.string().min(1).optional(),
    draft: z.boolean().default(false),
    cover: z.strictObject({ src: image(), alt: z.string() }).optional(),
  });

export type PostData = z.output<ReturnType<typeof createPostSchema>>;

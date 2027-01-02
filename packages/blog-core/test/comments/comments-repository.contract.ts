import { beforeEach, describe, expect, it } from 'vitest';
import type { CommentsRepository } from '../../src/comments/comments-repository.ts';

/** What every adapter must do. `create` returns an empty repository. */
export function commentsRepositoryContract(
  name: string,
  create: () => CommentsRepository | Promise<CommentsRepository>,
) {
  describe(`${name} as CommentsRepository`, () => {
    const post = 'es/hola-mundo';
    let comments: CommentsRepository;

    beforeEach(async () => {
      comments = await create();
    });

    it('stores a comment with its own id and date', async () => {
      const input = { postId: post, author: 'Ana', text: '<b>Hola</b>\n¿qué tal?' };
      const first = await comments.add(input);
      const second = await comments.add(input);

      expect(first).toMatchObject(input);
      expect(first.createdAt).toBeInstanceOf(Date);
      expect(first.id).not.toBe(second.id);
      expect(await comments.listVisible(post)).toEqual([first, second]);
    });

    it('lists only the comments of the post, oldest first', async () => {
      await comments.add({ postId: post, author: 'Ana', text: 'first' });
      await comments.add({ postId: 'en/hello-world', author: 'Bob', text: 'other post' });
      await comments.add({ postId: post, author: 'Eva', text: 'second' });

      const texts = (await comments.listVisible(post)).map((comment) => comment.text);
      expect(texts).toEqual(['first', 'second']);
    });

    it('returns an empty list for a post without comments', async () => {
      expect(await comments.listVisible(post)).toEqual([]);
    });

    it('stops listing a hidden comment', async () => {
      const spam = await comments.add({ postId: post, author: 'Bot', text: 'spam' });
      const kept = await comments.add({ postId: post, author: 'Ana', text: 'kept' });

      expect(await comments.hide(spam.id)).toBe(true);
      expect(await comments.listVisible(post)).toEqual([kept]);
    });

    it('reports that a comment to hide does not exist', async () => {
      expect(await comments.hide('00000000-0000-4000-8000-000000000000')).toBe(false);
    });
  });
}

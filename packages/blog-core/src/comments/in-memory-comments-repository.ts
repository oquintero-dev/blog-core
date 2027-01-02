import type { Comment, CommentsRepository, NewComment } from './comments-repository.ts';

/** For tests and local development: everything is lost when the process stops. */
export class InMemoryCommentsRepository implements CommentsRepository {
  // A Map keeps the insertion order, which is also the order of the dates.
  readonly #comments = new Map<string, Comment>();
  readonly #hidden = new Set<string>();

  async add({ postId, author, text }: NewComment): Promise<Comment> {
    const comment = { id: crypto.randomUUID(), postId, author, text, createdAt: new Date() };
    this.#comments.set(comment.id, comment);
    return comment;
  }

  async listVisible(postId: string): Promise<Comment[]> {
    return [...this.#comments.values()].filter(
      (comment) => comment.postId === postId && !this.#hidden.has(comment.id),
    );
  }

  async hide(id: string): Promise<boolean> {
    if (!this.#comments.has(id)) return false;
    this.#hidden.add(id);
    return true;
  }
}

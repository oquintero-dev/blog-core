export interface NewComment {
  /** "<locale>/<slug>", the same id as the post entry: each translation has its own comments. */
  readonly postId: string;
  readonly author: string;
  /** Plain text, never HTML. */
  readonly text: string;
}

export interface Comment extends NewComment {
  readonly id: string;
  readonly createdAt: Date;
}

/** Port: where the comments are stored. Input is validated before it gets here. */
export interface CommentsRepository {
  /** The comment is visible right away. */
  add(comment: NewComment): Promise<Comment>;
  /** Oldest first, without the hidden ones. */
  listVisible(postId: string): Promise<Comment[]>;
  /** Keeps the comment stored but stops listing it. Returns false if it does not exist. */
  hide(id: string): Promise<boolean>;
}

/** Port: how many times each post was opened. `postId` is "<locale>/<slug>", as in the comments. */
export interface ViewsCounter {
  /** Adds one view and returns the new total. Simultaneous calls must all be counted. */
  increment(postId: string): Promise<number>;
  /** Zero for a post nobody has opened. */
  count(postId: string): Promise<number>;
}

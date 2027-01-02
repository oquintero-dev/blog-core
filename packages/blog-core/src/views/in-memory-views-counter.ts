import type { ViewsCounter } from './views-counter.ts';

/** For tests and local development: everything is lost when the process stops. */
export class InMemoryViewsCounter implements ViewsCounter {
  readonly #views = new Map<string, number>();

  async increment(postId: string): Promise<number> {
    const total = (this.#views.get(postId) ?? 0) + 1;
    this.#views.set(postId, total);
    return total;
  }

  async count(postId: string): Promise<number> {
    return this.#views.get(postId) ?? 0;
  }
}

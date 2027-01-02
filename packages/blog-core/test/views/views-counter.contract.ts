import { beforeEach, describe, expect, it } from 'vitest';
import type { ViewsCounter } from '../../src/views/views-counter.ts';

/** What every adapter must do. `create` returns a counter without views. */
export function viewsCounterContract(
  name: string,
  create: () => ViewsCounter | Promise<ViewsCounter>,
) {
  describe(`${name} as ViewsCounter`, () => {
    const post = 'es/hola-mundo';
    let views: ViewsCounter;

    beforeEach(async () => {
      views = await create();
    });

    it('starts at zero', async () => {
      expect(await views.count(post)).toBe(0);
    });

    it('returns the new total on each view', async () => {
      expect(await views.increment(post)).toBe(1);
      expect(await views.increment(post)).toBe(2);
      expect(await views.count(post)).toBe(2);
    });

    it('counts each post on its own', async () => {
      await views.increment(post);
      expect(await views.count('en/hello-world')).toBe(0);
    });

    it('does not lose simultaneous views', async () => {
      await Promise.all(Array.from({ length: 20 }, () => views.increment(post)));
      expect(await views.count(post)).toBe(20);
    });
  });
}

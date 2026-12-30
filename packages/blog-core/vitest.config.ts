/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

// Uses Astro's own Vite setup so tests can import .astro components.
export default getViteConfig({
  test: {
    include: ['test/**/*.test.ts'],
    // Behind UTC on purpose: catches dates that would show the previous day.
    env: { TZ: 'America/Mexico_City' },
  },
});

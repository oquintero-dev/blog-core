import { describe, expect, it } from 'vitest';
import { formatDate } from '../../src/i18n/format-date.ts';

describe('formatDate', () => {
  const date = new Date('2026-12-29');

  it('runs in a time zone where the local date is the previous day', () => {
    expect(date.getDate()).toBe(28);
  });

  it('shows the date written in the frontmatter', () => {
    expect(formatDate(date, 'es')).toBe('29 de diciembre de 2026');
    expect(formatDate(date, 'en')).toBe('December 29, 2026');
  });
});

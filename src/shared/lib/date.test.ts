import { describe, expect, it } from 'vitest';
import { formatDate } from './date';

describe('formatDate', () => {
  it('UTC の日付を YYYY-MM-DD で返す', () => {
    expect(formatDate(new Date('2026-12-09'))).toBe('2026-12-09');
  });
});

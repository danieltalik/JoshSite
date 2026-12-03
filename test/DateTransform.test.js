import { describe, expect, it } from 'vitest';
import DateTransform from '../src/transformation/DateTransform.js';

describe('DateTransform', () => {
  it('formats single-day dates with a 12-hour clock', () => {
    expect(DateTransform.startDate(new Date(2026, 2, 14, 19, 5), false)).toBe('Saturday March 14 2026 @ 7:05 P.M.');
  });

  it('handles midnight and noon', () => {
    expect(DateTransform.blogDate(new Date(2026, 0, 1, 0, 0))).toBe('Thursday January 1 2026 @ 12:00 A.M.');
    expect(DateTransform.blogDate(new Date(2026, 0, 1, 12, 30))).toBe('Thursday January 1 2026 @ 12:30 P.M.');
  });

  it('formats multi-day ranges', () => {
    const start = new Date(2026, 2, 13, 9, 0);
    const end = new Date(2026, 2, 15, 17, 0);
    expect(DateTransform.eventDate(start, end, true)).toBe('Friday March 13 2026 - Sunday March 15');
  });
});

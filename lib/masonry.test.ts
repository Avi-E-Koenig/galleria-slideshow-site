import { describe, expect, it } from 'vitest';
import { COLUMNS, columnOf, rowSpan } from './masonry';
import data from '../data.json';

describe('masonry columns', () => {
  it.each(Object.entries(COLUMNS))('%s places every painting exactly once', (_, columns) => {
    const placed = [...columns.flat()].sort((a, b) => a - b);
    expect(placed).toEqual(data.map((_, i) => i));
  });

  it('keeps data order inside each column, so grid auto-placement stacks them correctly', () => {
    for (const columns of Object.values(COLUMNS))
      for (const list of columns) expect([...list]).toEqual([...list].sort((a, b) => a - b));
  });

  it('finds the column from the Figma desktop layout', () => {
    expect(columnOf('desktop', 13)).toBe(3); // Mona Lisa
    expect(columnOf('tablet', 10)).toBe(2); // The Basket of Apples
  });
});

describe('rowSpan', () => {
  it('counts the card plus the gap in 5px rows', () => expect(rowSpan(250)).toBe(58));
  it('rejects heights that are not on the 5px grid', () => expect(() => rowSpan(251)).toThrow());
});

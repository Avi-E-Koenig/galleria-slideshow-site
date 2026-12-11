// The Figma design places the gallery cards by hand: neither round-robin nor
// "shortest column first". These lists copy that placement (data.json indexes,
// top to bottom). The DOM keeps data.json order, so Tab order reads across the
// top of the columns first, like the design.
export const COLUMNS = {
  tablet: [
    [0, 2, 4, 6, 8, 11, 13],
    [1, 3, 5, 7, 9, 10, 12, 14],
  ],
  desktop: [
    [0, 4, 8, 11],
    [1, 5, 9, 12],
    [2, 6, 13],
    [3, 7, 10, 14],
  ],
} as const;

export type Layout = keyof typeof COLUMNS;

/** 1-based grid column for painting `index` in `layout`. */
export function columnOf(layout: Layout, index: number) {
  const column = COLUMNS[layout].findIndex((list) => (list as readonly number[]).includes(index));
  if (column === -1) throw new Error(`painting ${index} has no ${layout} column`);
  return column + 1;
}

/** Grid row unit in px. Every card height and the 40px gap are multiples of it. */
export const ROW_UNIT = 5;
export const GAP = 40;

/** How many grid rows a card of `height` px spans, including the gap below it. */
export function rowSpan(height: number) {
  const span = (height + GAP) / ROW_UNIT;
  if (!Number.isInteger(span)) throw new Error(`${height}px is not a multiple of ${ROW_UNIT}px`);
  return span;
}
